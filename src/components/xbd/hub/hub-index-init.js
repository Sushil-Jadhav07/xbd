/* Page script from the redesign's learning-hub/index.html, kept verbatim.
   Runs once after the page has rendered (see HubScripts). */
/* eslint-disable */
export default function init() {

/* Learning Hub: everything variable comes from assets/rewire-config.js */
(function () {
  var R = window.REWIRE, cur = R.getCurrency();
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* links */
  $$("[data-href]").forEach(function (a) {
    a.href = R.urls[a.getAttribute("data-href")] + (a.getAttribute("data-hash") ? "#" + a.getAttribute("data-hash") : "");
  });
  $$("[data-url]").forEach(function (a) { var u = R.urls[a.getAttribute("data-url")]; if (u) a.href = u; });
  $$("[data-enrol]").forEach(function (a) {
    var p = a.getAttribute("data-enrol").split(":");
    a.href = R.enrolUrl(p[0], p[1]);
    a.addEventListener("click", function () { R.track("rewire_plan_click", { page: "hub", module: p[0], tier: p[1], currency: cur }); });
  });

  /* module cards: link, status badge, free-preview count */
  $$(".mod[data-mod]").forEach(function (card) {
    var key = card.getAttribute("data-mod"), m = R.modules[key], open = m.status === "open";
    card.href = R.urls[key];
    card.classList.toggle("mod--open", open);
    card.querySelector("[data-badge]").textContent = open ? "OPEN NOW" : "COMING NEXT";
    var n = (m.previews || []).length;
    card.querySelector("[data-pv-count]").textContent = n ? "▶ " + n + " free preview lessons" : "";
    card.querySelector("[data-cta]").textContent = open ? "See the module →" : "Preview the module →";
  });
  $$("[data-m1]").forEach(function (el) { var v = R.modules.m1[el.getAttribute("data-m1")]; if (v) el.textContent = v; });

  /* founding offer + prices (no struck-through "was" price: the line says what the price rises to) */
  var f = R.foundingLive();
  $$("[data-founding]").forEach(function (el) { el.hidden = !f; });
  $$("[data-founding-label]").forEach(function (el) { el.textContent = R.founding.label; });
  $$("[data-founding-terms]").forEach(function (el) { el.textContent = "rises " + R.founding.untilText; });
  $$("[data-guarantee-short]").forEach(function (el) { if (R.guarantee) el.textContent = R.guarantee.short; });
  /* cover art + featured Module 2 card follow the config */
  if (window.REWIREArt) window.REWIREArt.mount();
  var m2open = R.modules.m2.status === "open";
  $$("[data-m2-badge]").forEach(function (el) { el.textContent = m2open ? "Open now" : "Coming next"; el.classList.toggle("is-soon", !m2open); });
  $$("[data-m2-cta]").forEach(function (el) { el.textContent = m2open ? "Start learning →" : "Preview the module →"; });
  $$("[data-assure-hub]").forEach(function (el) { el.textContent = (R.guarantee ? R.guarantee.short + " · " : "") + "Certificate included"; });
  $$("[data-guarantee-long]").forEach(function (el) { if (R.guarantee) el.textContent = R.guarantee.long; });
  if (R.instructor && R.instructor.photo) $$("[data-hub-portrait]").forEach(function (el) {
    el.innerHTML = '<img src="' + R.instructor.photo + '" alt="' + R.instructor.name + '">';
  });
  function render() {
    $$("[data-cur]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-cur") === cur); });
    $$("[data-price-now]").forEach(function (el) { el.textContent = R.money(R.price(el.getAttribute("data-price-now"), cur).now, cur); });
    $$("[data-price-list]").forEach(function (el) { el.textContent = R.money(R.price(el.getAttribute("data-price-list"), cur).list, cur); });
  }
  $$("[data-cur]").forEach(function (b) {
    b.addEventListener("click", function () { cur = b.getAttribute("data-cur"); R.setCurrency(cur); render(); });
  });
  render();
})();

}
