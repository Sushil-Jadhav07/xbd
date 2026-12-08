/* Shared behaviour for the standalone REWIRE X landing pages
   (/rewirex/founding-members/ and /rewirex/hyper-convergence/).
   - [data-countdown="<ISO time>"]  fills [data-cd="d|h|m|s"] inside it, and every
     [data-cd-inline] on the page; when time is up, elements with [data-cd-open] hide and
     [data-cd-closed] show.
   - [data-price-inr] / [data-price-usd]  prices per currency. The ₹/$ switch
     ([data-cur]) only shows when every price on the page has a USD value.
   - [data-filter] buttons filter [data-case] cards; [data-show-all] reveals [data-extra].
   - form[data-lead] posts { kind:"lead", source, module, email, page_url } to the save function;
     on success it hides and shows its [data-done] panel (or a message), on failure keeps the form.
   - ?learner=m1 shows [data-learner="m1"] and hides [data-learner-hide].
   - [data-path] buttons mark one [data-path-card] as current. */
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  /* ---------- countdown ---------- */
  var cdEl = document.querySelector("[data-countdown]");
  if (cdEl) {
    var end = new Date(cdEl.getAttribute("data-countdown")).getTime();
    var tick = function () {
      var left = Math.max(0, end - Date.now());
      var d = Math.floor(left / 864e5), h = Math.floor(left / 36e5) % 24,
          m = Math.floor(left / 6e4) % 60, s = Math.floor(left / 1e3) % 60;
      var v = { d: pad(d), h: pad(h), m: pad(m), s: pad(s) };
      $$("[data-cd]").forEach(function (el) { el.textContent = v[el.getAttribute("data-cd")]; });
      $$("[data-cd-inline]").forEach(function (el) { el.textContent = d + "d " + pad(h) + "h " + pad(m) + "m " + pad(s) + "s"; });
      var over = left === 0;
      $$("[data-cd-open]").forEach(function (el) { el.hidden = over; });
      $$("[data-cd-closed]").forEach(function (el) { el.hidden = !over; });
      return over;
    };
    if (!tick()) { var t = setInterval(function () { if (tick()) clearInterval(t); }, 1000); }
  }

  /* ---------- places taken (REWIRE.founding.placesTaken: null hides it) ---------- */
  var fnd = window.REWIRE && window.REWIRE.founding;
  if (fnd && typeof fnd.placesTaken === "number") {
    var cap = fnd.places || 50;
    $$("[data-places]").forEach(function (el) {
      el.textContent = Math.min(fnd.placesTaken, cap) + " of " + cap + " places taken";
      el.hidden = false;
    });
  }

  /* ---------- currency ---------- */
  var priced = $$("[data-price-inr]");
  var hasUsd = priced.length && priced.every(function (el) { return el.getAttribute("data-price-usd"); });
  var setCur = function (cur) {
    priced.forEach(function (el) {
      el.textContent = el.getAttribute(cur === "USD" ? "data-price-usd" : "data-price-inr");
    });
    $$("[data-cur]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-cur") === cur)); });
    $$("[data-cur-note]").forEach(function (el) { el.hidden = el.getAttribute("data-cur-note") !== cur; });
    try { localStorage.setItem("rewire-cur", cur); } catch (e) {}
  };
  $$(".cur").forEach(function (el) { el.hidden = !hasUsd; });
  if (hasUsd) {
    var saved = null;
    try { saved = localStorage.getItem("rewire-cur"); } catch (e) {}
    var guess = (Intl.DateTimeFormat().resolvedOptions().timeZone || "").indexOf("Calcutta") > -1 ||
                (Intl.DateTimeFormat().resolvedOptions().timeZone || "").indexOf("Kolkata") > -1 ? "INR" : "USD";
    setCur(saved === "INR" || saved === "USD" ? saved : guess);
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-cur]");
      if (b) setCur(b.getAttribute("data-cur"));
    });
  }

  /* ---------- case filter ---------- */
  var filters = $$("[data-filter]");
  if (filters.length) {
    var showAll = false, current = "All";
    var apply = function () {
      $$("[data-case]").forEach(function (c) {
        var match = current === "All" || c.getAttribute("data-case") === current;
        c.hidden = !match || (current === "All" && !showAll && c.hasAttribute("data-extra"));
      });
      $$("[data-show-all]").forEach(function (b) { b.hidden = showAll || current !== "All"; });
    };
    filters.forEach(function (b) {
      b.addEventListener("click", function () {
        current = b.getAttribute("data-filter");
        filters.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        apply();
      });
    });
    $$("[data-show-all]").forEach(function (b) { b.addEventListener("click", function () { showAll = true; apply(); }); });
    apply();
  }

  /* ---------- two ways in ---------- */
  $$("[data-path]").forEach(function (b) {
    b.addEventListener("click", function () {
      var p = b.getAttribute("data-path");
      $$("[data-path]").forEach(function (o) { o.setAttribute("aria-pressed", String(o.getAttribute("data-path") === p)); });
      $$("[data-path-card]").forEach(function (c) { c.classList.toggle("is-current", c.getAttribute("data-path-card") === p); });
      var card = document.querySelector('[data-path-card="' + p + '"]');
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  /* ---------- ?learner=m1: Module 1 learners are already on the Module 2 list ---------- */
  var learner = null;
  try { learner = new URLSearchParams(location.search).get("learner"); } catch (e) {}
  if (learner) {
    var mine = $$('[data-learner="' + learner + '"]');
    if (mine.length) {
      mine.forEach(function (el) { el.hidden = false; });
      $$("[data-learner-hide]").forEach(function (el) { el.hidden = true; });
    }
  }

  /* ---------- lead forms ---------- */
  var ENDPOINT = "https://pfhbikkeyphmbmybfbuh.supabase.co/functions/v1/save";
  $$("form[data-lead]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = (f.email.value || "").trim();
      var msg = f.querySelector("[data-msg]");
      var btn = f.querySelector("button[type=submit]");
      var say = function (t, ok) { if (msg) { msg.textContent = t; msg.dataset.ok = ok ? "1" : "0"; } };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say("Enter a valid email address.", false); f.email.focus(); return; }
      btn.disabled = true;
      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.assign({
          kind: "lead", source: f.getAttribute("data-lead"), module: f.getAttribute("data-module") || null,
          email: email, page_url: location.href, xbd_trap: f.xbd_trap ? f.xbd_trap.value : ""
        }, (window.XBD && window.XBD.formMeta ? window.XBD.formMeta() : {})))
      }).then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        var done = f.getAttribute("data-done") && document.querySelector(f.getAttribute("data-done"));
        if (done) {
          $$("[data-done-email]", done).forEach(function (el) { el.textContent = email; });
          f.hidden = true; done.hidden = false; done.focus();
        } else {
          say("You're on the list. We'll email you the launch date and price first.", true);
        }
        f.reset();
        if (window.dataLayer) window.dataLayer.push({ event: "rewire_lead", source: f.getAttribute("data-lead") });
      }).catch(function () {
        say("That didn't go through. Please try again in a moment.", false);
      }).then(function () { btn.disabled = false; });
    });
  });
})();
