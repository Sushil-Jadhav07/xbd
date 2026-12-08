import "@/styles/xbd/chrome.css";
import "@/styles/xbd/hub/hub-index.css";
import "@/styles/xbd/overrides.css";
import "@/styles/xbd/enhance.css";
import Reveal from "@/components/xbd/Reveal";
import Footer from "@/components/xbd/Footer";
import Header from "@/components/xbd/Header";
import HubScripts from "@/components/xbd/hub/HubScripts";

export const metadata = {
  "title": "REWIRE X Learning Hub | Exponential by Design",
  "description": "REWIRE X turns Exponential by Design into capability: a six-module journey for leaders (REWIRE X) and a programme for leadership teams (REWIRE X for Organisations).",
  "alternates": {
    "canonical": "https://www.xbd.co.in/learning-hub"
  },
  "openGraph": {
    "type": "website",
    "siteName": "XBD · Exponential by Design",
    "title": "REWIRE X Learning Hub | Exponential by Design",
    "description": "REWIRE X turns Exponential by Design into capability: a six-module journey for leaders (REWIRE X) and a programme for leadership teams (REWIRE X for Organisations).",
    "url": "https://www.xbd.co.in/learning-hub/",
    "images": ["https://www.xbd.co.in/og/learning-hub.png"]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@AnujByDesign"
  }
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Course\", \"name\": \"REWIRE X\", \"description\": \"A six-module programme by Anuj Pandey that turns Exponential by Design into capability for leaders, plus REWIRE X for Organisations.\", \"url\": \"https://www.xbd.co.in/learning-hub\", \"provider\": {\"@id\": \"https://www.xbd.co.in/#org\"}, \"instructor\": {\"@id\": \"https://www.xbd.co.in/about-anuj#person\"}, \"inLanguage\": \"en\"}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.xbd.co.in/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"REWIRE X Learning Hub\", \"item\": \"https://www.xbd.co.in/learning-hub\"}]}, {\"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Which programme is right for me?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"If you are learning for yourself, start with REWIRE X and Module 1. If you want a leadership team to change how the organisation works, REWIRE X for Organisations is built for that, and the maturity assessment is the best first step.\"}}, {\"@type\": \"Question\", \"name\": \"Can I watch some of the course before I enrol?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Each module page has a set of free lessons, the same videos enrolled learners see. Open a module and go to \\\"Watch before you decide\\\".\"}}, {\"@type\": \"Question\", \"name\": \"What is the difference between Explore and Engage?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Both include the full module and a certificate. Explore is the self-paced video module. Engage adds exercises, frameworks and a self-diagnostic.\"}}, {\"@type\": \"Question\", \"name\": \"Which currency will I pay in?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Learners in India pay in Indian rupees, inclusive of GST. International learners pay in US dollars. Use the currency switch above the plans to see your price.\"}}, {\"@type\": \"Question\", \"name\": \"Can my team take REWIRE X together?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Team licences give L&D progress visibility, and private cohorts can be run for a single leadership team. Book a discovery call to discuss what fits.\"}}]}, {\"@type\": \"Organization\", \"@id\": \"https://www.xbd.co.in/#org\", \"name\": \"XBD Consulting LLP\", \"alternateName\": \"XBD · Exponential by Design\", \"url\": \"https://www.xbd.co.in/\", \"email\": \"anuj@xbd.co.in\", \"sameAs\": [\"https://x.com/AnujByDesign\", \"https://www.linkedin.com/company/xponentialbydesign/\", \"https://www.youtube.com/@AnujXBD\", \"https://www.instagram.com/exponential_by_design/\", \"https://www.facebook.com/exponentialbydesign/\"], \"founder\": {\"@id\": \"https://www.xbd.co.in/about-anuj#person\"}}, {\"@type\": \"Person\", \"@id\": \"https://www.xbd.co.in/about-anuj#person\", \"name\": \"Anuj Pandey\", \"jobTitle\": \"Founder and Managing Partner\", \"worksFor\": {\"@id\": \"https://www.xbd.co.in/#org\"}, \"url\": \"https://www.xbd.co.in/about-anuj\", \"image\": \"https://cdn.sanity.io/images/6bjtp9fw/production/8c5e463f64dfa221609b7cf4b0fc2b4d2d4b0150-1800x2100.webp?w=900&fm=webp\", \"sameAs\": [\"https://x.com/AnujByDesign\", \"https://www.youtube.com/@AnujXBD\"], \"knowsAbout\": [\"Exponential growth\", \"AI-first organisations\", \"Operating model design\", \"Hyperconvergence\", \"X-Framework\"]}]}" }} />
      <a className="skip" href="#main">Skip to content</a> <Header /><main className="hub"><section className="hero" id="top">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="eyebrow">XBD Learning Hub · From the author of Exponential by Design</p>
              <h1><span className="hero__mark">REWIRE <i>X</i></span><span className="hero__title">Rewire how you see, design and lead the AI-first organisation.</span></h1>
              <p className="hero__sub">Your organisation is wired for an age that has ended. REWIRE X rewires the leader first. Then the business.</p>
              <div className="actions"><a className="btn btn--gold" data-url="course" href="/courses/the-exponential-shift/">Start with Module 1&nbsp;·&nbsp;<span data-price-now="explore">₹5,000</span></a> <a className="btn btn--line" data-href="course" data-hash="content" href="/courses/the-exponential-shift/#content">▶ Watch free lessons</a></div>
              <p className="hero__note"><span data-assure-hub="">Certificate included</span> · <a href="#organisations">For leadership teams →</a></p>
            </div>
            <div className="hero__art">
              <div className="hub-cover" data-cover="LEARNING HUB" data-cover-sub="Six modules · One framework" />
            </div>
          </div>
        </section><section className="proof" aria-label="Endorsements">
          <div className="wrap">
            <p className="proof__label">Built on <em>Exponential by Design</em>, endorsed by</p>
            <ul>
              <li><strong>CP Gurnani</strong>Co-Founder &amp; MD, AIONOS; former CEO, Tech Mahindra</li>
              <li><strong>Najib Khan</strong>Chief Business Officer, Ooredoo Group</li>
              <li><strong>Kapil Kaul</strong>CEO, CAPA India</li>
              <li><strong>Khushru Siganporia</strong>Former VP-IT, IHCL / Taj Hotels</li>
            </ul>
          </div>
        </section>  <section className="band featured" id="featured">
          <div className="wrap">
            <div className="head head--split"><div>
                <p className="eyebrow">Start here · REWIRE X</p>
                <h2 className="h2">Featured modules.</h2>
              </div> <a className="link" href="#rewire-x">See all six modules ↓</a></div>
            <div className="fmods">
              <article className="fmod"><a className="fmod__art" data-href="m1" href="/learning-hub/the-exponential-shift/" aria-label="The Exponential Shift">
                  <div data-cover="MODULE 1" data-cover-sub="Growth" />
                </a> <div className="fmod__body">
                  <p className="fmod__k"><span>Module 1 · Growth</span><span className="fmod__badge">Open now</span></p>
                  <h3>The Exponential Shift</h3>
                  <p className="fmod__d">Why growth in the AI era is a design problem, and where your organisation is still wired for linear growth.</p>
                  <p className="fmod__meta"><span data-m1="lessons">42</span> lessons · <span data-m1="minutes">140</span> min · 16 companies · from <b data-price-now="explore">₹5,000</b></p>
                  <div className="actions"><a className="btn btn--gold" data-url="course" href="/courses/the-exponential-shift/">Start learning →</a><a className="btn btn--line" data-href="course" data-hash="content" href="/courses/the-exponential-shift/#content">▶ Free lessons</a></div>
                </div></article>
              <article className="fmod"><a className="fmod__art" data-href="m2" href="/learning-hub/hyper-convergence/" aria-label="Hyper-convergence">
                  <div data-cover="MODULE 2" data-cover-sub="The market" />
                </a> <div className="fmod__body">
                  <p className="fmod__k"><span>Module 2 · The market</span><span className="fmod__badge is-soon" data-m2-badge="">Coming next</span></p>
                  <h3>Hyper-convergence</h3>
                  <p className="fmod__d">Rewire how you see the consumer, the product and the experience, and the four networks that make growth compound.</p>
                  <p className="fmod__meta">41 lessons · 3 rewires · 5 cases</p>
                  <div className="actions"><a className="btn btn--navy" data-href="m2" href="/learning-hub/hyper-convergence/" data-m2-cta="">Preview the module →</a></div>
                </div></article>
            </div>
          </div>
        </section>  <section className="band band--dark ways">
          <div className="wrap">
            <div className="head">
              <p className="eyebrow">Choose how you rewire</p>
              <h2 className="h2">Rewire yourself. Or rewire the organisation.</h2>
            </div>
            <div className="lanes"><a className="lane lane--primary" data-href="m1" href="/learning-hub/the-exponential-shift/"><span className="lane__tag">For leaders · Rewire how you see</span> <span className="lane__name">REWIRE X</span> <span className="lane__desc">Six modules, one assumption at a time: growth, the market, reach, influence, value, intelligence. Module 1 is open now, from <span data-price-now="explore">₹5,000</span>.</span> <span className="lane__go">See Module 1 →</span></a> <a className="lane" href="/organisations/"><span className="lane__tag">For leadership teams · Rewire the organisation</span> <span className="lane__name">REWIRE X for Organisations</span> <span className="lane__desc">Rewire the organisation itself: from a leadership vision reset to an organisation of AI practitioners.</span> <span className="lane__go">Explore the programme →</span></a></div>
          </div>
        </section><section className="band">
          <div className="wrap">
            <div className="head">
              <p className="eyebrow">Why REWIRE X is different</p>
              <h2 className="h2">Most AI programmes train people to use tools. REWIRE X rewires how organisations think.</h2>
            </div>
            <div className="contrast">
              <div className="contrast__row contrast__row--head"><span>Typical AI training</span><span>REWIRE X</span></div>
              <div className="contrast__row"><span>How to use AI</span><span>How to lead with AI</span></div>
              <div className="contrast__row"><span>Tool adoption</span><span>Organisation and operating-model design</span></div>
              <div className="contrast__row"><span>Pilots that rarely scale</span><span>Growth designed to compound</span></div>
              <div className="contrast__row"><span>Case studies to admire</span><span>Cases read through one coherent framework</span></div>
              <div className="contrast__row"><span>AI added onto the old wiring</span><span>The business rewired around intelligence</span></div>
            </div>
          </div>
        </section><section className="band band--alt" id="rewire-x">
          <div className="wrap">
            <div className="head head--split">
              <div>
                <p className="eyebrow">For individuals · REWIRE X</p>
                <h2 className="h2">Six modules. Three phases. One new way of seeing the business.</h2>
              </div>
              <p className="lede" style={{ maxWidth: "440px" }}>Each module rewires one assumption leaders run their business on. See the shift and its mechanism, build the three exponential outcomes, then scale them through intelligence.</p>
            </div>
            <div className="phases">
              <div className="phase phase--1">
                <div className="phase__head"><span className="phase__num">PHASE 1</span><span className="phase__name">Visualise &amp; Navigate</span></div>
                <div className="phase__mods"><a className="mod" data-mod="m1" href="/learning-hub/the-exponential-shift/"><div className="mod__top"><span className="mod__n">01</span><span className="mod__badge" data-badge="">OPEN NOW</span></div> <span className="mod__kicker">AWARENESS</span> <h3 className="mod__t">The Exponential Shift</h3><p className="mod__d">Rewire how you see growth: why it has become a design question.</p><p className="mod__rw"><s>Growth adds resources</s><b>→ Growth compounds on what the system learns</b></p> <span className="mod__pv" data-pv-count="" /> <span className="mod__cta" data-cta="">See the module →</span></a> <a className="mod" data-mod="m2" href="/learning-hub/hyper-convergence/"><div className="mod__top"><span className="mod__n">02</span><span className="mod__badge" data-badge="">COMING NEXT</span></div> <span className="mod__kicker">REFRAMING</span> <h3 className="mod__t">Hyper­convergence</h3><p className="mod__d">Rewire how you see the market: the consumer, the product and the experience.</p><p className="mod__rw"><s>Three things, managed separately</s><b>→ One system, wired for intelligence</b></p> <span className="mod__pv" data-pv-count="" /> <span className="mod__cta" data-cta="">Preview the module →</span></a></div>
              </div>
              <div className="phase phase--2">
                <div className="phase__head"><span className="phase__num">PHASE 2</span><span className="phase__name">Build</span></div>
                <div className="phase__mods">
                  <div className="mod">
                    <span className="mod__n">03</span>
                    <h3 className="mod__t">X-treme Reach</h3>
                    <p className="mod__rw"><s>Reach bought with spend</s><b>→ Reach at the point a need first appears</b></p>
                  </div>
                  <div className="mod">
                    <span className="mod__n">04</span>
                    <h3 className="mod__t">X-tracting Emotional Influence</h3>
                    <p className="mod__rw"><s>Influence through campaigns</s><b>→ Influence at the moment of influence</b></p>
                  </div>
                  <div className="mod">
                    <span className="mod__n">05</span>
                    <h3 className="mod__t">X-tending Value</h3>
                    <p className="mod__rw"><s>Defend the core</s><b>→ Extend value at each tipping point</b></p>
                  </div>
                </div>
              </div>
              <div className="phase phase--3">
                <div className="phase__head"><span className="phase__num">PHASE 3</span><span className="phase__name">Scale</span></div>
                <div className="phase__mods">
                  <div className="mod">
                    <span className="mod__n">06</span>
                    <span className="mod__kicker">COMPOUND</span>
                    <h3 className="mod__t">X-pand Intelligence</h3>
                    <p className="mod__rw"><s>Intelligence as an add-on</s><b>→ Intelligence as the operating system</b></p>
                  </div>
                </div>
              </div>
            </div>
            <p className="journey__note"><strong>Modules 3–6 launch together as the Capability Programme</strong>, spanning Build and Scale, because the outcomes are designed to be learned as one system.</p>
          </div>
        </section><section className="band band--dark" id="enrol">
          <div className="wrap">
            <div className="start">
              <div className="start__copy">
                <p className="eyebrow">Start here · Module 1 · Open now</p>
                <h2 className="h2">The Exponential Shift</h2>
                <p className="start__q">Every competitor can buy the same AI. So why do some organisations compound while others just grow?</p>
                <div className="start__links"><a className="btn btn--gold" data-href="course" data-hash="content" href="/courses/the-exponential-shift/#content">Watch the free lessons</a> <a className="link" data-href="m1" href="/learning-hub/the-exponential-shift/" style={{ color: "#C9A45C", minHeight: "44px", display: "inline-flex", alignItems: "center" }}>See the full curriculum and cases →</a></div>
              </div>
              <div className="stats">
                <div className="stat"><b data-m1="lessons">42</b><span>video lessons</span></div>
                <div className="stat"><b data-m1="minutes">140</b><span>minutes</span></div>
                <div className="stat"><b>Self</b><span>paced, web &amp; mobile</span></div>
                <div className="stat"><b>Cert.</b><span>on completion</span></div>
              </div>
            </div>
            <div className="plans__bar">
              <p className="lede" style={{ maxWidth: "640px" }}>Every module comes in the same tiers. Choose yours on the module page, after the free lessons.</p>
              <div className="currency" role="group" aria-label="Currency">
                <button type="button" data-cur="INR" aria-pressed="true">₹ INR</button>
                <button type="button" data-cur="USD" aria-pressed="false">$ USD</button>
              </div>
            </div>
            <div className="tiers">
              <div className="tier"><span className="tier__name">Explore</span><span className="tier__verb">See the rewiring: all lessons, case narratives, certificate</span><span className="tier__price" data-price-now="explore">₹3,750</span></div>
              <div className="tier tier--rec"><span className="tier__name">Engage <em>Recommended</em></span><span className="tier__verb">Work it through: dilemmas, canvases, a self-diagnostic</span><span className="tier__price" data-price-now="engage">₹7,125</span></div>
            </div>
            <p className="tiers__note" data-founding=""><span data-founding-label="">Founding Member price</span> · <span data-founding-terms="">rises on 30 November or after the first 100 learners</span></p>
            <div className="actions" style={{ marginTop: "28px" }}><a className="btn btn--gold" data-url="course" href="/courses/the-exponential-shift/">See Module 1 and choose a plan</a></div>
            <ul className="trust">
              <li>Certificate of completion</li>
              <li>Secure checkout in ₹ or $</li>
            </ul>
            <div className="intro" id="intro"><div className="intro__copy">
                <p className="eyebrow">Free · 12 minutes</p>
                <p className="intro__t">Not ready to enrol? Start with the free introduction to the X-Framework.</p>
                <p className="intro__d">A short preview of the thinking behind REWIRE X, before you commit to a module.</p>
              </div> <a className="btn btn--line" data-url="freeIntro" href="#">Register for the free class</a></div>
          </div>
        </section><section className="band" id="framework">
          <div className="wrap">
            <div className="head">
              <p className="eyebrow">The X-Framework</p>
              <h2 className="h2">One framework behind both programmes.</h2>
              <p className="lede">Capabilities that once lived apart now combine. Organisations that combine them deliberately create what no linear competitor can copy.</p>
            </div>
            <div className="xf">
              <div className="xf__step">
                <span className="xf__n">01</span>
                <h3 className="xf__t">Convergence</h3>
                <p className="xf__d">Technology, data, intelligence, networks and human experience come together.</p>
              </div>
              <div className="xf__step">
                <span className="xf__n">02</span>
                <h3 className="xf__t">Divergence</h3>
                <p className="xf__d">What converges is recombined into sharply differentiated products, experiences and models.</p>
              </div>
              <div className="xf__step">
                <span className="xf__n">03</span>
                <h3 className="xf__t">X-Factor</h3>
                <p className="xf__d">Growth that a linear business model cannot easily replicate.</p>
              </div>
            </div>
            <div className="xf__links">
              <p><strong>In REWIRE X,</strong> Modules 3 to 5 build its three outcomes: X-treme Reach, X-tracting Emotional Influence and X-tending Value.</p>
              <p><strong>In REWIRE X for Organisations,</strong> the leadership team applies it to its own business in Layer 1.</p>
            </div>
          </div>
        </section><section className="band band--alt" id="organisations">
          <div className="wrap">
            <div className="head">
              <p className="eyebrow">For leadership teams · REWIRE X for Organisations</p>
              <h2 className="h2">From visioning to execution to mastery.</h2>
              <p className="lede">Most transformation programmes fail at the last mile. REWIRE X builds an AI-first organisation powered by People, Process and Purpose, starting with the leadership team and reaching the practitioners who scale the impact.</p>
            </div>
            <div className="diag"><div className="diag__copy">
                <p className="eyebrow">Start here · Diagnose</p>
                <p className="diag__t">Exponential by Design Maturity Assessment</p>
                <p className="diag__d">Measures your organisation's readiness for exponential transformation across seven dimensions, and shows where it is still designed for linear growth.</p>
              </div> <a className="btn btn--navy" data-url="assessment" href="https://assessment-xbd.replit.app/">Take the assessment</a></div>
            <div className="layers">
              <div className="layer layer--design">
                <div className="layer__id"><span className="layer__phase">Phase · Design</span><span className="layer__n">01</span><span className="layer__name">Vision Enablement</span><span className="layer__who">For the leadership team</span></div>
                <div className="layer__body">
                  <h3 className="layer__h">Reset the vision. Align for an AI-first future.</h3>
                  <p className="layer__p">The leadership team applies the X-Framework to its own organisation and agrees what an AI-first future means for it.</p>
                  <ul className="chips">
                    <li>Visioning Exercise</li>
                    <li className="key">3-Day Vision Workshop</li>
                    <li>AI-first Building Blocks</li>
                    <li>Frame Project Charters</li>
                    <li>Align &amp; Mobilise</li>
                  </ul>
                  <p className="layer__leaves"><b>Leaves behind:</b> a shared AI-first vision and framed project charters. Leadership pre-work: REWIRE X Modules 1 and 2.</p>
                </div>
              </div>
              <div className="layer">
                <div className="layer__id"><span className="layer__phase">Phase · Activate</span><span className="layer__n">02</span><span className="layer__name">Implementation Enablement</span><span className="layer__who">For functions and teams</span></div>
                <div className="layer__body">
                  <h3 className="layer__h">Build AI fluency. Operationalise the vision.</h3>
                  <p className="layer__p">Tools are never taught in isolation. Each capability is built inside work that has already been redesigned around the vision.</p>
                  <ul className="chips">
                    <li>Role-based AI Fluency</li>
                    <li>Tool Fluency in Context</li>
                    <li>Workflow Integration</li>
                    <li>Process Redesign</li>
                    <li>Performance Enablement</li>
                  </ul>
                  <p className="layer__leaves"><b>Leaves behind:</b> AI-fluent teams working in redesigned workflows.</p>
                </div>
              </div>
              <div className="layer">
                <div className="layer__id"><span className="layer__phase">Phase · Activate</span><span className="layer__n">03</span><span className="layer__name">Practitioner Enablement</span><span className="layer__who">Across the organisation</span></div>
                <div className="layer__body">
                  <h3 className="layer__h">Build practitioners. Scale the impact.</h3>
                  <p className="layer__p">Practitioners who carry AI-led growth across the organisation, so momentum outlasts the pilot and the programme.</p>
                  <ul className="chips">
                    <li>Practitioner Mindset</li>
                    <li>Communities of Practice</li>
                    <li>Live Projects &amp; Use Cases</li>
                    <li>Measure Impact &amp; Scale</li>
                    <li>Recognise &amp; Elevate</li>
                  </ul>
                  <p className="layer__leaves"><b>Leaves behind:</b> communities of practice and live projects with measured impact. Practitioner curriculum: REWIRE X team licences, Modules 3 to 6.</p>
                </div>
              </div>
              <p className="layers__foot">REWIRE X turns vision into reality, one layer at a time.</p>
            </div>
            <div className="org-cta"><p>Delivered as a full programme or layer by layer, with private cohorts for a single leadership team. Sector-agnostic, and delivered across financial services, retail, telecom and industrial settings.</p> <a className="btn btn--navy" data-url="bookCall" href="https://xbdconsulting.zohobookings.in/358162000000389048/#/358162000000389048?booknow=true">Book a 30-minute discovery call</a></div>
          </div>
        </section><section className="band band--dark" id="author">
          <div className="wrap author">
            <div className="author__copy">
              <p className="eyebrow">Your guide · The foundation</p>
              <h2 className="h2">Learn from the author. The book explains why. REWIRE X builds how.</h2>
              <p className="author__role">Anuj Pandey · Founder and Managing Partner, XBD Consulting · Author of <em>Exponential by Design</em></p>
              <p className="author__bio">More than 20 years leading enterprise transformation across Tech Mahindra, Bharti Airtel, British Telecom, HCL Technologies and CAPA India. REWIRE X turns the book's ideas into a structured journey of cases, exercises and application, so the mental model becomes a working capability.</p>
              <div className="actions"><a className="btn btn--line" data-url="book" href="https://www.xbd.co.in/book">Get the book</a></div>
            </div>
            <div className="author__media">
              <div className="ph ph--portrait" data-hub-portrait="" role="img" aria-label="Portrait of Anuj Pandey"><img src="https://cdn.sanity.io/images/6bjtp9fw/production/8c5e463f64dfa221609b7cf4b0fc2b4d2d4b0150-1800x2100.webp?w=900&amp;fm=webp" alt="Anuj Pandey" decoding="async" /></div>
              <div className="book-hero-art author-book-art" role="img" aria-label="Cover of Exponential by Design"><img src="/book.png" alt="Exponential by Design, the book" loading="lazy" decoding="async" /></div>
            </div>
          </div>
        </section><section className="band" id="faq">
          <div className="wrap faq">
            <div className="head" style={{ margin: "0" }}>
              <p className="eyebrow">Questions</p>
              <h2 className="h2">Before you choose.</h2>
            </div>
            <div className="faq__list">
              <details>
                <summary>Which programme is right for me?</summary>
                <p>If you are learning for yourself, start with REWIRE X and Module 1. If you want a leadership team to change how the organisation works, REWIRE X for Organisations is built for that, and the maturity assessment is the best first step.</p>
              </details>
              <details>
                <summary>Can I watch some of the course before I enrol?</summary>
                <p>Yes. Each module page has a set of free lessons, the same videos enrolled learners see. Open a module and go to "Watch before you decide".</p>
              </details>
              <details>
                <summary>Do I have to take the modules in order?</summary>
                <p>The journey is designed to build in sequence, from Visualise &amp; Navigate to Build to Scale, so Module 1 is the recommended starting point. [CONFIRM: is Module 1 required before Module 2?]</p>
              </details>
              <details>
                <summary>What is the difference between Explore and Engage?</summary>
                <p>Both include the full module and a certificate. Explore is the self-paced video module. Engage adds exercises, frameworks and a self-diagnostic.</p>
              </details>
              <details>
                <summary>I joined the pre-launch waitlist. What do I get?</summary>
                <p>The Founding Member price, as promised. You will receive an email with your access link before the offer opens publicly. [CONFIRM: lifetime template updates]</p>
              </details>
              <details>
                <summary>Which currency will I pay in?</summary>
                <p>Learners in India pay in Indian rupees, inclusive of GST. International learners pay in US dollars. Use the currency switch above the plans to see your price.</p>
              </details>
              <details>
                <summary>Can my team take REWIRE X together?</summary>
                <p>Yes. Team licences give L&amp;D progress visibility, and private cohorts can be run for a single leadership team. Book a discovery call to discuss what fits.</p>
              </details>
            </div>
          </div>
        </section><section className="band band--alt close">
          <div className="wrap">
            <h2>Seeing the new wiring is one thing. <em>Wiring it into an organisation is another.</em></h2>
            <div className="actions"><a className="btn btn--navy" data-url="course" href="/courses/the-exponential-shift/">Start Module 1</a> <a className="btn btn--line" data-url="bookCall" href="https://xbdconsulting.zohobookings.in/358162000000389048/#/358162000000389048?booknow=true">Talk to us about your organisation</a></div>
          </div>
        </section></main>  <Footer />
      <HubScripts page="hub-index" />
      <Reveal />
    </>
  );
}
