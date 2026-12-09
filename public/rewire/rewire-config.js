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
     your clean routes, e.g. "/rewirex/", "/courses/the-exponential-shift/". */
  urls: {
    hub: "/rewirex/",
    m1:  "/courses/the-exponential-shift/",
    founding: "/rewirex/founding-members/",
    // Course landing page (enrol + checkout): every "start / enrol / watch the lesson" button for Module 1.
    course: "/courses/the-exponential-shift/",
    m2:  "/rewirex/hyper-convergence/",
    bookCall:      "https://xbdconsulting.zohobookings.in/358162000000389048/#/358162000000389048?booknow=true",
    assessment:    "https://assessment-xbd.replit.app/",
    book:          "https://www.xbd.co.in/book",
    freeIntro:     "#",            // [Registration link for the free 12-minute introduction]
    studentPricing:"",             // [Student verification form] empty = no link
    capabilityWaitlist: "https://www.xbd.co.in/rewirex" // [Modules 3–6 waitlist form]
  },

  /* ---------- Founding Members (approved brief, 3 December 2026) ----------
     Window: 5 December 2026, 00:00 IST to 18 December 2026, 11:59:59 pm IST, or 50 members.
     While live, every page shows the founding prices below, the regular price struck
     through, and the countdown to `ends`. At `ends` everything switches to the regular
     prices on its own. If all 50 places go earlier, set on:false that day.
     The SAME prices must be set in Graphy, or buyers see a different price at checkout.
     If the window moves (e.g. 7 to 20 December), change `starts`, `ends` and `untilText`
     here, and the dates on /rewirex/founding-members/ and the Module 2 page. */
  founding: {
    on: true,
    label: "Founding Member price",
    prices: { explore: { inr: 1249, usd: 29 }, engage: { inr: 2499, usd: 59 } },
    rates: { explore: 20, engage: 30 },   // % below regular on future modules
    untilText: "at 11:59 pm IST on 18 December, or when all 50 places are taken",
    untilShort: "until 18 December",
    places: 50,
    placesTaken: null,    // PLACES_TAKEN: set daily from Graphy (e.g. 12 → "12 of 50 places taken"); null hides it
    starts: "2026-12-05T00:00:00+05:30",
    ends: "2026-12-18T23:59:59+05:30",
    page: "/rewirex/founding-members/"
  },

  /* ---------- Trust layer ---------- */
  instructor: {
    name: "Anuj Pandey",
    credential: "Author of Exponential by Design · 20+ years leading enterprise transformation",
    photo: "https://cdn.sanity.io/images/6bjtp9fw/production/8c5e463f64dfa221609b7cf4b0fc2b4d2d4b0150-1800x2100.webp?w=600&h=600&fit=crop&crop=top&fm=webp" // [REQUIRED] square headshot URL, at least 400×400. Empty = initials placeholder.
  },
  guarantee: null,        // refund promise removed from the site; set { short, long } to show one again
  certificateImage: "",   // [Image URL of a sample certificate] shown under the plans when set
  student: { text: "Management student? Verified student price ₹999 on Explore.", cta: "" }, // cta + urls.studentPricing add a link
  /* Learner reviews. Leave empty until real reviews exist: the pages then say
     plainly that Founding Members are open. Add each as:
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
    endpoint: "https://pfhbikkeyphmbmybfbuh.supabase.co/functions/v1/save",
    consent: "We'll email you this once, plus occasional REWIRE updates. Unsubscribe any time."
  },

  /* ---------- Tier prices (list prices, before the founding offer) ----------
     India pays INR incl. GST; everyone else pays USD. */
  tiers: {
    explore: { name: "Explore", verb: "See the rewiring",            inr: 2499,  usd: 59  },
    engage:  { name: "Engage",  verb: "Work it through",            inr: 4999,  usd: 119,
               extra: [] },  // [DECIDE] e.g. ["Monthly live group Q&A with Anuj Pandey"] — added to Engage on every page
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
      rewire: "Growth",
      /* The signature panel: each row = old wiring → new wiring, and why it changed */
      rewires: [
        { old: "Advantage comes from access to technology", now: "Advantage comes from how intelligence is designed in",
          why: "Every competitor can now buy the same AI. Access stopped being an edge the day it became cheap." },
        { old: "AI arrives as pilots and tools", now: "AI is designed into how value is created",
          why: "Tools bolted onto a linear model make it faster. They do not make it compound." },
        { old: "Growth adds resources", now: "Growth compounds on what the system learns",
          why: "Same growth rate, different architecture: one adds to its base, the other builds on everything it has learned." },
        { old: "A five-year plan, reviewed once a year", now: "Continuous sensing and fast reallocation",
          why: "In a winner-takes-most economy, structural advantages form early and quietly." }
      ],
      status: "open",
      lessons: 42,
      minutes: 140,
      graphy: {
        courseUrl: "/courses/the-exponential-shift/",   // course landing page; it links on to Graphy
        checkout: {   // Graphy checkout link per tier: the plan buttons go straight here
          explore: "https://rewirex.xbd.co.in/t/p/checkout/V4/course/6a883395ab9eabe2469d8d14/p1?callback_url=/courses/6a883395ab9eabe2469d8d14",
          engage:  "https://rewirex.xbd.co.in/t/p/checkout/V4/course/6ae5c29a61233bef440885da/p1?callback_url=/courses/6ae5c29a61233bef440885da"
        }
      },
      waitlistUrl: "",
      /* 60–90 s face-to-camera trailer shown in the hero. null = the hero keeps the
         growth chart. { type:"youtube", id:"…" } or { type:"embed", url:"…" } */
      trailer: null,
      previews: [
        { id: "A1", section: "Section I · The ground has already moved",
          title: "THE SIGNAL: Pace. Scale. Efficiency.",
          why: "The opening argument. What has actually changed, and why it is no longer gradual.",
          duration: null, poster: null, play: { type: "graphy" } },
        { id: "A8", section: "Section II · Three Demands",
          title: "DEMAND 1: Design for Compounding Growth from the Architecture Up",
          why: "Why two organisations growing at the same rate end up a decade apart.",
          duration: null, poster: null, play: { type: "graphy" } },
        { id: "A11", section: "Section II · Case",
          title: "SHEIN VS ZARA: The Architecture of Speed",
          why: "A full case, read for its design rather than its success.",
          duration: null, poster: null, play: { type: "graphy" } }
      ]
    },
    m2: {
      code: "02",
      title: "Hyper-convergence",
      rewire: "The market",
      rewires: [
        { old: "The consumer is a segment you target", now: "A person living across connected, emotional and economic spheres",
          why: "A segment in a slide deck cannot hold someone who moves across devices, platforms and moments at once." },
        { old: "The product is finished at the sale", now: "An ever-evolving product that keeps adding value",
          why: "Products now learn and update after purchase, and cross into industries their makers never planned to enter." },
        { old: "The experience is designed channel by channel", now: "Physical and digital fused around the customer's moments",
          why: "The experience built for one channel has already lost relevance for a customer who uses all of them at once." },
        { old: "The organisation is connected", now: "The organisation is wired for intelligence",
          why: "When consumer, product and experience converge, four networks make every interaction compound." }
      ],
      status: "soon",              // switch to "open" on Module 2 launch day
      lessons: 41,
      minutes: null,               // [Total video minutes for Module 2]
      graphy: {
        courseUrl: "",             // [Graphy course page for Module 2]
        checkout: { explore: "", engage: "", design: "" }
      },
      waitlistUrl: "https://www.xbd.co.in/rewirex", // [Module 2 waitlist form]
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
  /* price("explore","INR") → { list, now, pct, founding } in whole units.
     While the Founding Members window is live, `now` is the approved founding price. */
  R.price = function (tier, cur) {
    var t = R.tiers[tier], k = cur === "INR" ? "inr" : "usd", list = t[k];
    var fp = R.foundingLive() && R.founding.prices && R.founding.prices[tier];
    var now = fp ? fp[k] : list;
    return { list: list, now: now, pct: fp ? Math.round((1 - now / list) * 100) : 0, founding: !!fp };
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
    return "Rises to " + R.money(R.price(tier, cur).list, cur) + " " + R.founding.untilText + ".";
  };
  /* Analytics hook: pushes to GTM/GA4 dataLayer if the site has one. */
  R.track = function (event, data) {
    try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: event }, data || {})); } catch (e) {}
  };
})(window.REWIRE);
