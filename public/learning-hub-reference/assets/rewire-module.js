/* =====================================================================
   REWIRE module page components
   1. REWIREPlans   — plan cards, currency switch, founding-offer bar, hero/sticky price
   2. REWIREPreview — the free-preview player
   Both read window.REWIRE (assets/rewire-config.js). Load that file first.
   ===================================================================== */
(function () {
  var R = window.REWIRE;
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };
  var $ = function (s) { return document.querySelector(s); };

  /* plans: [{ tier:"explore", rec:bool, later:"Opens with Module 2", laterUrl, laterCta, for:"…", lead:"…", items:[…] }] */
  window.REWIREPlans = {
    mount: function (mod, plans) {
      var m = R.modules[mod], cur = R.getCurrency(), open = m.status === "open";
      function priceBlock(p) {
        var x = R.price(p.tier, cur);
        if (p.later) return '<div class="price"><b class="later">' + R.money(x.list, cur) + '</b><span>' + esc(p.later) + '</span></div>';
        if (!x.pct) return '<div class="price"><b>' + R.money(x.list, cur) + '</b><span>Per learner</span></div>';
        return '<div class="price"><b>' + R.money(x.now, cur) + '</b><span class="founding-tag">' + esc(R.founding.label) + '</span></div>' +
          '<p class="rises">' + esc(R.untilLine(p.tier, cur)) + '</p>';
      }
      function button(p) {
        var t = R.tiers[p.tier];
        if (p.later) return '<a class="btn btn-ghost" href="' + esc(p.laterUrl || "#") + '">' + esc(p.laterCta || "Find out more") + ' <span class="arrow">→</span></a>';
        var label = open ? "Choose " + t.name : "Join the waitlist";
        return '<a class="btn ' + (p.rec ? "btn-primary" : "btn-ghost") + '" data-tier="' + p.tier + '" href="' + esc(R.enrolUrl(mod, p.tier)) +
          '" target="_blank" rel="noopener">' + label + ' <span class="arrow">↗</span></a>';
      }
      function items(p) {
        var list = p.items.slice();
        if (p.tier === "engage" && !p.later && R.tiers.engage.extra) list = list.concat(R.tiers.engage.extra);
        return list.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
      }
      function foot() {
        var g = R.guarantee || {}, html = '<div class="assure">';
        if (g.short) html += '<div class="assure-item"><b>' + esc(g.short) + '</b><span>' + esc(g.long) + '</span></div>';
        html += '<div class="assure-item"><b>Certificate of completion</b><span>Issued by XBD when you finish the module.' +
          (R.certificateImage ? ' <a href="' + esc(R.certificateImage) + '" target="_blank" rel="noopener">See a sample</a>' : '') + '</span></div>';
        html += '<div class="assure-item"><b>Secure checkout</b><span>Pay in rupees or dollars on our course platform. Instant access on web and mobile.</span></div></div>';
        if (R.student && R.urls.studentPricing) html += '<p class="student-line">' + esc(R.student.text) + ' <a href="' + esc(R.urls.studentPricing) + '">' + esc(R.student.cta) + ' →</a></p>';
        (R.bundles || []).filter(function (b) { return !b.modules || b.modules.indexOf(mod) > -1; }).forEach(function (b) {
          html += '<a class="bundle" href="' + esc(R.withUtm(b.url)) + '" target="_blank" rel="noopener"><b>' + esc(b.title) + '</b><span>' + esc(b.note || "") + ' ↗</span></a>';
        });
        return html;
      }
      function render() {
        document.querySelectorAll("#cur [data-c]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-c") === cur); });
        $("#plans").innerHTML = plans.map(function (p) {
          var t = R.tiers[p.tier];
          return '<article class="plan' + (p.rec ? " rec" : "") + (p.later ? " later" : "") + '">' +
            (p.rec ? '<span class="flag">Recommended</span>' : "") +
            '<div><h3>' + esc(t.name) + '</h3><p class="tier-q">' + esc(t.verb) + '</p></div>' +
            '<div>' + priceBlock(p) + '</div>' +
            '<p class="for">' + esc(p.for) + '</p>' +
            '<ul class="incl">' + (p.lead ? '<li class="lead">' + esc(p.lead) + '</li>' : "") + items(p) + '</ul>' +
            button(p) + '</article>';
        }).join("");
        var note = cur === "INR" ? "Prices in Indian rupees for learners in India, inclusive of GST." : "Prices in US dollars for international learners.";
        if (!open) note += " Module " + m.code.replace(/^0/, "") + " opens soon. Join the waitlist to hear first and keep the founding price.";
        if ($("#planNote")) $("#planNote").textContent = note;
        if ($("#plansFoot")) $("#plansFoot").innerHTML = foot();
        var b = R.price(plans[0].tier, cur);
        if ($("#heroPrice")) $("#heroPrice").textContent = R.money(b.now, cur);
        if ($("#heroPriceLab")) $("#heroPriceLab").textContent = b.pct ? "From · founding price" : "From · certificate incl.";
        if ($("#stickyPrice")) $("#stickyPrice").textContent = "From " + R.money(b.now, cur) + (b.pct ? " · Founding price" : " · Certificate included");
        document.querySelectorAll("[data-assure]").forEach(function (el) {
          el.textContent = [R.guarantee && R.guarantee.short, "Certificate included", b.pct ? "Founding price " + R.money(b.now, cur) : null].filter(Boolean).join(" · ");
        });
      }
      var cs = $("#cur");
      if (cs) cs.addEventListener("click", function (e) {
        var b = e.target.closest("[data-c]"); if (!b) return;
        cur = b.getAttribute("data-c"); R.setCurrency(cur); render();
      });
      $("#plans").addEventListener("click", function (e) {
        var a = e.target.closest("[data-tier]");
        if (a) R.track("rewire_plan_click", { page: mod, module: mod, tier: a.getAttribute("data-tier"), currency: cur });
      });
      /* founding-offer bar: no countdown unless `ends` is set */
      var bar = $("#offerBar");
      if (bar) {
        if (R.foundingLive()) {
          bar.hidden = false;
          $("#offerText").textContent = R.founding.label + " now open · rises " + R.founding.untilText;
          var cnt = $("#offerCount");
          if (R.founding.ends && cnt) {
            var end = new Date(R.founding.ends);
            var tick = function () {
              var ms = end - Date.now(); if (ms <= 0) { bar.hidden = true; render(); return; }
              var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, mm = Math.floor(ms / 6e4) % 60;
              cnt.textContent = d > 0 ? "Ends in " + d + "d " + h + "h" : "Ends in " + h + "h " + mm + "m";
            };
            tick(); setInterval(tick, 60000);
          }
        } else bar.hidden = true;
      }
      render();
    }
  };

  /* ---------- Trust layer: instructor byline + portrait, proof band, endorsers ---------- */
  var ENDORSERS = [
    ["CP Gurnani", "Co-Founder & MD, AIONOS; former CEO, Tech Mahindra"],
    ["Najib Khan", "Chief Business Officer, Ooredoo Group"],
    ["Kapil Kaul", "CEO, CAPA India"],
    ["Khushru Siganporia", "Former VP-IT, IHCL / Taj Hotels"],
    ["Amin Mohammed", "CEO, Kout Food Group"]
  ];
  function face(cls) {
    var i = R.instructor || {};
    return i.photo
      ? '<img class="' + cls + '" src="' + esc(i.photo) + '" alt="' + esc(i.name) + '">'
      : '<span class="' + cls + ' is-empty" role="img" aria-label="Photo of ' + esc(i.name) + ' to come">AP</span>';
  }
  window.REWIRETrust = {
    mount: function (mod) {
      var i = R.instructor || {};
      document.querySelectorAll("[data-byline]").forEach(function (el) {
        el.innerHTML = face("byline-face") + '<span class="byline-text"><b>' + esc(i.name) + '</b><span>' + esc(i.credential) + '</span></span>';
      });
      document.querySelectorAll("[data-portrait]").forEach(function (el) {
        el.innerHTML = i.photo
          ? '<img src="' + esc(i.photo) + '" alt="' + esc(i.name) + '">'
          : '<span class="portrait-empty"><b>AP</b><em>Portrait of ' + esc(i.name) + ' goes here</em></span>';
      });
      document.querySelectorAll("[data-endorsers]").forEach(function (el) {
        el.innerHTML = ENDORSERS.map(function (e) { return "<li>" + esc(e[0]) + "<small>" + esc(e[1]) + "</small></li>"; }).join("");
      });
      var proof = document.getElementById("proofMount");
      if (proof) {
        var t = (R.testimonials || []).filter(function (x) { return !x.module || x.module === mod; });
        if (t.length) {
          proof.innerHTML = '<p class="eyebrow">What learners say</p><div class="quotes">' + t.slice(0, 3).map(function (x) {
            return '<figure class="quote"><blockquote>“' + esc(x.quote) + '”</blockquote><figcaption><b>' + esc(x.name) + '</b><span>' + esc(x.role) + '</span></figcaption></figure>';
          }).join("") + '</div>';
        } else {
          proof.innerHTML = '<div class="proof-open"><p class="eyebrow">Founding cohort · Now open</p>' +
            '<p class="proof-line">REWIRE X launches in 2026. The first learners help shape it, at the founding price.</p></div>' +
            '<div class="proof-book"><p class="proof-label">The book behind the programme is endorsed by</p><ul class="proof-names">' +
            ENDORSERS.slice(0, 4).map(function (e) { return "<li><b>" + esc(e[0]) + "</b><span>" + esc(e[1]) + "</span></li>"; }).join("") + '</ul></div>';
        }
      }
    }
  };

  /* ---------- Email capture ---------- */
  window.REWIRELead = {
    /* returns form markup; one delegated submit handler serves every form on the page */
    form: function (source, mod, label, detail) {
      return '<form class="lead" data-source="' + esc(source) + '" data-module="' + esc(mod) + '" data-detail="' + esc(detail || "") + '" novalidate>' +
        '<label class="lead-label" for="lead-' + esc(source) + '">' + esc(label) + '</label>' +
        '<div class="lead-row"><input id="lead-' + esc(source) + '" type="email" name="email" autocomplete="email" placeholder="you@company.com" required>' +
        '<button type="submit" class="btn btn-primary">Send it</button></div>' +
        '<p class="lead-note">' + esc((R.lead && R.lead.consent) || "") + '</p></form>';
    }
  };
  document.addEventListener("submit", function (e) {
    var f = e.target.closest && e.target.closest("form.lead");
    if (!f) return;
    e.preventDefault();
    var input = f.querySelector("input[type=email]"), note = f.querySelector(".lead-note"), email = (input.value || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { note.textContent = "Please enter a valid email address."; input.focus(); return; }
    var ep = R.lead && R.lead.endpoint;
    if (!ep) { note.textContent = "Not connected yet: your developer links this form to Mailchimp (README 4a)."; return; }
    var btn = f.querySelector("button"); btn.disabled = true; btn.textContent = "Sending…";
    fetch(ep, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email, source: f.getAttribute("data-source"), module: f.getAttribute("data-module"), detail: f.getAttribute("data-detail") }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); })
      .then(function () {
        R.track("rewire_lead", { source: f.getAttribute("data-source"), module: f.getAttribute("data-module") });
        f.innerHTML = '<p class="lead-done"><b>On its way.</b> Check your inbox for an email from XBD.</p>';
      })
      .catch(function () { btn.disabled = false; btn.textContent = "Send it"; note.textContent = "That didn't go through. Please try again in a moment."; });
  });

  /* ---------- Hero trailer: replaces the hero visual when a trailer is configured ---------- */
  window.REWIREHero = {
    trailer: function (mod) {
      var t = R.modules[mod].trailer, slot = document.getElementById("heroMedia");
      if (!slot) return;
      /* On phones the hero chart would push proof and the free lessons a full screen down:
         without a trailer, it moves into the "why now" section instead. */
      if (!t) {
        var home0 = document.getElementById("visualHome");
        if (home0 && slot.firstElementChild && matchMedia("(max-width: 960px)").matches) {
          home0.appendChild(slot.firstElementChild); slot.hidden = true;
        }
        return;
      }
      var src = t.type === "youtube" ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(t.id) + "?autoplay=1&rel=0" : t.url;
      var visual = slot.firstElementChild, home = document.getElementById("visualHome");
      if (visual && home) home.appendChild(visual);
      slot.innerHTML = '<div class="trailer-card"><button type="button" class="trailer-play" id="trailerPlay"><span class="pv-tri" aria-hidden="true"></span>' +
        '<span>Watch the 90-second trailer</span></button>' + face("trailer-face") + '</div>';
      document.getElementById("trailerPlay").addEventListener("click", function () {
        R.track("rewire_trailer_play", { module: mod });
        slot.querySelector(".trailer-card").innerHTML = '<iframe class="pv-frame" src="' + esc(src) + '" title="Module trailer" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      });
    }
  };

  /* data-href="m2" data-hash="enrol" → link from config; data-url="bookCall" → R.urls.bookCall */
  window.REWIRELinks = function () {
    document.querySelectorAll("[data-href]").forEach(function (a) {
      a.href = R.urls[a.getAttribute("data-href")] + (a.getAttribute("data-hash") ? "#" + a.getAttribute("data-hash") : "");
    });
    document.querySelectorAll("[data-url]").forEach(function (a) { var u = R.urls[a.getAttribute("data-url")]; if (u) a.href = u; });
  };
})();

/* =====================================================================
   REWIRE preview player
   Renders the "Watch before you decide" section on a module page from
   window.REWIRE.modules[<key>].previews (see rewire-config.js).

   Markup needed on the page:
     <div id="previewMount" data-module="m1"></div>
   Public API (used by the curriculum list on each module page):
     REWIREPreview.has("A9")          → true if A9 is a free preview
     REWIREPreview.open("A9")         → scrolls to the section and selects A9
   ===================================================================== */
(function () {
  var R = window.REWIRE;
  var state = { mod: null, items: [], i: 0, mount: null };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };

  function playHref(item) {
    var p = item.play || {};
    if (p.type === "youtube") return "https://www.youtube.com/watch?v=" + encodeURIComponent(p.id);
    if (p.type === "embed") return p.url;
    return p.url || R.modules[state.mod].graphy.courseUrl || "";
  }
  function embedSrc(item) {
    var p = item.play || {};
    if (p.type === "youtube") return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(p.id) + "?autoplay=1&rel=0";
    if (p.type === "embed" && p.url) return p.url + (p.url.indexOf("?") < 0 ? "?" : "&") + "autoplay=1";
    return "";
  }

  function poster(item) {
    var href = playHref(item), inline = !!embedSrc(item);
    var code = item.id === "intro" ? "AP" : item.id;
    var bg = item.poster ? ' style="background-image:url(\'' + esc(item.poster) + '\')"' : "";
    var cta;
    if (inline) {
      cta = '<button type="button" class="pv-play" id="pvPlay"><span class="pv-tri" aria-hidden="true"></span><span>Play preview</span></button>';
    } else if (href) {
      cta = '<a class="pv-play" id="pvPlay" href="' + esc(href) + '" target="_blank" rel="noopener"><span class="pv-tri" aria-hidden="true"></span><span>Watch free preview</span><span class="pv-ext" aria-hidden="true">↗</span></a>' +
            '<p class="pv-where">Opens the course page, where this lesson is free to watch.</p>';
    } else {
      cta = '<span class="pv-play is-off">Preview opens at launch</span>';
    }
    return '<div class="pv-poster' + (item.poster ? " has-img" : "") + '"' + bg + '>' +
      '<span class="pv-code" aria-hidden="true">' + esc(code) + '</span>' +
      '<div class="pv-meta">' +
        '<p class="pv-sec">' + esc(item.section) + (item.duration ? ' · ' + esc(item.duration) : '') + '</p>' +
        '<p class="pv-title">' + esc(item.title) + '</p>' +
        '<div class="pv-cta">' + cta + '</div>' +
      '</div></div>';
  }

  function renderStage() {
    var item = state.items[state.i];
    var stage = state.mount.querySelector(".pv-stage");
    stage.innerHTML = poster(item);
    stage.setAttribute("aria-label", "Preview: " + item.title);
    var btn = stage.querySelector("#pvPlay");
    if (!btn) return;
    btn.addEventListener("click", function () {
      R.track("rewire_preview_play", { module: state.mod, lesson: item.id, mode: (item.play || {}).type });
      var src = embedSrc(item);
      if (!src) return; // external link: browser follows the href
      stage.innerHTML = '<iframe class="pv-frame" src="' + esc(src) + '" title="' + esc(item.title) +
        '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>' +
        '<a class="pv-fallback" href="' + esc(playHref(item)) + '" target="_blank" rel="noopener">Video not loading? Open it in a new tab ↗</a>';
    });
  }

  function renderList() {
    var list = state.mount.querySelector(".pv-list");
    list.innerHTML = state.items.map(function (it, k) {
      return '<li><button type="button" class="pv-item" data-k="' + k + '" aria-pressed="' + (k === state.i) + '">' +
        '<span class="pv-icode">' + esc(it.id === "intro" ? "▶" : it.id) + '</span>' +
        '<span class="pv-itext"><b>' + esc(it.title) + '</b><span>' + esc(it.why) + '</span></span>' +
        (it.duration ? '<span class="pv-dur">' + esc(it.duration) + '</span>' : '') +
        '</button></li>';
    }).join("");
  }

  function select(k) {
    state.i = k;
    state.mount.querySelectorAll(".pv-item").forEach(function (b, j) { b.setAttribute("aria-pressed", j === k); });
    renderStage();
  }

  window.REWIREPreview = {
    mount: function (el) {
      if (!el || !R) return;
      state.mount = el;
      state.mod = el.getAttribute("data-module");
      var m = R.modules[state.mod];
      state.items = (m.previews || []).slice();
      if (R.instructorVideo) state.items.push(R.instructorVideo);
      el.innerHTML = '<div class="pv"><div class="pv-stage" role="region"></div>' +
        '<div class="pv-side"><p class="pv-count">' + (m.previews || []).length + ' free lessons · same videos enrolled learners see</p>' +
        '<ol class="pv-list"></ol></div></div>';
      renderList();
      renderStage();
      el.querySelector(".pv-list").addEventListener("click", function (e) {
        var b = e.target.closest(".pv-item");
        if (b) select(+b.getAttribute("data-k"));
      });
    },
    has: function (id) {
      return state.items.some(function (it) { return it.id === id && it.id !== "intro"; });
    },
    open: function (id) {
      var k = state.items.findIndex(function (it) { return it.id === id; });
      if (k < 0) return;
      select(k);
      var sec = document.getElementById("preview");
      if (sec) sec.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      var play = state.mount.querySelector("#pvPlay");
      if (play) setTimeout(function () { play.focus({ preventScroll: true }); }, 400);
    }
  };
})();
