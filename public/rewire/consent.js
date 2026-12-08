/* Cookie consent + Google Tag Manager for the static HTML pages
   (/courses/the-exponential-shift/, /learning-hub/founding-members/, /learning-hub/hyper-convergence/).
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

  var loaded = false;
  function loadTracking() {
    if (loaded) return; loaded = true;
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
