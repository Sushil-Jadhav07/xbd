"use client";

/* React port of the redesign's assets/site.js. Each page renders <SiteScripts page="…" /> once;
   on mount it wires up that page's markup exactly as site.js did, and tears everything down on unmount
   so client-side navigation never leaves observers, listeners or animation frames behind.
   Prices, the founding offer and outbound links come from window.REWIRE (public/rewire/rewire-config.js). */

import { useEffect } from "react";

const $$ = (s, root) => Array.prototype.slice.call((root || document).querySelectorAll(s));
const reducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- config-driven content: links, prices, offer, guarantee, module facts ---------- */
function applyConfig(R) {
  $$("[data-url]").forEach((a) => {
    const u = R.urls && R.urls[a.getAttribute("data-url")];
    if (u && /^https?:/.test(u)) a.href = u;
  });
  const cur = R.getCurrency();
  const live = R.foundingLive();
  $$("[data-price-now]").forEach((el) => { el.textContent = R.money(R.price(el.getAttribute("data-price-now"), cur).now, cur); });
  $$("[data-price-list]").forEach((el) => { el.textContent = R.money(R.price(el.getAttribute("data-price-list"), cur).list, cur); });
  $$("[data-founding-note]").forEach((el) => { el.hidden = !live; if (live) el.textContent = R.founding.label; });
  $$("[data-guarantee]").forEach((el) => { if (R.guarantee) el.textContent = R.guarantee.short; });
  $$("[data-m1]").forEach((el) => { const v = R.modules.m1[el.getAttribute("data-m1")]; if (v) el.textContent = v; });
}

/* ---------- REWIRE X art: hero wiring and cover banners (idempotent for StrictMode re-runs) ---------- */
function mountArt() {
  if (window.REWIREWires) window.REWIREWires.hero();
  if (window.REWIREArt) {
    $$("[data-cover]").forEach((el) => {
      if (el.querySelector(":scope > .cover")) return;
      el.insertAdjacentHTML("afterbegin", window.REWIREArt.cover("REWIRE X", el.getAttribute("data-cover"), el.getAttribute("data-cover-sub")));
    });
  }
}

/* ---------- analytics: every primary action is a named event ---------- */
function trackClicks(R, page) {
  const onClick = (e) => {
    const a = e.target.closest && e.target.closest("[data-track]");
    if (a) R.track("xbd_cta_click", { cta: a.getAttribute("data-track"), page });
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}

/* ---------- enquiry forms (Contact, Organisations) ---------- */
function enquiryForms(R, page) {
  const offs = $$("form[data-enquiry]").map((f) => {
    const onSubmit = (e) => {
      e.preventDefault();
      const msg = f.querySelector(".form__msg"), btn = f.querySelector("button[type=submit]");
      if (!f.checkValidity()) {
        msg.className = "form__msg is-err";
        msg.textContent = "Please complete the required fields and accept the privacy notice.";
        f.reportValidity && f.reportValidity();
        return;
      }
      const ep = f.getAttribute("data-endpoint");
      const data = {};
      new FormData(f).forEach((v, k) => { data[k] = v; });
      data.kind = "enquiry";
      data.page_url = location.href;
      Object.assign(data, (window.XBD && window.XBD.formMeta ? window.XBD.formMeta() : {}));
      if (!ep) { msg.className = "form__msg is-err"; msg.textContent = "This form is not connected yet. Please email anuj@xbd.co.in."; return; }
      btn.disabled = true; btn.textContent = "Sending…";
      fetch(ep, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
        .then((r) => { if (!r.ok) throw new Error(r.status); })
        .then(() => {
          R.track("xbd_enquiry", { topic: data.topic || "", page });
          f.reset(); btn.disabled = false; btn.textContent = "Send enquiry";
          msg.className = "form__msg is-ok"; msg.textContent = "Thank you. Your enquiry has reached XBD, and you will hear back within one business day.";
        })
        .catch(() => {
          btn.disabled = false; btn.textContent = "Send enquiry";
          msg.className = "form__msg is-err"; msg.textContent = "That didn't go through. Please try again, or email anuj@xbd.co.in.";
        });
    };
    f.addEventListener("submit", onSubmit);
    return () => f.removeEventListener("submit", onSubmit);
  });
  return () => offs.forEach((off) => off());
}

/* ---------- video facades: a plain YouTube link until clicked ---------- */
function videoFacades() {
  const onClick = (e) => {
    const a = e.target.closest && e.target.closest("a.vid[data-yt-inline]");
    if (!a) return;
    e.preventDefault();
    const id = a.getAttribute("data-yt");
    a.classList.add("is-playing");
    a.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?autoplay=1&rel=0&modestbranding=1" title="' + (a.getAttribute("data-title") || "Video") +
      '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    try { (window.dataLayer = window.dataLayer || []).push({ event: "xbd_video_play", video: id }); } catch (err) {}
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}

/* ---------- X-Framework diagram: the networks pulse, converge into the X-Factor, and the signal
   that reaches the three outcomes doubles every cycle (×2, ×4, ×8, ×16). Static for reduced motion. ---------- */
function xFramework() {
  const NS = "http://www.w3.org/2000/svg";
  const reduce = reducedMotion();
  const offs = $$("svg[data-xfw]").map((svg) => {
    const ins = $$(".xf-in", svg), outs = $$(".xf-out", svg), bars = $$(".xf-bar", svg);
    const boxes = $$(".xf-box", svg), links = $$(".xf-link", svg);
    const ring = svg.querySelector(".xf-ring"), glow = svg.querySelector(".xf-glow"), mult = svg.querySelector(".xf-mult");
    const layer = svg.querySelector(".xf-pulses");
    if (!ins.length || !outs.length) return null;
    if (reduce) {
      bars.forEach((b) => b.setAttribute("width", 280));
      mult.textContent = "×16";
      return null;
    }
    layer.textContent = "";
    const inLen = ins.map((p) => p.getTotalLength());
    const outLen = outs.map((p) => p.getTotalLength());
    const MAXN = 16;
    const dot = (cls, r) => { const c = document.createElementNS(NS, "circle"); c.setAttribute("class", cls); c.setAttribute("r", r); c.style.opacity = 0; layer.appendChild(c); return c; };
    const pin = ins.map(() => dot("xf-p-in", 4));
    const pout = outs.map(() => { const a = []; for (let i = 0; i < MAXN; i++) a.push(dot("xf-p-out", 3.2)); return a; });
    const phase = links.map(() => Math.random() * 6.28);
    const CYCLE = 3600, IN = 1100, STEP = 70, TRAVEL = 900;
    let t0 = null, running = false, raf = 0;
    const ease = (p) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
    const place = (c, path, len, p) => { const pt = path.getPointAtLength(len * p); c.setAttribute("cx", pt.x); c.setAttribute("cy", pt.y); };
    function frame(ts) {
      if (!running) return;
      if (t0 === null) t0 = ts;
      const el = ts - t0, cyc = Math.floor(el / CYCLE), t = el % CYCLE, k = cyc % 4, n = Math.pow(2, k + 1);
      /* 1. the networks: links flicker, harder while signal is gathering */
      const act = t < IN ? 1 : 0.35;
      links.forEach((l, i) => {
        const s = (Math.sin(ts * 0.004 + phase[i]) + 1) / 2;
        l.style.opacity = (0.3 + 0.6 * Math.pow(s, 4) * act).toFixed(3);
      });
      /* 2. convergence: one pulse from each network into the junction */
      pin.forEach((c, i) => {
        const p = t / IN;
        if (p <= 1) { place(c, ins[i], inLen[i], ease(p)); c.style.opacity = p < 0.08 ? p / 0.08 : 1; }
        else c.style.opacity = 0;
      });
      /* 3. the X-Factor: the junction ignites, harder each cycle */
      const since = t - IN, burst = since > 0 ? Math.exp(-since / 450) : 0;
      ring.setAttribute("r", (30 + burst * (8 + k * 4)).toFixed(2));
      glow.style.opacity = (0.45 + burst * (0.25 + k * 0.1)).toFixed(3);
      mult.textContent = since > 0 ? "×" + n : (cyc ? "×" + Math.pow(2, ((cyc - 1) % 4) + 1) : "");
      /* 4. divergence: n pulses per outcome, n doubling every cycle */
      let arrived = 0;
      pout.forEach((list, j) => {
        for (let m = 0; m < MAXN; m++) {
          const c = list[m];
          if (m >= n) { c.style.opacity = 0; continue; }
          const p = (t - IN - m * STEP) / TRAVEL;
          if (p < 0) c.style.opacity = 0;
          else if (p <= 1) { place(c, outs[j], outLen[j], ease(p)); c.style.opacity = 1; }
          else { c.style.opacity = 0; if (j === 0) arrived++; }
        }
      });
      const frac = arrived / MAXN;
      bars.forEach((b) => b.setAttribute("width", (280 * frac).toFixed(1)));
      boxes.forEach((b) => { b.style.strokeWidth = (1 + frac * 1.6).toFixed(2); });
      raf = requestAnimationFrame(frame);
    }
    const start = () => { if (running) return; running = true; t0 = null; raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    let io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? start() : stop())), { threshold: 0.2 });
      io.observe(svg);
    } else start();
    const onVis = () => { if (document.hidden) stop(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { stop(); io && io.disconnect(); document.removeEventListener("visibilitychange", onVis); layer.textContent = ""; };
  });
  return () => offs.forEach((off) => off && off());
}

/* ---------- generic tabs: [data-tabs] holds [role=tab] buttons whose aria-controls name a panel ---------- */
function tabs() {
  const offs = [];
  $$("[data-tabs]").forEach((list) => {
    const tabEls = $$("[role=tab]", list);
    function show(t, focus, scroll) {
      tabEls.forEach((x) => {
        const on = x === t;
        x.setAttribute("aria-selected", on ? "true" : "false");
        x.tabIndex = on ? 0 : -1;
        const p = document.getElementById(x.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
      if (focus) t.focus();
      const p = document.getElementById(t.getAttribute("aria-controls"));
      if (scroll && p && window.matchMedia("(max-width: 960px)").matches && list.hasAttribute("data-scroll"))
        p.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    }
    tabEls.forEach((t, i) => {
      const onClick = () => show(t, false, true);
      const onKey = (e) => {
        const k = e.key;
        let j = -1;
        if (k === "ArrowRight" || k === "ArrowDown") j = (i + 1) % tabEls.length;
        if (k === "ArrowLeft" || k === "ArrowUp") j = (i - 1 + tabEls.length) % tabEls.length;
        if (k === "Home") j = 0;
        if (k === "End") j = tabEls.length - 1;
        if (j > -1) { e.preventDefault(); show(tabEls[j], true, false); }
      };
      t.addEventListener("click", onClick);
      t.addEventListener("keydown", onKey);
      offs.push(() => { t.removeEventListener("click", onClick); t.removeEventListener("keydown", onKey); });
    });
    const first = tabEls.filter((t) => t.getAttribute("aria-selected") === "true")[0] || tabEls[0];
    if (first) show(first, false, false);
  });
  /* a discipline's "Chapter n" link opens that chapter in the contents map */
  const onChapter = (e) => {
    const a = e.target.closest && e.target.closest("[data-open-chapter]");
    if (!a) return;
    const t = document.getElementById("tab-ch-" + a.getAttribute("data-open-chapter"));
    if (t) { e.preventDefault(); t.click(); document.getElementById("contents").scrollIntoView({ behavior: "smooth" }); }
  };
  document.addEventListener("click", onChapter);
  offs.push(() => document.removeEventListener("click", onChapter));
  return () => offs.forEach((off) => off());
}

/* ---------- hyper-growth curve: eras appear in turn, the curve draws and bends, 'we are here' lights,
   the projection follows; a glow then keeps running the curve, accelerating as it goes. ---------- */
function growthCurve() {
  if (reducedMotion() || !("IntersectionObserver" in window)) return () => {};
  const offs = $$("svg[data-xg]").map((svg) => {
    const fig = svg.closest(".xg") || svg;
    const track = svg.querySelector(".xg-track"), runner = svg.querySelector(".xg-runner");
    const counters = $$("#why-now [data-count]");
    const r = fig.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.85) return null; /* already on screen at load: leave it at rest */
    fig.classList.add("xg-pre");
    counters.forEach((c) => { c.textContent = "0"; });
    const len = track.getTotalLength();
    let raf = 0, t0 = null, live = false;
    const timers = [], countRafs = [];
    function run(ts) {
      if (!live) return;
      if (t0 === null) t0 = ts;
      const p = ((ts - t0) % 5200) / 5200, q = Math.pow(p, 2.6); /* slow start, fast finish: exponential feel */
      const pt = track.getPointAtLength(len * q);
      runner.setAttribute("cx", pt.x); runner.setAttribute("cy", pt.y);
      runner.style.opacity = p > 0.94 ? (1 - p) / 0.06 : (p < 0.04 ? p / 0.04 : 1);
      raf = requestAnimationFrame(run);
    }
    function count() {
      counters.forEach((c, i) => {
        const to = +c.getAttribute("data-count"), dur = 1400 + i * 150;
        let start = null;
        function step(ts) {
          if (start === null) start = ts;
          const p = Math.min(1, (ts - start) / dur), e = 1 - Math.pow(1 - p, 3);
          c.textContent = Math.round(to * e);
          if (p < 1) countRafs[i] = requestAnimationFrame(step);
        }
        countRafs[i] = requestAnimationFrame(step);
      });
    }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.isIntersecting && fig.classList.contains("xg-pre")) {
          fig.classList.add("xg-run");
          requestAnimationFrame(() => fig.classList.remove("xg-pre"));
          timers.push(setTimeout(count, 1800));
          timers.push(setTimeout(() => { fig.classList.add("xg-live"); live = true; raf = requestAnimationFrame(run); }, 4200));
        } else if (e.isIntersecting && fig.classList.contains("xg-live") && !live) {
          live = true; raf = requestAnimationFrame(run);
        } else if (!e.isIntersecting && live) {
          live = false; cancelAnimationFrame(raf);
        }
      });
    }, { threshold: 0.3 });
    io.observe(fig);
    return () => {
      io.disconnect(); live = false; cancelAnimationFrame(raf);
      timers.forEach(clearTimeout); countRafs.forEach(cancelAnimationFrame);
      fig.classList.remove("xg-pre", "xg-run", "xg-live");
      counters.forEach((c) => { c.textContent = c.getAttribute("data-count"); });
    };
  });
  return () => offs.forEach((off) => off && off());
}

/* ---------- LinkedIn feed slot: load the third-party widget only when the section is about to be seen ---------- */
function linkedInFeed() {
  const offs = $$("[data-linkedin-feed][data-embed-src]").map((slot) => {
    const src = slot.getAttribute("data-embed-src");
    if (!src) return null; /* not connected yet: fallback cards stay */
    const go = () => {
      const done = () => slot.classList.add("is-live");
      const existing = document.querySelector('script[src="' + src + '"]');
      if (existing) { done(); return; }
      const s = document.createElement("script");
      s.src = src; s.async = true; s.defer = true; s.onload = done;
      document.body.appendChild(s);
    };
    if (!("IntersectionObserver" in window)) { go(); return null; }
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); go(); } }, { rootMargin: "600px 0px" });
    io.observe(slot);
    return () => io.disconnect();
  });
  return () => offs.forEach((off) => off && off());
}

export default function SiteScripts({ page = "" }) {
  useEffect(() => {
    const R = window.REWIRE || null;
    const offs = [videoFacades(), xFramework(), tabs(), growthCurve(), linkedInFeed()];
    if (R) {
      applyConfig(R);
      mountArt();
      offs.push(trackClicks(R, page), enquiryForms(R, page));
    }
    return () => offs.forEach((off) => off && off());
  }, [page]);

  return null;
}
