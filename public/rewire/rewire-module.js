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

  /* ---------- Founding Members countdown ----------
     Counts down to R.founding.ends only (a fixed timestamp: never per visitor, never reset).
     cdHtml() gives the four-box version; [data-cd-inline] elements get the compact text.
     At the deadline every countdown disappears and onEnd() runs (prices switch to regular). */
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  window.REWIRECountdown = {
    left: function () {
      var ms = Math.max(0, new Date(R.founding.ends).getTime() - Date.now());
      return { d: pad(Math.floor(ms / 864e5)), h: pad(Math.floor(ms / 36e5) % 24), m: pad(Math.floor(ms / 6e4) % 60), s: pad(Math.floor(ms / 1e3) % 60), ms: ms };
    },
    html: function () {
      var v = this.left();
      return '<div class="fm-cd" data-fm-cd><p class="fm-cd-k">The invitation closes in</p><div class="fm-cd-boxes">' +
        [["d", "Days"], ["h", "Hours"], ["m", "Minutes"], ["s", "Seconds"]].map(function (x) {
          return '<div><b data-cdv="' + x[0] + '">' + v[x[0]] + '</b><span>' + x[1] + '</span></div>';
        }).join("") + '</div><p class="fm-cd-note">Friday 18 December, 11:59 pm IST, or sooner if all ' + esc(R.founding.places) + ' places are taken</p></div>';
    },
    start: function (onEnd) {
      if (this._t || !R.founding || !R.founding.ends) return;
      var self = this;
      var tick = function () {
        var v = self.left(), ms = v.ms;
        if (ms <= 0) {
          clearInterval(self._t);
          document.querySelectorAll("[data-fm-cd],[data-cd-wrap]").forEach(function (el) { el.hidden = true; });
          if (onEnd) onEnd();
          return;
        }
        document.querySelectorAll("[data-cdv]").forEach(function (el) { el.textContent = v[el.getAttribute("data-cdv")]; });
        document.querySelectorAll("[data-cd-inline]").forEach(function (el) { el.textContent = +v.d + "d " + v.h + "h " + v.m + "m " + v.s + "s"; });
      };
      tick(); this._t = setInterval(tick, 1000);
    }
  };

  /* plans: [{ tier:"explore", rec:bool, later:"Opens with Module 2", laterUrl, laterCta, for:"…", lead:"…", items:[…] }] */
  window.REWIREPlans = {
    mount: function (mod, plans) {
      var m = R.modules[mod], cur = R.getCurrency(), open = m.status === "open";
      function priceBlock(p) {
        var x = R.price(p.tier, cur);
        if (p.later) return '<div class="price"><b class="later">' + R.money(x.list, cur) + '</b><span>' + esc(p.later) + '</span></div>';
        if (!x.pct) return '<div class="price"><b>' + R.money(x.list, cur) + '</b><span>Per learner</span></div>';
        return '<div class="price"><b>' + R.money(x.now, cur) + '</b><s class="was" aria-label="Regular price">' + R.money(x.list, cur) + '</s>' +
          '<span class="founding-tag">' + esc(R.founding.label) + '</span></div>' +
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
        var fr = R.founding && R.founding.rates && R.founding.rates[p.tier];
        if (mod === "m1" && R.foundingLive() && fr && !p.later)
          list.push(R.tiers[p.tier].name + " Founder status: " + fr + "% below the regular price of every future module");
        return list.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
      }
      function foot() {
        var g = R.guarantee || {}, html = '<div class="assure">';
        if (g.short) html += '<div class="assure-item"><b>' + esc(g.short) + '</b><span>' + esc(g.long) + '</span></div>';
        html += '<div class="assure-item"><b>Certificate of completion</b><span>Issued by XBD when you finish the module.' +
          (R.certificateImage ? ' <a href="' + esc(R.certificateImage) + '" target="_blank" rel="noopener">See a sample</a>' : '') + '</span></div>';
        html += '<div class="assure-item"><b>Secure checkout</b><span>Pay in rupees or dollars on our course platform. Instant access on web and mobile.</span></div></div>';
        if (mod === "m1" && R.foundingLive()) {
          var dE = R.price("engage", cur).now - R.price("explore", cur).now;
          html = '<div class="fm-notes"><p>Engage costs ' + R.money(dE, cur) + ' more today. If you go on to Module 2 and the capability programme, the higher founding rate returns more than that. ' +
            'Started with Explore? Upgrade before Module 2 opens and your rate rises to ' + esc(R.founding.rates.engage) + '%. ' +
            '<a href="' + esc(R.founding.page) + '">What Founding Members get →</a></p></div>' + html;
        }
        if (R.student) html += '<p class="student-line">' + esc(R.student.text) +
          (R.student.cta && R.urls.studentPricing ? ' <a href="' + esc(R.urls.studentPricing) + '">' + esc(R.student.cta) + ' →</a>' : '') + '</p>';
        html += '<p class="student-line">Prices are subject to revision. A revision never changes a purchase already made, or a Founding Member’s percentage below the regular price.</p>';
        (R.bundles || []).filter(function (b) { return !b.modules || b.modules.indexOf(mod) > -1; }).forEach(function (b) {
          html += '<a class="bundle" href="' + esc(R.withUtm(b.url)) + '" target="_blank" rel="noopener"><b>' + esc(b.title) + '</b><span>' + esc(b.note || "") + ' ↗</span></a>';
        });
        return html;
      }
      function render() {
        var live = R.foundingLive(), pc = document.getElementById("plansCd");
        if (mod === "m1" && live && !pc) {
          pc = document.createElement("div"); pc.id = "plansCd"; pc.setAttribute("data-cd-wrap", "");
          pc.innerHTML = REWIRECountdown.html();
          $("#plans").parentNode.insertBefore(pc, $("#plans"));
        }
        if (pc) pc.hidden = !live;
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
        if (!open) note += " Module " + m.code.replace(/^0/, "") + " opens soon. Join the waitlist to hear first and keep the Founding Member price.";
        if ($("#planNote")) $("#planNote").textContent = note;
        if ($("#plansFoot")) $("#plansFoot").innerHTML = foot();
        var b = R.price(plans[0].tier, cur);
        if ($("#heroPrice")) $("#heroPrice").textContent = R.money(b.now, cur);
        document.querySelectorAll("[data-hero-cta]").forEach(function (el) { el.textContent = open ? "Start learning" : "Join the launch list"; });
        if ($("#heroPriceLab")) $("#heroPriceLab").textContent = b.founding ? "Founding Member price" : "certificate included";
        if ($("#stickyPrice")) $("#stickyPrice").textContent = "From " + R.money(b.now, cur) + (b.founding ? " · Founding Member price" : " · Certificate included");
        document.querySelectorAll("[data-assure]").forEach(function (el) {
          el.textContent = [R.guarantee && R.guarantee.short, "Certificate included",
            b.founding ? "Founding Member price from " + R.money(b.now, cur) + " · " + R.founding.untilShort : null].filter(Boolean).join(" · ");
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
      /* Founding Members offer bar with the live countdown */
      var bar = $("#offerBar");
      if (bar) {
        if (R.foundingLive()) {
          bar.hidden = false;
          bar.setAttribute("href", R.founding.page);
          $("#offerText").innerHTML = 'Founding Members invitation closes in <span class="ob-cd" data-cd-inline></span>' +
            '<span class="ob-more"> · ' + esc(R.founding.places) + ' Founding Member places, 5–18 December. Module 1 at half price.</span>';
          var go = bar.querySelector(".go"); if (go) go.textContent = "See Founding Members →";
        } else bar.hidden = true;
      }
      if (R.foundingLive()) REWIRECountdown.start(function () { if (bar) bar.hidden = true; render(); });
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
          proof.innerHTML = (R.foundingLive()
            ? '<div class="proof-open"><p class="eyebrow">Founding Members · ' + esc(R.founding.places) + ' places · Closes 18 December</p>' +
              '<p class="proof-line">The first ' + esc(R.founding.places) + ' learners join as Founding Members: Module 1 at half price, 20–30% below the regular price of every module that follows, and a voice in what we build next.</p>' +
              '<a class="proof-link" href="' + esc(R.founding.page) + '">What Founding Members get →</a></div>'
            : '<div class="proof-open"><p class="eyebrow">REWIRE X · Module 1</p><p class="proof-line">The first learners help shape REWIRE X. Reviews will appear here as they arrive.</p></div>') +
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
      body: JSON.stringify(Object.assign({ kind: "lead", page_url: location.href, email: email, source: f.getAttribute("data-source"), module: f.getAttribute("data-module"), detail: f.getAttribute("data-detail") }, (window.XBD && window.XBD.formMeta ? window.XBD.formMeta() : {}))) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); })
      .then(function () {
        R.track("rewire_lead", { source: f.getAttribute("data-source"), module: f.getAttribute("data-module") });
        f.innerHTML = '<p class="lead-done"><b>On its way.</b> Check your inbox for an email from XBD.</p>';
      })
      .catch(function () { btn.disabled = false; btn.textContent = "Send it"; note.textContent = "That didn't go through. Please try again in a moment."; });
  });

  /* ---------- Hero trailer: replaces the hero visual when a trailer is configured ---------- */
  window.REWIREHero = {
    /* No trailer: the cover's play button opens free lesson 1 (REWIREPreview.bindCover).
       With a trailer: the cover's play button plays the trailer in place instead. */
    trailer: function (mod) {
      var t = R.modules[mod].trailer, slot = document.getElementById("heroMedia");
      if (!t || !slot) return;
      var src = t.type === "youtube" ? "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(t.id) + "?autoplay=1&rel=0" : t.url;
      var host = slot.querySelector("[data-cover-play]");
      if (!host) return;
      host.removeAttribute("data-cover-play");
      host.innerHTML = '<button type="button" class="cv-play"><span class="cv-tri" aria-hidden="true"></span><span><b>Watch the 90-second trailer</b><small>Why this module, in Anuj Pandey\'s words</small></span></button>';
      host.firstChild.addEventListener("click", function () {
        R.track("rewire_trailer_play", { module: mod });
        slot.querySelector(".hero-cover").innerHTML = '<iframe class="pv-frame" src="' + esc(src) + '" title="Module trailer" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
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

  /* Cards: one per free lesson. Graphy lessons open the course page in a new tab
     (where the preview plays for logged-out visitors); embed/YouTube lessons play
     in a modal on this page. */
  function card(item, k) {
    var href = playHref(item), inline = !!embedSrc(item), code = item.id === "intro" ? "Meet Anuj" : "Lesson " + item.id;
    var thumb = '<span class="pvc-thumb' + (item.poster ? " has-img" : "") + '"' +
      (item.poster ? ' style="background-image:url(\'' + esc(item.poster) + '\')"' : "") + '>' +
      (item.poster ? "" : window.REWIREArt.lines()) +
      '<span class="pvc-code" aria-hidden="true">' + esc(item.id === "intro" ? "AP" : item.id) + '</span>' +
      '<span class="pvc-play" aria-hidden="true"></span>' +
      (item.duration ? '<span class="pvc-dur">' + esc(item.duration) + '</span>' : '') + '</span>';
    var body = '<span class="pvc-body"><span class="pvc-sec">' + esc(code) + ' · Free preview</span>' +
      '<b class="pvc-title">' + esc(item.title) + '</b><span class="pvc-why">' + esc(item.why || "") + '</span>' +
      '<span class="pvc-go">' + (inline ? "Play here ▶" : href ? "Watch on the course page ↗" : "Opens at launch") + '</span></span>';
    if (inline) return '<button type="button" class="pvc" data-k="' + k + '">' + thumb + body + '</button>';
    if (href) return '<a class="pvc" data-k="' + k + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + thumb + body + '</a>';
    return '<div class="pvc is-off">' + thumb + body + '</div>';
  }

  function modal(item) {
    var d = document.getElementById("pvModal");
    if (!d) {
      document.body.insertAdjacentHTML("beforeend", '<dialog class="pv-modal" id="pvModal" aria-label="Preview lesson">' +
        '<div class="pv-mbox"><button type="button" class="pv-x" aria-label="Close">✕</button><div class="pv-mstage"></div></div></dialog>');
      d = document.getElementById("pvModal");
      var close = function () { d.querySelector(".pv-mstage").innerHTML = ""; if (d.open) d.close(); };
      d.querySelector(".pv-x").addEventListener("click", close);
      d.addEventListener("click", function (e) { if (e.target === d) close(); });
      d.addEventListener("close", function () { d.querySelector(".pv-mstage").innerHTML = ""; });
    }
    d.querySelector(".pv-mstage").innerHTML = '<iframe class="pv-frame" src="' + esc(embedSrc(item)) + '" title="' + esc(item.title) +
      '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    if (d.showModal) d.showModal(); else d.setAttribute("open", "");
  }

  function play(k) {
    var item = state.items[k];
    R.track("rewire_preview_play", { module: state.mod, lesson: item.id, mode: (item.play || {}).type || "graphy" });
    if (embedSrc(item)) { modal(item); return true; }
    return false;
  }

  window.REWIREPreview = {
    mount: function (el) {
      if (!el || !R) return;
      state.mount = el;
      state.mod = el.getAttribute("data-module");
      var m = R.modules[state.mod];
      state.items = (m.previews || []).slice();
      if (R.instructorVideo) state.items.push(R.instructorVideo);
      el.innerHTML = '<div class="pvc-grid">' + state.items.map(card).join("") + '</div>';
      el.addEventListener("click", function (e) {
        var c = e.target.closest(".pvc[data-k]"); if (!c) return;
        if (play(+c.getAttribute("data-k"))) e.preventDefault();
      });
    },
    has: function (id) {
      return state.items.some(function (it) { return it.id === id && it.id !== "intro"; });
    },
    /* Link for a lesson (used by the hero cover's play button) */
    href: function (id) { var it = state.items.filter(function (x) { return x.id === id; })[0]; return it ? playHref(it) : ""; },
    open: function (id) {
      var k = state.items.findIndex(function (it) { return it.id === id; });
      if (k < 0) return;
      if (play(k)) return;
      var href = playHref(state.items[k]);
      if (href) window.open(href, "_blank", "noopener");
    },
    /* Hero cover: <div data-cover-play> becomes a play button for the first free lesson */
    bindCover: function () {
      var first = state.items[0]; if (!first) return;
      document.querySelectorAll("[data-cover-play]").forEach(function (el) {
        var href = playHref(first), inline = !!embedSrc(first);
        var label = '<span class="cv-tri" aria-hidden="true"></span><span><b>Watch lesson ' + esc(first.id) + ' free</b><small>' +
          esc(first.title) + (first.duration ? " · " + esc(first.duration) : "") + '</small></span>';
        if (!inline && !href) label = '<span class="cv-tri" aria-hidden="true"></span><span><b>Free lessons open at launch</b><small>Join the launch list to be told first</small></span>';
        el.innerHTML = inline || !href ? '<a class="cv-play" href="' + (inline ? "#preview" : "#enrol") + '">' + label + '</a>'
          : '<a class="cv-play" href="' + esc(href) + '" target="_blank" rel="noopener">' + label + '</a>';
        el.firstChild.addEventListener("click", function (e) { if ((inline || href) && play(0)) e.preventDefault(); });
      });
    }
  };

  /* ---------- Cover art: the REWIRE X banner used in heroes, Hub cards and thumbnails ---------- */
  window.REWIREArt = {
    lines: function () {
      return '<svg class="art-lines" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
        '<path class="o" d="M0 60 H400 M0 165 H400"/><path class="n" d="M0 60 H120 L200 112 L280 165 H400 M0 165 H120 L200 112 L280 60 H400"/>' +
        '<circle cx="200" cy="112" r="4"/></svg>';
    },
    cover: function (kicker, label, sub) {
      /* Wires draw in, the junction lights, then light pulses travel along the new wiring.
         Pulses are skipped for visitors who ask their device for reduced motion. */
      var id = "cv" + Math.random().toString(36).slice(2, 8);
      var ds = ["M0 250 H230 L400 400 L570 550 H800", "M0 550 H230 L400 400 L570 250 H800",
                "M0 340 H280 L400 400 L520 460 H800", "M0 460 H280 L400 400 L520 340 H800"];
      var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      var paths = ds.map(function (d, i) {
        return '<path id="' + id + i + '" class="' + (i < 2 ? "n" : "n2") + ' cv-draw" pathLength="1" style="--d:' + (0.15 + i * 0.2) + 's" d="' + d + '"/>';
      }).join("");
      var pulses = calm ? "" : ds.map(function (d, i) {
        return '<circle class="cv-pulse" r="' + (i < 2 ? 4 : 3) + '"><animateMotion dur="' + (i < 2 ? 4.5 : 6) + 's" begin="' + (1.8 + i * 1.1) +
          's" repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href="#' + id + i + '"/></animateMotion></circle>';
      }).join("");
      return '<div class="cover" aria-hidden="true"><span class="cv-glow"></span><span class="cv-horizon"></span>' +
        '<svg class="cv-x" viewBox="0 0 800 800" aria-hidden="true" focusable="false">' +
        '<path class="o" d="M0 250 H800 M0 550 H800"/>' + paths + pulses +
        '<circle class="r" cx="400" cy="400" r="46"/><circle class="c" cx="400" cy="400" r="14"/></svg>' +
        '<span class="cv-text"><span class="cv-brand">REWIRE <i>X</i></span><span class="cv-label">' + esc(label || "") + '</span>' +
        (sub ? '<span class="cv-sub">' + esc(sub) + '</span>' : "") + '</span></div>';
    },
    /* <div data-cover="MODULE 1" data-cover-sub="Rewire 01 · Growth"></div> */
    mount: function () {
      document.querySelectorAll("[data-cover]").forEach(function (el) {
        el.insertAdjacentHTML("afterbegin", window.REWIREArt.cover("REWIRE X", el.getAttribute("data-cover"), el.getAttribute("data-cover-sub")));
      });
    }
  };

  /* ---------- REWIRE X signature visuals ----------
     X-junction: four old (dashed, straight) wires and four new (gold) wires that
     re-route through one junction. Used as the hero backdrop and as a small mark. */
  var XJ = function (cls) {
    var olds = [180, 330, 470, 620].map(function (y) { return '<path class="xw-old" d="M0 ' + y + ' H800"/>'; }).join("");
    var news = ["M0 180 H220 L400 400 L580 620 H800", "M0 620 H220 L400 400 L580 180 H800",
                "M0 330 H260 L400 400 L540 470 H800", "M0 470 H260 L400 400 L540 330 H800"]
      .map(function (d, i) { return '<path class="xw-new" pathLength="1" style="--d:' + (i * 0.18) + 's" d="' + d + '"/>'; }).join("");
    return '<svg class="' + cls + '" viewBox="0 0 800 800" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">' +
      olds + news + '<circle class="xw-ring" cx="400" cy="400" r="34"/><circle class="xw-node" cx="400" cy="400" r="12"/></svg>';
  };
  var MARK = '<svg class="xw-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
    '<path d="M2 10 H12 L28 30 H38 M2 30 H12 L28 10 H38" fill="none" stroke="currentColor" stroke-width="1.6"/>' +
    '<circle cx="20" cy="20" r="3.2" fill="currentColor"/></svg>';

  window.REWIREWires = {
    svg: XJ, mark: MARK,
    /* Injects the junction behind the hero content: <section class="hero" data-wires> */
    hero: function () {
      document.querySelectorAll("[data-wires]").forEach(function (h) {
        if (h.querySelector(".xw-hero")) return;
        h.insertAdjacentHTML("afterbegin", XJ("xw-hero"));
        requestAnimationFrame(function () { h.classList.add("wired"); });
        /* Home hero: sit the junction above the three doors, its bottom fifth over the cards. */
        var doors = h.querySelector(".doors"), svg = h.querySelector(".xw-hero");
        if (doors && svg) {
          var place = function () {
            var top = doors.getBoundingClientRect().top - h.getBoundingClientRect().top;
            svg.style.transform = "none";
            svg.style.top = Math.round(top - svg.getBoundingClientRect().height * 0.8) + "px";
          };
          place();
          if (window.ResizeObserver) new ResizeObserver(place).observe(h);
          else window.addEventListener("resize", place);
        }
      });
      document.querySelectorAll("[data-xmark]").forEach(function (el) { el.innerHTML = MARK; });
    }
  };

  /* ---------- The rewires panel: old wiring → new wiring, row by row ---------- */
  window.REWIRERewires = {
    mount: function (el, mod) {
      if (typeof el === "string") el = document.getElementById(el);
      var m = R.modules[mod]; if (!el || !m || !m.rewires) return;
      var cut = '<svg class="rw-wire" viewBox="0 0 120 60" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
        '<path class="rw-old" d="M0 30 H44"/><path class="rw-cut" d="M50 20 L56 40"/>' +
        '<path class="rw-new" d="M56 30 C 80 30, 80 30, 120 30"/><circle class="rw-dot" cx="56" cy="30" r="3.5"/></svg>';
      el.innerHTML = '<div class="rw" role="table" aria-label="Module ' + esc(String(m.code).replace(/^0/, "")) + ': old wiring and new wiring">' +
        '<div class="rw-head" role="row"><span role="columnheader">Old wiring</span><span class="rw-x" aria-hidden="true">' + MARK + '</span><span role="columnheader">New wiring</span></div>' +
        m.rewires.map(function (r, i) {
          return '<div class="rw-row" role="row" style="--i:' + i + '">' +
            '<p class="rw-from" role="cell"><span class="rw-n">0' + (i + 1) + '</span>' + esc(r.old) + '</p>' + cut +
            '<p class="rw-to" role="cell">' + esc(r.now) + '</p>' +
            (r.why ? '<p class="rw-why">' + esc(r.why) + '</p>' : "") + '</div>';
        }).join("") + '</div>';
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } }); }, { threshold: 0.15 });
        el.querySelectorAll(".rw-row").forEach(function (r) { io.observe(r); });
      } else el.querySelectorAll(".rw-row").forEach(function (r) { r.classList.add("on"); });
    }
  };
})();
