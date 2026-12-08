/* =====================================================================
   REWIRE — single source of truth for the Learning Hub and module pages
   ---------------------------------------------------------------------
   Every page (index.html, the-exponential-shift.html, hyper-convergence.html)
   reads this file. Change a price, a link or a preview lesson HERE and it
   updates everywhere. Nothing else on the pages should hold a price or URL.

   Items in [SQUARE BRACKETS] are placeholders waiting for a real value.
   ===================================================================== */
window.REWIRE = {

  /* ---------- Page addresses ----------
     Relative file names work as delivered. On the live site, swap them for
     your clean routes, e.g. "/learning-hub/", "/learning-hub/the-exponential-shift". */
  urls: {
    hub: "index.html",
    m1:  "the-exponential-shift.html",
    m2:  "hyper-convergence.html",
    bookCall:      "https://www.xbd.co.in/book-a-call",
    assessment:    "https://assessment-xbd.replit.app/",
    book:          "https://www.xbd.co.in/book",
    freeIntro:     "#",            // [Registration link for the free 12-minute introduction]
    studentPricing:"#",            // [Student verification form]
    capabilityWaitlist: "https://www.xbd.co.in/learning-hub" // [Modules 3–6 waitlist form]
  },

  /* ---------- Founding learner offer ----------
     Shown on all three pages while on:true. The SAME price must be set up in
     Graphy (sale price or coupon), otherwise buyers see one price here and another
     at checkout. `ends` is optional: leave null for no end date (no countdown is
     ever shown — the page only stops showing the offer after `ends`).
     The pages never strike through the regular price: a course that has not yet
     sold at ₹5,000 cannot show ₹5,000 as a "was" price. They say what the price
     RISES to instead. Whatever `untilText` promises must be enforced in Graphy. */
  founding: {
    on: true,
    pct: 25,
    label: "Founding learner price",
    untilText: "on 30 November or after the first 100 learners, whichever comes first", // [CONFIRM]
    terms: "Everyone on the pre-launch waitlist receives it automatically.",
    ends: null            // e.g. "2026-11-30T23:59:00+05:30"
  },

  /* ---------- Trust layer ---------- */
  instructor: {
    name: "Anuj Pandey",
    credential: "Author of Exponential by Design · 20+ years leading enterprise transformation",
    photo: ""             // [REQUIRED] square headshot URL, at least 400×400. Empty = initials placeholder.
  },
  guarantee: {            // [CONFIRM] recommended default: 7-day full refund
    short: "7-day full refund",
    long: "Enrol and start watching. If the module isn't right for you, email us within 7 days for a full refund, no questions asked."
  },
  certificateImage: "",   // [Image URL of a sample certificate] shown under the plans when set
  student: {
    text: "Student? Verified student pricing is available on Explore.",
    cta: "Apply with your college email"   // links to urls.studentPricing
  },
  /* Learner reviews. Leave empty until real reviews exist: the pages then say
     plainly that the founding cohort is open. Add each as:
     { quote:"…", name:"…", role:"Head of Strategy, Company", module:"m1" }   */
  testimonials: [],
  /* Optional bundles shown under the plans, e.g.
     { title:"Perspective bundle: Modules 1 and 2", note:"Save 20%", url:"https://…graphy…", modules:["m1","m2"] } */
  bundles: [],

  /* ---------- Email capture ----------
     Diagnostic results and the preview section offer to email the visitor.
     The form POSTs JSON { email, source, module, detail } to `endpoint`.
     README section 4a has a ready Vercel route that forwards to Mailchimp.
     Empty endpoint = the form shows a "not connected yet" note on submit. */
  lead: {
    endpoint: "",
    consent: "We'll email you this once, plus occasional REWIRE updates. Unsubscribe any time."
  },

  /* ---------- Tier prices (list prices, before the founding offer) ----------
     India pays INR incl. GST; everyone else pays USD. */
  tiers: {
    explore: { name: "Explore", verb: "Absorb the argument",            inr: 5000,  usd: 99  },
    engage:  { name: "Engage",  verb: "Work with the ideas",            inr: 9500,  usd: 189,
               extra: [] },  // [DECIDE] e.g. ["Monthly live group Q&A with Anuj Pandey"] — added to Engage on every page
    design:  { name: "Design",  verb: "Apply it to your own organisation", inr: 19500, usd: 389 } // [CONFIRM Design pricing]
  },

  /* ---------- Modules ----------
     status: "open"  → enrol buttons go to Graphy checkout
             "soon"  → enrol buttons go to waitlistUrl, badges say "Coming next"
     graphy.courseUrl : the Graphy course page. Free-preview lessons play there.
     graphy.checkout  : one checkout link per tier. Empty → falls back to courseUrl.
     previews         : the lessons you have switched to FREE PREVIEW inside Graphy.
                        The `id` must match the lesson code in the curriculum (A1, A9 …).

     Preview `play` types
       { type:"graphy" }                    → opens the Graphy course page in a new tab,
                                              where the free preview plays (always works).
       { type:"graphy", url:"https://…" }   → same, but a direct link to that lesson if
                                              Graphy gives you one.
       { type:"embed",  url:"https://…" }   → plays inline in the page. Use only for a
                                              player URL that may be iframed (YouTube
                                              unlisted, Vimeo, Bunny, or a Graphy embed
                                              link if your plan offers one).
       { type:"youtube", id:"VIDEO_ID" }    → plays inline via youtube-nocookie.com.
     duration: "4:12" style string, or null to hide. poster: image URL, or null for the
     typographic poster. */
  modules: {
    m1: {
      code: "01",
      title: "The Exponential Shift",
      status: "open",
      lessons: 46,
      minutes: 140,
      graphy: {
        courseUrl: "https://anujpandey3732.graphy.com/l/8Y4sawf",
        checkout: { explore: "", engage: "" }   // [Graphy checkout link per tier]
      },
      waitlistUrl: "",
      /* 60–90 s face-to-camera trailer shown in the hero. null = the hero keeps the
         growth chart. { type:"youtube", id:"…" } or { type:"embed", url:"…" } */
      trailer: null,
      previews: [
        { id: "A1", section: "Section I · The ground has already moved",
          title: "The exponential shift: pace, scale, efficiency",
          why: "The opening argument. What has actually changed, and why it is no longer gradual.",
          duration: null, poster: null, play: { type: "graphy" } },
        { id: "A8", section: "Section II · Design",
          title: "Demand 1, design: linear versus compounding growth",
          why: "Why two organisations growing at the same rate end up a decade apart.",
          duration: null, poster: null, play: { type: "graphy" } },
        { id: "A9", section: "Section II · Case",
          title: "How Shein beat Zara: the architecture behind ultra-fast fashion",
          why: "A full case, read for its design rather than its success.",
          duration: null, poster: null, play: { type: "graphy" } }
      ]
    },
    m2: {
      code: "02",
      title: "Hyper-convergence",
      status: "soon",              // switch to "open" on Module 2 launch day
      lessons: 41,
      minutes: null,               // [Total video minutes for Module 2]
      graphy: {
        courseUrl: "",             // [Graphy course page for Module 2]
        checkout: { explore: "", engage: "", design: "" }
      },
      waitlistUrl: "https://www.xbd.co.in/learning-hub", // [Module 2 waitlist form]
      trailer: null,
      previews: [
        { id: "A1", section: "Section 1 · The hyper-converged economy",
          title: "The rise of hyper-convergence",
          why: "Why being connected defined the last era, and what replaces it.",
          duration: null, poster: null, play: { type: "graphy" } },
        { id: "A4", section: "Section 2 · The reframe",
          title: "Reframing the consumer",
          why: "The first of the three reframes: from segment to a person living across three spheres.",
          duration: null, poster: null, play: { type: "graphy" } },
        { id: "A35", section: "Section 5 · Case",
          title: "Amazon Go: value-based experiences in a physical store",
          why: "Where physical and digital fuse, read through the three dimensions of experience.",
          duration: null, poster: null, play: { type: "graphy" } }
      ]
    }
  },

  /* Shown in the preview playlist on both module pages, after the lessons. */
  instructorVideo: {
    id: "intro", section: "Meet the instructor",
    title: "Anuj Pandey on why this curriculum matters",
    why: "Four reasons the programme is built the way it is.",
    duration: null, poster: null,
    play: { type: "youtube", id: "TTqdS2dKDOw" }
  }
};

/* ---------- Shared helpers (no edits needed below) ---------- */
(function (R) {
  var KEY = "rewire-cur";
  R.getCurrency = function () {
    try {
      var s = localStorage.getItem(KEY);
      if (s === "INR" || s === "USD") return s;
    } catch (e) {}
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    return (tz === "Asia/Kolkata" || tz === "Asia/Calcutta") ? "INR" : "USD";
  };
  R.setCurrency = function (c) { try { localStorage.setItem(KEY, c); } catch (e) {} };
  R.foundingLive = function () {
    var f = R.founding;
    if (!f || !f.on) return false;
    return !f.ends || Date.now() < new Date(f.ends).getTime();
  };
  /* price("explore","INR") → { list, now, pct } rounded to whole units */
  R.price = function (tier, cur) {
    var t = R.tiers[tier], list = cur === "INR" ? t.inr : t.usd;
    var pct = R.foundingLive() ? R.founding.pct : 0;
    return { list: list, now: Math.round(list * (1 - pct / 100)), pct: pct };
  };
  R.money = function (n, cur) {
    return cur === "INR" ? "₹" + Math.round(n).toLocaleString("en-IN") : "$" + Math.round(n).toLocaleString("en-US");
  };
  /* enrolUrl("m1","engage") → checkout link, course page, or waitlist */
  /* Campaign tags (utm_*) on the visitor's landing URL are carried onto every
     Graphy link, so each sale can be traced to the post or ad that produced it. */
  var UTM = "";
  try {
    var q = new URLSearchParams(location.search), keep = new URLSearchParams();
    q.forEach(function (v, k) { if (/^utm_/.test(k)) keep.set(k, v); });
    if ([].slice.call(keep.keys()).length) { UTM = keep.toString(); sessionStorage.setItem("rewire-utm", UTM); }
    else UTM = sessionStorage.getItem("rewire-utm") || "";
  } catch (e) {}
  R.withUtm = function (url) {
    if (!UTM || !/^https?:/.test(url) || url.indexOf(location.host) > -1) return url;
    return url + (url.indexOf("?") < 0 ? "?" : "&") + UTM;
  };
  R.enrolUrl = function (mod, tier) {
    var m = R.modules[mod];
    if (m.status !== "open") return m.waitlistUrl || R.urls.hub;
    return R.withUtm((m.graphy.checkout && m.graphy.checkout[tier]) || m.graphy.courseUrl || R.urls.hub);
  };
  R.untilLine = function (tier, cur) {
    return "Rises to " + R.money(R.price(tier, cur).list, cur) + " " + R.founding.untilText;
  };
  /* Analytics hook: pushes to GTM/GA4 dataLayer if the site has one. */
  R.track = function (event, data) {
    try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: event }, data || {})); } catch (e) {}
  };
})(window.REWIRE);
