/* Cookie consent + Google Tag Manager for the static HTML pages
   (/courses/the-exponential-shift/, /rewirex/founding-members/, /rewirex/hyper-convergence/).
   Same behaviour as src/components/xbd/Consent.js on the rest of the site: nothing that tracks
   visitors loads until they press "Accept". The choice is shared across the site through
   localStorage ("xbd.consent" = "granted" | "denied"). Keep GTM_ID and SALESIQ_SRC in step with
   src/components/xbd/Consent.js. */
(function () {
  var GTM_ID = "GTM-NS33KSHZ";
  var SALESIQ_SRC = "https://salesiq.zohopublic.in/widget?wc=siqb873a132ae772bbb688d844ed20fce83d43073e76eba16d39cfbdfd1097243b8";
  var KEY = "xbd.consent";
  var w = window, d = document;

  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  // Google Consent Mode v2: everything denied until the visitor accepts.
  gtag("consent", "default", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    analytics_storage: "denied", functionality_storage: "denied", personalization_storage: "denied",
    security_storage: "granted"
  });

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  /* ---------- campaign attribution (UTM) ----------
     utm_* tags on the landing URL are kept as first touch (the first visit that carried them)
     and last touch (the most recent). They live in sessionStorage for the visit, and are kept
     in localStorage only once the visitor has accepted cookies. XBD.utm() gives both to the
     forms; clicks on Graphy and Zoho Bookings links get the last-touch tags appended. */
  var XBD = w.XBD = w.XBD || {};
  var UF = "xbd.utm.first", UL = "xbd.utm.last";
  function sget(k) { try { return sessionStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function sset(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  function lget(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function lset(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function persistUtm() {
    if (read() !== "granted") return;
    if (!lget(UF) && sget(UF)) lset(UF, sget(UF));
    if (sget(UL)) lset(UL, sget(UL));
  }
  try {
    var uq = new URLSearchParams(location.search), keep = new URLSearchParams();
    uq.forEach(function (v, k) { if (/^utm_(source|medium|campaign|term|content)$/.test(k) && v) keep.set(k, v); });
    var tags = keep.toString();
    if (tags) {
      if (!sget(UF) && !lget(UF)) sset(UF, tags);
      sset(UL, tags);
    }
  } catch (e) {}
  XBD.utm = function () {
    return { utm_first: lget(UF) || sget(UF) || "", utm_last: sget(UL) || lget(UL) || "" };
  };
  /* ---------- test and staging copies of the site ----------
     Only www.xbd.co.in is the real site. Anywhere else (testxbd.asynk.in, localhost, ...):
     - a robots noindex tag, in case the server header is missing;
     - form submissions carry the spam-trap value, so the save function answers "ok" but
       stores and forwards nothing (no test leads in Zoho). Open any page with
       ?live-forms=1 to send real submissions from a test copy for one browser session. */
  XBD.isProd = /^(www\.)?xbd\.co\.in$/.test(location.hostname);
  if (!XBD.isProd) {
    var rm = d.createElement("meta"); rm.name = "robots"; rm.content = "noindex, nofollow";
    d.head.appendChild(rm);
    try { if (/[?&]live-forms=1/.test(location.search)) sessionStorage.setItem("xbd.liveForms", "1"); } catch (e) {}
  }
  XBD.formMeta = function () {
    var m = XBD.utm();
    var live = XBD.isProd || sget("xbd.liveForms") === "1";
    if (!live) m.xbd_trap = "test-copy";
    return m;
  };
  d.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var last = XBD.utm().utm_last;
    if (!last || !/^https:\/\/(rewirex\.xbd\.co\.in|[a-z0-9-]+\.zohobookings\.in)\//.test(a.href) || /[?&]utm_/.test(a.href)) return;
    var hash = "", href = a.href, i = href.indexOf("#");
    if (i > -1) { hash = href.slice(i); href = href.slice(0, i); }
    a.href = href + (href.indexOf("?") < 0 ? "?" : "&") + last + hash;
  }, true);

  var loaded = false;
  function loadTracking() {
    if (loaded) return; loaded = true;
    persistUtm();
    gtag("consent", "update", {
      ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted",
      analytics_storage: "granted", functionality_storage: "granted", personalization_storage: "granted"
    });
    w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    var g = d.createElement("script"); g.async = true;
    g.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    d.head.appendChild(g);
    w.$zoho = w.$zoho || {}; w.$zoho.salesiq = w.$zoho.salesiq || { ready: function () {} };
    var z = d.createElement("script"); z.id = "zsiqscript"; z.defer = true;
    z.src = SALESIQ_SRC;
    d.body.appendChild(z);
  }

  var css =
    "#xbd-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:760px;margin:0 auto;" +
    "background:#18202E;color:#F7F4EE;border:1px solid #343E50;box-shadow:0 20px 60px -20px rgba(0,0,0,.6);" +
    "padding:20px 22px;display:flex;flex-wrap:wrap;gap:16px 24px;align-items:center;" +
    "font:400 15px/1.55 'Source Sans 3','Segoe UI',system-ui,sans-serif}" +
    "#xbd-consent[hidden]{display:none}" +
    "#xbd-consent p{margin:0;flex:1 1 320px;color:#D9DDE4}" +
    "#xbd-consent b{color:#F7F4EE}" +
    "#xbd-consent a{color:#E2C58A}" +
    "#xbd-consent .xc-btns{display:flex;gap:10px;flex:0 0 auto;flex-wrap:wrap}" +
    "#xbd-consent button{min-height:44px;padding:0 20px;font:700 15px 'Source Sans 3','Segoe UI',system-ui,sans-serif;cursor:pointer;border-radius:0}" +
    "#xbd-consent .xc-accept{background:#C9A45C;color:#18202E;border:1px solid #C9A45C}" +
    "#xbd-consent .xc-reject{background:transparent;color:#F7F4EE;border:1px solid #C9A45C}" +
    "#xbd-consent button:focus-visible{outline:2px solid #E2C58A;outline-offset:3px}" +
    "@media (max-width:520px){#xbd-consent .xc-btns{width:100%}#xbd-consent button{flex:1}}";

  /* Checkout clicks, for GA4 conversions: any link to a Graphy checkout. */
  d.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="rewirex.xbd.co.in/t/p/checkout"]');
    if (!a) return;
    var m = a.href.match(/course\/([a-f0-9]+)/);
    w.dataLayer.push({ event: "rewire_checkout_click", course_id: m ? m[1] : "", cta: a.getAttribute("data-track") || "", page_path: location.pathname });
  });
  /* Named CTA clicks on the static pages (the Next pages do this in SiteScripts). */
  d.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-track]");
    if (a) w.dataLayer.push({ event: "xbd_cta_click", cta: a.getAttribute("data-track"), page_path: location.pathname });
  });

  function banner() { return d.getElementById("xbd-consent"); }
  function build() {
    if (banner()) return banner();
    var st = d.createElement("style"); st.textContent = css; d.head.appendChild(st);
    var b = d.createElement("div");
    b.id = "xbd-consent"; b.hidden = true;
    b.setAttribute("role", "dialog"); b.setAttribute("aria-live", "polite"); b.setAttribute("aria-label", "Cookie consent");
    b.innerHTML = '<p><b>Cookies.</b> We use analytics and live-chat cookies to understand how the site is used and to answer ' +
      'your questions. They are set only if you accept. You can change this at any time from “Cookie settings” ' +
      'in the footer. <a href="/privacy/#cookies">Privacy notice</a></p>' +
      '<div class="xc-btns"><button type="button" class="xc-reject" data-consent="reject">Reject</button>' +
      '<button type="button" class="xc-accept" data-consent="accept">Accept</button></div>';
    d.body.appendChild(b);
    return b;
  }
  function show() { build().hidden = false; }
  function hide() { var b = banner(); if (b) b.hidden = true; }

  function choose(v) {
    var before = read();
    save(v); hide();
    if (v === "granted") loadTracking();
    // Withdrawing consent after tracking has loaded: reload so the trackers are gone.
    else if (before === "granted" || loaded) location.reload();
  }

  d.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-consent],[data-cookie-settings]");
    if (!t) return;
    if (t.hasAttribute("data-cookie-settings")) { e.preventDefault(); show(); return; }
    choose(t.getAttribute("data-consent") === "accept" ? "granted" : "denied");
  });

  function start() {
    var v = read();
    if (v === "granted") loadTracking();
    else if (v !== "denied") show();
  }
  if (d.body) start(); else d.addEventListener("DOMContentLoaded", start);
})();
