// Forwards saved form submissions to Zoho (India data centre: .in).
// Keys are Supabase Edge Function secrets (Dashboard > Edge Functions > Secrets), never part of
// the website. supabase/functions/.env (gitignored) holds the same values as a local copy:
//   ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN   (Zoho API Console > Self Client)
//   ZOHO_CAMPAIGNS_NEWSLETTER_LIST_KEY   list for the footer newsletter and marketing opt-ins
//   ZOHO_CAMPAIGNS_LEADS_LIST_KEY        list for free-chapter / free-lesson / glossary sign-ups
//                                        (falls back to the newsletter list when unset)
//   ZOHO_CRM_ORG_ID      the Zoho One CRM org (60061219340); needed because the same Zoho login
//                        also belongs to a separate standalone CRM org
//   ZOHO_CRM_LEAD_SOURCE Lead Source picklist value for website leads (default "Web Download")
// Refresh token scopes: ZohoCRM.modules.leads.CREATE,ZohoCRM.modules.leads.UPDATE,ZohoCampaigns.contact.UPDATE
// If the secrets are missing, nothing is sent and the row is marked "skipped".

const ACCOUNTS = "https://accounts.zoho.in";
const CRM = "https://www.zohoapis.in/crm/v7";
const CAMPAIGNS = "https://campaigns.zoho.in/api/v1.1";

const env = (k: string) => Deno.env.get(k) ?? "";

export const zohoConfigured = () =>
  !!(env("ZOHO_CLIENT_ID") && env("ZOHO_CLIENT_SECRET") && env("ZOHO_REFRESH_TOKEN"));

let cached: { token: string; expires: number } | null = null;

async function accessToken(): Promise<string> {
  if (cached && cached.expires > Date.now() + 60_000) return cached.token;
  const q = new URLSearchParams({
    refresh_token: env("ZOHO_REFRESH_TOKEN"),
    client_id: env("ZOHO_CLIENT_ID"),
    client_secret: env("ZOHO_CLIENT_SECRET"),
    grant_type: "refresh_token",
  });
  const r = await fetch(`${ACCOUNTS}/oauth/v2/token?${q}`, { method: "POST" });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error(`token: ${j.error ?? r.status}`);
  cached = { token: j.access_token, expires: Date.now() + (Number(j.expires_in) || 3600) * 1000 };
  return cached.token;
}

function splitName(full: string | null) {
  const parts = (full ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "", last: "" };
  if (parts.length === 1) return { first: "", last: parts[0] };
  return { first: parts.slice(0, -1).join(" "), last: parts[parts.length - 1] };
}

export type Enquiry = {
  name: string | null; email: string; organisation: string | null; role: string | null;
  company_size: string | null; topic: string | null; message: string | null;
  marketing_opt_in: boolean; page_url: string | null; form: "contact" | "organisations";
};

/** Contact / organisations enquiry -> Zoho CRM Lead (upsert on email). Returns the Lead id. */
export async function sendEnquiryToCrm(e: Enquiry): Promise<string> {
  const { first, last } = splitName(e.name);
  const lead: Record<string, unknown> = {
    First_Name: first || undefined,
    Last_Name: last || e.email.split("@")[0],
    Email: e.email,
    Company: e.organisation || "Not provided",
    Designation: e.role || undefined,
    Lead_Source: env("ZOHO_CRM_LEAD_SOURCE") || "Web Download",
    Description: [
      `Form: ${e.form === "organisations" ? "REWIRE X for Organisations" : "Contact"} (${e.page_url ?? ""})`,
      e.topic ? `Topic: ${e.topic}` : "",
      e.company_size ? `Leadership team size: ${e.company_size}` : "",
      `Marketing opt-in: ${e.marketing_opt_in ? "yes" : "no"}`,
      "",
      e.message ?? "",
    ].filter((l) => l !== "").join("\n"),
  };
  const headers: Record<string, string> = {
    Authorization: `Zoho-oauthtoken ${await accessToken()}`,
    "Content-Type": "application/json",
  };
  if (env("ZOHO_CRM_ORG_ID")) headers["X-CRM-ORG"] = env("ZOHO_CRM_ORG_ID");
  const r = await fetch(`${CRM}/Leads/upsert`, {
    method: "POST",
    headers,
    body: JSON.stringify({ data: [lead], duplicate_check_fields: ["Email"], trigger: ["workflow", "approval"] }),
  });
  const j = await r.json().catch(() => ({}));
  const row = j?.data?.[0];
  if (!r.ok || row?.status !== "success") {
    throw new Error(`crm: ${row?.code ?? r.status} ${row?.message ?? ""}`.trim());
  }
  return String(row.details?.id ?? "");
}

/** Email sign-up -> Zoho Campaigns list. Returns Zoho's reply message (e.g. a confirmation email was sent). */
export async function subscribeToCampaigns(
  list: "newsletter" | "leads",
  c: { email: string; name?: string | null; phone?: string | null; source?: string | null },
): Promise<string> {
  const newsletterKey = env("ZOHO_CAMPAIGNS_NEWSLETTER_LIST_KEY");
  const listKey = list === "leads" ? env("ZOHO_CAMPAIGNS_LEADS_LIST_KEY") || newsletterKey : newsletterKey;
  if (!listKey) throw new Error("campaigns: list key not set");
  const { first, last } = splitName(c.name ?? null);
  const info: Record<string, string> = { "Contact Email": c.email };
  if (first) info["First Name"] = first;
  if (last && c.name) info["Last Name"] = last;
  if (c.phone) info["Phone"] = c.phone;
  // Campaigns expects its own {Field Name:value,...} format (no quotes), not strict JSON, so strip
  // the separator characters from values.
  const clean = (s: string) => s.replace(/[{}:,]/g, " ").trim();
  const contactinfo = `{${Object.entries(info).map(([k, val]) => `${k}:${clean(val)}`).join(",")}}`;
  const q = new URLSearchParams({ resfmt: "JSON", listkey: listKey, contactinfo });
  const r = await fetch(`${CAMPAIGNS}/json/listsubscribe?${q}`, {
    method: "POST",
    headers: { Authorization: `Zoho-oauthtoken ${await accessToken()}` },
  });
  // Campaigns answers with an HTML error page (not JSON) for auth problems such as a missing scope.
  const text = await r.text();
  let j: Record<string, unknown> = {};
  try { j = JSON.parse(text); } catch { /* HTML error page */ }
  if (!r.ok || j?.status !== "success") {
    const page = /id="ErrorMsg" value="([^"]+)"/.exec(text)?.[1];
    throw new Error(`campaigns: ${j?.code ?? r.status} ${j?.message ?? page ?? text.slice(0, 120)}`.trim());
  }
  return `${list} list: ${String(j?.message ?? "subscribed")}`.slice(0, 300);
}
