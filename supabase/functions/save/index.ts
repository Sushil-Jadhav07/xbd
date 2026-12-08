// Single write endpoint for the static site: website forms and REWIRE X studio pages.
// Deployed with verify_jwt = false because the public site has no user session; every
// request is validated here and only allowlisted tables can be written.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
import { sendEnquiryToCrm, subscribeToCampaigns, zohoConfigured } from "./zoho.ts";

const ALLOWED_ORIGINS = [
  "https://devlearnhub.asynk.in",
  "https://www.xbd.co.in",
  "https://xbd.co.in",
  "http://localhost:3123",
  "http://localhost:3000",
];

// localStorage key part (rewire.<key>.v1) -> table
const STUDIO_TABLES: Record<string, string> = {
  linearityAudit: "studio_linearity_audit",
  xlab1: "studio_xlab_1",
  xlab2: "studio_xlab_2",
  xlab3: "studio_xlab_3",
  xlab4: "studio_xlab_4",
  xlab5: "studio_xlab_5",
  xlab6: "studio_xlab_6",
  xlab7: "studio_xlab_7",
  dilemma1: "studio_dilemma_1",
  dilemma1b: "studio_dilemma_1b",
  dilemma2: "studio_dilemma_2",
  dilemma3: "studio_dilemma_3",
  dilemma4: "studio_dilemma_4",
  dilemma5: "studio_dilemma_5",
  memo: "studio_memo",
  checks: "studio_judgement_checks",
};

const MAX_BODY = 256 * 1024;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

// The forms are public, so CORS is not a security boundary here (anyone can POST without a
// browser). Answer every origin so the site works on whichever domain or preview URL it is
// deployed to; ALLOWED_ORIGINS documents the known ones.
function cors(origin: string | null) {
  const allow = origin || "*";
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Vary": "Origin",
  };
}

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : null);
const yes = (v: unknown) => v === true || v === "yes" || v === "on" || v === "true";

// Saved rows are forwarded to Zoho after the visitor gets their reply; the outcome is written back
// to the row (zoho_status / zoho_ref / zoho_error) so failures can be seen and retried.
function forwardToZoho(table: string, id: string, send: () => Promise<string>) {
  const task = (async () => {
    if (!zohoConfigured()) {
      await db.from(table).update({ zoho_status: "skipped", zoho_error: "Zoho secrets not set" }).eq("id", id);
      return;
    }
    try {
      const ref = await send();
      await db.from(table).update({ zoho_status: "synced", zoho_ref: ref, zoho_error: null, zoho_synced_at: new Date().toISOString() }).eq("id", id);
    } catch (e) {
      console.error(`zoho ${table} ${id}:`, e);
      await db.from(table).update({ zoho_status: "failed", zoho_error: String((e as Error).message ?? e).slice(0, 500) }).eq("id", id);
    }
  })();
  // deno-lint-ignore no-explicit-any
  const rt = (globalThis as any).EdgeRuntime;
  if (rt?.waitUntil) rt.waitUntil(task);
  return task;
}

Deno.serve(async (req) => {
  const headers = { ...cors(req.headers.get("origin")), "Content-Type": "application/json" };
  const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers });

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return reply(405, { error: "method not allowed" });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return reply(413, { error: "too large" });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { error: "invalid json" });
  }

  const meta = {
    page_url: str(body.page_url, 500) ?? str(req.headers.get("referer"), 500),
    user_agent: str(req.headers.get("user-agent"), 500),
  };
  // Campaign attribution from the site (first and last utm_* tags seen), forms only.
  const utm = {
    utm_first: str(body.utm_first, 500),
    utm_last: str(body.utm_last, 500),
  };

  // ---------- studio pages ----------
  if (body.kind === "studio") {
    const table = STUDIO_TABLES[String(body.instrument)];
    const learner = str(body.learner_id, 64);
    if (!table || !learner || typeof body.data !== "object" || body.data === null) {
      return reply(400, { error: "invalid studio payload" });
    }
    const { error } = await db.from(table).upsert(
      { learner_id: learner, data: body.data, ...meta, updated_at: new Date().toISOString() },
      { onConflict: "learner_id" },
    );
    if (error) return reply(500, { error: "save failed" });
    return reply(200, { ok: true });
  }

  // ---------- forms ----------
  // Spam trap: a hidden field real visitors never see. Its name is deliberately meaningless:
  // the old name, company_website, was being autofilled by Chrome, silently dropping real leads.
  if (str(body.xbd_trap)) return reply(200, { ok: true });

  const email = str(body.email, 320);
  if (!email || !EMAIL.test(email)) return reply(400, { error: "invalid email" });

  if (body.kind === "enquiry") {
    const form = body.page === "organisations" ? "organisations" : "contact";
    const table = form === "organisations" ? "organisation_enquiries" : "contact_enquiries";
    const row = {
      name: str(body.name, 200),
      email,
      organisation: str(body.organisation, 200),
      role: str(body.role, 200),
      company_size: str(body.size, 50),
      topic: str(body.topic, 100),
      message: str(body.message, 5000),
      consent: yes(body.consent),
      marketing_opt_in: yes(body.marketing),
      ...meta,
      ...utm,
    };
    const { data, error } = await db.from(table).insert(row).select("id").single();
    if (error) return reply(500, { error: "save failed" });
    // Enquiry -> CRM Lead; ticking "send me occasional insights" also adds them to the newsletter list.
    forwardToZoho(table, data.id, async () => {
      const leadId = await sendEnquiryToCrm({ ...row, form });
      if (row.marketing_opt_in) {
        try { await subscribeToCampaigns("newsletter", { email, name: row.name, source: `${form}-form` }); }
        catch (e) { console.error("zoho campaigns opt-in:", e); }
      }
      return leadId;
    });
    return reply(200, { ok: true });
  }

  if (body.kind === "lead") {
    const source = str(body.source, 100);
    const newsletter = source === "newsletter-footer";
    const table = newsletter ? "newsletter_signups" : "email_captures";
    const phone = newsletter ? null : str(body.phone, 30);
    const { data, error } = await db.from(table).insert({
      email,
      source,
      module: str(body.module, 50),
      detail: str(body.detail, 500),
      ...(newsletter ? {} : { phone }),
      ...meta,
      ...utm,
    }).select("id").single();
    if (error) return reply(500, { error: "save failed" });
    // Footer newsletter -> newsletter list; free chapter / lessons / glossary / pre-register -> leads list.
    forwardToZoho(table, data.id, () =>
      subscribeToCampaigns(newsletter ? "newsletter" : "leads", { email, phone, source }));
    return reply(200, { ok: true });
  }

  return reply(400, { error: "unknown kind" });
});
