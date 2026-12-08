import Link from "next/link";
import SiteScripts from "@/components/xbd/SiteScripts";

export const metadata = {
  "title": "Exponential by Design | The book by Anuj Pandey",
  "description": "Why growth in an AI-first world has become a design problem. Exponential by Design by Anuj Pandey, endorsed by CP Gurnani, Najib Khan and Kapil Kaul.",
  "alternates": {
    "canonical": "https://www.xbd.co.in/book"
  },
  "openGraph": {
    "type": "website",
    "siteName": "XBD · Exponential by Design",
    "title": "Exponential by Design | The book by Anuj Pandey",
    "description": "Why growth in an AI-first world has become a design problem. Exponential by Design by Anuj Pandey, endorsed by CP Gurnani, Najib Khan and Kapil Kaul.",
    "url": "https://www.xbd.co.in/book",
    "images": [
      "https://www.xbd.co.in/og/book.png"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@AnujByDesign"
  }
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Book\", \"name\": \"Exponential by Design\", \"author\": {\"@id\": \"https://www.xbd.co.in/about-anuj#person\"}, \"numberOfPages\": 331, \"bookFormat\": [\"https://schema.org/Hardcover\", \"https://schema.org/EBook\"], \"url\": \"https://www.xbd.co.in/book\", \"image\": \"https://cdn.sanity.io/images/6bjtp9fw/production/86bfae173b3ddfdf8b5fb08b97cd90e1827c64f7-1000x1000.png?w=900\", \"@id\": \"https://www.xbd.co.in/book#book\", \"publisher\": {\"@id\": \"https://www.xbd.co.in/#org\"}, \"about\": [{\"@id\": \"https://www.xbd.co.in/x-framework#x-framework\"}], \"hasPart\": [{\"@type\": \"Chapter\", \"position\": 1, \"name\": \"The Rise of Exponentials\", \"pageStart\": 21, \"description\": \"Why linear thinking fails, and why exponential is the new normal.\", \"isPartOf\": {\"@id\": \"https://www.xbd.co.in/book#book\"}, \"video\": {\"@type\": \"VideoObject\", \"name\": \"Chapter 1: The Rise of Exponentials | Exponential growth explained\", \"description\": \"Why linear thinking fails, and why exponential is the new normal.\", \"embedUrl\": \"https://www.youtube.com/embed/fYczwzJDw4g\", \"contentUrl\": \"https://www.youtube.com/watch?v=fYczwzJDw4g\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/fYczwzJDw4g/hqdefault.jpg\"}}, {\"@type\": \"Chapter\", \"position\": 2, \"name\": \"Converged Horizon\", \"pageStart\": 39, \"description\": \"How technologies, data and networks are converging, and what that horizon means for strategy.\", \"isPartOf\": {\"@id\": \"https://www.xbd.co.in/book#book\"}, \"video\": {\"@type\": \"VideoObject\", \"name\": \"Chapter 2: Converged Horizon\", \"description\": \"How technologies, data and networks are converging, and what that horizon means for strategy.\", \"embedUrl\": \"https://www.youtube.com/embed/u6BCpX6D-z4\", \"contentUrl\": \"https://www.youtube.com/watch?v=u6BCpX6D-z4\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/u6BCpX6D-z4/hqdefault.jpg\"}}, {\"@type\": \"Chapter\", \"position\": 3, \"name\": \"Hyper-converged Eco-system\", \"pageStart\": 57, \"description\": \"The construct of the hyper-converged ecosystem: designing adaptive, intelligent systems.\", \"isPartOf\": {\"@id\": \"https://www.xbd.co.in/book#book\"}, \"video\": {\"@type\": \"VideoObject\", \"name\": \"Chapter 3: Hyperconverged ecosystem explained | Designing adaptive, intelligent systems\", \"description\": \"The construct of the hyper-converged ecosystem: designing adaptive, intelligent systems.\", \"embedUrl\": \"https://www.youtube.com/embed/RgfVHx6D3Os\", \"contentUrl\": \"https://www.youtube.com/watch?v=RgfVHx6D3Os\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/RgfVHx6D3Os/hqdefault.jpg\"}}, {\"@type\": \"Chapter\", \"position\": 4, \"name\": \"The 'X' Factor Unveiled\", \"pageStart\": 81, \"description\": \"Convergence, divergence and the X-Factor: growth that a linear business model cannot replicate.\", \"isPartOf\": {\"@id\": \"https://www.xbd.co.in/book#book\"}}, {\"@type\": \"Chapter\", \"position\": 5, \"name\": \"'X'-treme Reach\", \"pageStart\": 101, \"description\": \"Designing products that reach the customer at the point where a need first appears.\", \"isPartOf\": {\"@id\": \"https://www.xbd.co.in/book#book\"}, \"video\": {\"@type\": \"VideoObject\", \"name\": \"Chapter 5: REACH Interconnect | X-treme Reach in a hyperconverged ecosystem\", \"description\": \"Designing products that reach the customer at the point where a need first appears.\", \"embedUrl\": \"https://www.youtube.com/embed/e786Hv2nM9A\", \"contentUrl\": \"https://www.youtube.com/watch?v=e786Hv2nM9A\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/e786Hv2nM9A/hqdefault.jpg\"}}, {\"@type\": \"Chapter\", \"position\": 6, \"name\": \"'X'-tract Emotional Influence\", \"pageStart\": 141, \"description\": \"The emotional network: designing experiences that influence at the moment of truth.\", \"isPartOf\": {\"@id\": \"https://www.xbd.co.in/book#book\"}, \"video\": {\"@type\": \"VideoObject\", \"name\": \"Chapter 6: Emotional Network | X-tracting emotions in the moment of truth\", \"description\": \"The emotional network: designing experiences that influence at the moment of truth.\", \"embedUrl\": \"https://www.youtube.com/embed/yWinGTRoLgk\", \"contentUrl\": \"https://www.youtube.com/watch?v=yWinGTRoLgk\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/yWinGTRoLgk/hqdefault.jpg\"}}, {\"@type\": \"Chapter\", \"position\": 7, \"name\": \"'X'-tend Value\", \"pageStart\": 199, \"description\": \"The value network: extending value through ecosystem leverage at each tipping point.\", \"isPartOf\": {\"@id\": \"https://www.xbd.co.in/book#book\"}, \"video\": {\"@type\": \"VideoObject\", \"name\": \"Chapter 7: Value Network | X-tending value: ecosystem leverage for exponential growth\", \"description\": \"The value network: extending value through ecosystem leverage at each tipping point.\", \"embedUrl\": \"https://www.youtube.com/embed/EzP3TuRUfFM\", \"contentUrl\": \"https://www.youtube.com/watch?v=EzP3TuRUfFM\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/EzP3TuRUfFM/hqdefault.jpg\"}}, {\"@type\": \"Chapter\", \"position\": 8, \"name\": \"'X'-pand Intelligence\", \"pageStart\": 261, \"description\": \"The intelligence network and the era of cognitive enterprises: how the outcomes scale.\", \"isPartOf\": {\"@id\": \"https://www.xbd.co.in/book#book\"}, \"video\": {\"@type\": \"VideoObject\", \"name\": \"Chapter 8: Intelligence Network | The era of cognitive enterprises\", \"description\": \"The intelligence network and the era of cognitive enterprises: how the outcomes scale.\", \"embedUrl\": \"https://www.youtube.com/embed/TnAK7LPYcbs\", \"contentUrl\": \"https://www.youtube.com/watch?v=TnAK7LPYcbs\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/TnAK7LPYcbs/hqdefault.jpg\"}}, {\"@type\": \"Chapter\", \"position\": 9, \"name\": \"Concluding Thoughts\", \"pageStart\": 321, \"description\": \"The future belongs to those who are exponential by design.\", \"isPartOf\": {\"@id\": \"https://www.xbd.co.in/book#book\"}, \"video\": {\"@type\": \"VideoObject\", \"name\": \"Chapter 9: The future belongs to those who are Exponential by Design\", \"description\": \"The future belongs to those who are exponential by design.\", \"embedUrl\": \"https://www.youtube.com/embed/TTwB3HCItJI\", \"contentUrl\": \"https://www.youtube.com/watch?v=TTwB3HCItJI\", \"thumbnailUrl\": \"https://i.ytimg.com/vi/TTwB3HCItJI/hqdefault.jpg\"}}]}, {\"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Who is the book for?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Leaders who own growth or transformation, the teams who carry it out, and management students who will lead organisations shaped by AI.\"}}, {\"@type\": \"Question\", \"name\": \"Is it a book about AI?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It is a book about growth. AI is the force that makes the argument urgent, but the subject is how organisations are designed to compound: their products, experiences, value and networks.\"}}, {\"@type\": \"Question\", \"name\": \"Do I need a technical background?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The book is written for business leaders. Where technology matters, it is explained through what it changes in the business.\"}}, {\"@type\": \"Question\", \"name\": \"How does the book relate to REWIRE X?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The book creates the mental model. REWIRE X turns it into capability through six modules of cases, exercises and application. Many readers start Module 1 after finishing the book.\"}}]}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.xbd.co.in/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"Exponential by Design\", \"item\": \"https://www.xbd.co.in/book\"}]}, {\"@type\": \"Organization\", \"@id\": \"https://www.xbd.co.in/#org\", \"name\": \"XBD Consulting LLP\", \"alternateName\": \"XBD · Exponential by Design\", \"url\": \"https://www.xbd.co.in/\", \"email\": \"anuj@xbd.co.in\", \"sameAs\": [\"https://x.com/AnujByDesign\", \"https://www.linkedin.com/company/xponentialbydesign/\", \"https://www.youtube.com/@AnujXBD\", \"https://www.instagram.com/exponential_by_design/\", \"https://www.facebook.com/exponentialbydesign/\"], \"founder\": {\"@id\": \"https://www.xbd.co.in/about-anuj#person\"}}, {\"@type\": \"Person\", \"@id\": \"https://www.xbd.co.in/about-anuj#person\", \"name\": \"Anuj Pandey\", \"jobTitle\": \"Founder and Managing Partner\", \"worksFor\": {\"@id\": \"https://www.xbd.co.in/#org\"}, \"url\": \"https://www.xbd.co.in/about-anuj\", \"image\": \"https://cdn.sanity.io/images/6bjtp9fw/production/8c5e463f64dfa221609b7cf4b0fc2b4d2d4b0150-1800x2100.webp?w=900&fm=webp\", \"sameAs\": [\"https://x.com/AnujByDesign\", \"https://www.youtube.com/@AnujXBD\"], \"knowsAbout\": [\"Exponential growth\", \"AI-first organisations\", \"Operating model design\", \"Hyperconvergence\", \"X-Framework\"]}]}" }} />
      <main id="main">
      <section className="x-hero x-hero--page" data-wires="">
        <div className="wrap x-hero__grid">
          <div className="x-hero__stack">
            <p className="eyebrow">The book · by Anuj Pandey</p>
            <h1 className="h1">Exponential by Design</h1>
            <p className="x-hero__sub">Why growth in an AI-first world has become a design problem, and how the organisations that compound are built differently.</p>
            <p className="note">Hardcover &amp; eBook · 331 pages · For leaders, transformation teams and management students</p>
            <div className="actions"><a className="btn btn--gold" href="https://www.amazon.com/dp/8199321768" rel="noopener" data-track="book-order">Order the book</a> <a className="btn btn--line" href="#chapter" data-track="book-chapter">Read a free chapter</a></div>
          </div>
          <div className="book-hero-art">
            <img src="/book.png" alt="Cover of Exponential by Design by Anuj Pandey" loading="eager" decoding="async" />
          </div>
        </div>
      </section>
      <section className="band band--tight" aria-labelledby="endorsed">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow" id="endorsed">Endorsed by</p>
            <h2 className="h2">Read by the leaders who run transformation.</h2>
          </div>
          <ul className="endorsers">
            <li><strong>CP Gurnani</strong>Co-Founder &amp; MD, AIONOS; former CEO, Tech Mahindra</li>
            <li><strong>Najib Khan</strong>Chief Business Officer, Ooredoo Group</li>
            <li><strong>Kapil Kaul</strong>CEO, CAPA India</li>
            <li><strong>Amin Mohammed</strong>CEO, KOUT Food Group</li>
            <li><strong>Anant Arora</strong>Board Member, SIF; CEO, Vasudha Foods</li>
            <li><strong>Manoj Jain</strong>Chairman, Ideation 3X; Managing Partner, Flat Globe Capital</li>
            <li><strong>Khushru Siganporia</strong>Strategic and Board Advisor; former VP-IT, IHCL (Taj Hotels)</li>
            <li><strong>Richard Symes</strong>Former Head of ERP, British Council</li>
          </ul>
        </div>
      </section>
      <section className="band band--alt" id="argument">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">The argument</p>
            <h2 className="h2">Exponential growth is no longer a breakthrough. It is a choice made in the design.</h2>
          </div>
          <div className="thesis" style={{ marginTop: "0", borderTop: "0", paddingTop: "0" }}>
            <p className="thesis__q">The organisations that compound did not adopt technology faster. They <em>designed</em> for growth.</p>
            <div className="prose">
              <p>Most organisations still treat AI as a technology programme: buy the tools, run the pilots, count the savings. Exponential by Design argues that this is the wrong unit of change.</p>
              <p>The companies that compound, from Google and Amazon to NVIDIA and OpenAI, built growth into how they reach customers, how they shape decisions and how value extends over time. The book sets out the X-Framework behind that design and works it through cases such as Tesla's over-the-air product evolution.</p>
            </div>
          </div>
          <div className="head mt-l">
            <p className="eyebrow">Five design disciplines</p>
            <h3 className="h2" style={{ fontSize: "clamp(28px,3vw,40px)" }}>How future-built enterprises design exponential advantage.</h3>
          </div>
          <div className="tabs-x" role="tablist" aria-label="Design disciplines" data-tabs="">
            <button type="button" role="tab" id="tab-d-products" aria-controls="d-products" aria-selected="true">Design Intelligent Products<small>X-treme Reach</small></button>
            <button type="button" role="tab" id="tab-d-experiences" aria-controls="d-experiences" aria-selected="false">Design Intelligent Experiences<small>X-tracting Emotional Influence</small></button>
            <button type="button" role="tab" id="tab-d-value" aria-controls="d-value" aria-selected="false">Design Intelligent Value<small>X-tending Value</small></button>
            <button type="button" role="tab" id="tab-d-scale" aria-controls="d-scale" aria-selected="false">Design Scale<small>The hyper-converged ecosystem</small></button>
            <button type="button" role="tab" id="tab-d-exponentiality" aria-controls="d-exponentiality" aria-selected="false">Design Exponentiality<small>X-pand Intelligence</small></button>
          </div>
          <div className="disc" id="d-products" role="tabpanel" aria-labelledby="tab-d-products" tabIndex="0">
            <div className="disc__copy">
              <h3>Design Intelligent Products</h3>
              <p>Future-built enterprises don’t build features. They design intelligent products that sense, learn and evolve, before customers even ask.</p>
              <ul>
                <li>Point-of-origin needs</li>
                <li>Self-learning systems</li>
              </ul>
              <p className="disc__k">Examples</p>
              <p className="disc__ex">Tesla OTA evolution · Samsung Ballie</p>
              <div className="disc__map">
                <div><span>Builds</span><b>X-treme Reach</b></div>
                <div><span>In the book</span><b><a href="#ch-5" data-open-chapter="5">Chapter 5</a></b></div>
                <div><span>In REWIRE X</span><b>Module 3</b></div>
              </div>
            </div>
            <figure className="disc__fig">
              <img src="/images/reach-point-of-need.jpg" alt="Diagram: X-treme Reach at the point of need origination, with the IVR Product Design Framework and the Hyperconverged Product Framework" loading="lazy" decoding="async" />
              <figcaption>
                <p><b>X-treme Reach at the point of need origination.</b> Reach is designed around three moments in the customer’s life: moments of impulse, moments of value and moments of “wow”. The REACH Interconnect links the product to the customer at each of them.</p>
                <p><b>The IVR Product Design Framework.</b> An intelligent product is designed in three layers: a Core Identifier at the centre, Value Creators around it, and Revenue Generators at the outer layer.</p>
                <p><b>The Hyperconverged Product Framework.</b> The product joins the wider ecosystem of devices, services and data around the customer.</p>
                <span className="tm">© 2025 Exponential by Design™</span>
              </figcaption>
            </figure>
          </div>
          <div className="disc" id="d-experiences" role="tabpanel" aria-labelledby="tab-d-experiences" tabIndex="0" hidden>
            <div className="disc__copy">
              <h3>Design Intelligent Experiences</h3>
              <p>Future-built enterprises design experiences that recognise the moment of truth and respond to it, so trust and influence build at near-zero marginal cost.</p>
              <ul>
                <li>Moments of truth</li>
                <li>The emotional network</li>
              </ul>
              <p className="disc__k">Examples</p>
              <p className="disc__ex">Amul · Oreo</p>
              <div className="disc__map">
                <div><span>Builds</span><b>X-tracting Emotional Influence</b></div>
                <div><span>In the book</span><b><a href="#ch-6" data-open-chapter="6">Chapter 6</a></b></div>
                <div><span>In REWIRE X</span><b>Module 4</b></div>
              </div>
            </div>
            <figure className="disc__fig">
              <img src="/images/design-intelligent-experiences.webp" alt="Diagram: X-tracting emotions in the moment of truth, with the Science of Association, the Interconnect Framework and Network Propensity" loading="lazy" decoding="async" />
              <figcaption>
                <p><b>The emotional network.</b> Trust, identity, belonging and influence, designed to act in the customer’s emotional moments at scale.</p>
                <span className="tm">© 2025 Exponential by Design™</span>
              </figcaption>
            </figure>
          </div>
          <div className="disc" id="d-value" role="tabpanel" aria-labelledby="tab-d-value" tabIndex="0" hidden>
            <div className="disc__copy">
              <h3>Design Intelligent Value</h3>
              <p>Future-built enterprises keep extending the value they create, evolving the core at each tipping point instead of defending a single business.</p>
              <ul>
                <li>The evolving core</li>
                <li>Ecosystem leverage</li>
              </ul>
              <p className="disc__k">Examples</p>
              <p className="disc__ex">Amazon · AirAsia</p>
              <div className="disc__map">
                <div><span>Builds</span><b>X-tending Value</b></div>
                <div><span>In the book</span><b><a href="#ch-7" data-open-chapter="7">Chapter 7</a></b></div>
                <div><span>In REWIRE X</span><b>Module 5</b></div>
              </div>
            </div>
            <figure className="disc__fig">
              <img src="/images/design-intelligent-value.webp" alt="Diagram: X-tending value at the tipping point, with the Value Lifecycle, Value Exchange Network, Value Extension Dynamics and Value Lineage Network" loading="lazy" decoding="async" />
              <figcaption>
                <p><b>The value network.</b> The creation, exchange and amplification of value across partners and ecosystems, extended at each tipping point.</p>
                <span className="tm">© 2025 Exponential by Design™</span>
              </figcaption>
            </figure>
          </div>
          <div className="disc" id="d-scale" role="tabpanel" aria-labelledby="tab-d-scale" tabIndex="0" hidden>
            <div className="disc__copy">
              <h3>Design Scale</h3>
              <p>Future-built enterprises scale through connected networks, so reach and value grow faster than headcount and cost.</p>
              <ul>
                <li>Networks within networks</li>
                <li>Autonomous platforms</li>
              </ul>
              <p className="disc__k">Examples</p>
              <p className="disc__ex">Samsung · Microsoft</p>
              <div className="disc__map">
                <div><span>Builds</span><b>The hyper-converged ecosystem</b></div>
                <div><span>In the book</span><b><a href="#ch-3" data-open-chapter="3">Chapter 3</a></b></div>
                <div><span>In REWIRE X</span><b>Module 2</b></div>
              </div>
            </div>
            <figure className="disc__fig">
              <img src="/images/design-scale.webp" alt="Diagram: Design scale through multiplier effects, with connection, value, engagement and co-creation loops" loading="lazy" decoding="async" />
              <figcaption>
                <p><b>Networks within networks.</b> Customers, products, partners, data and intelligence connected so that each network strengthens the others.</p>
                <span className="tm">© 2025 Exponential by Design™</span>
              </figcaption>
            </figure>
          </div>
          <div className="disc" id="d-exponentiality" role="tabpanel" aria-labelledby="tab-d-exponentiality" tabIndex="0" hidden>
            <div className="disc__copy">
              <h3>Design Exponentiality</h3>
              <p>Future-built enterprises make intelligence the operating system of the business, so everything the organisation learns compounds across reach, influence and value.</p>
              <ul>
                <li>The intelligence network</li>
                <li>The cognitive enterprise</li>
              </ul>
              <p className="disc__k">Examples</p>
              <p className="disc__ex">NVIDIA · John Deere</p>
              <div className="disc__map">
                <div><span>Builds</span><b>X-pand Intelligence</b></div>
                <div><span>In the book</span><b><a href="#ch-8" data-open-chapter="8">Chapter 8</a></b></div>
                <div><span>In REWIRE X</span><b>Module 6</b></div>
              </div>
            </div>
            <figure className="disc__fig">
              <img src="/images/design-exponentiality.webp" alt="Diagram: Build exponentiality through X-Factor, the Dumroo Effect of convergent and divergent forces" loading="lazy" decoding="async" />
              <figcaption>
                <p><b>The intelligence network.</b> Data, learning, prediction and inference running through every other network, which is how the three outcomes scale.</p>
                <span className="tm">© 2025 Exponential by Design™</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="band band--dark" id="contents">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Inside the book</p>
            <h2 className="h2">Your map to exponential transformation.</h2>
            <p className="lede">Three parts, nine chapters. Every chapter sets out a framework that helps leaders turn complexity into compounding advantage, and almost every one has a short video from the author.</p>
          </div>
          <div className="contents">
            <div className="toc-b">
              <p className="toc-b__intro"><span>Introduction: Why Everything You Know About Growth Is About to Change</span><span>p. 15</span></p>
              <div className="toc-b__parts" role="tablist" aria-label="Chapters" aria-orientation="vertical" data-tabs="" data-scroll="">
                <div className="part">
                  <div className="part__h"><b>Part I. Visualising the Future &amp; Navigating Disruption</b><span>REWIRE X Phase 1 · Modules 1–2</span></div>
                  <button type="button" role="tab" id="tab-ch-1" aria-controls="ch-1" aria-selected="true"><span className="n">01</span><span>The Rise of Exponentials<span className="vi">▶ VIDEO</span></span><span className="pg">p. 21</span></button>
                  <button type="button" role="tab" id="tab-ch-2" aria-controls="ch-2" aria-selected="false"><span className="n">02</span><span>Converged Horizon<span className="vi">▶ VIDEO</span></span><span className="pg">p. 39</span></button>
                </div>
                <div className="part">
                  <div className="part__h"><b>Part II. Building the Foundation</b><span>REWIRE X Phase 2 · Modules 2–5</span></div>
                  <button type="button" role="tab" id="tab-ch-3" aria-controls="ch-3" aria-selected="false"><span className="n">03</span><span>Hyper-converged Eco-system<span className="vi">▶ VIDEO</span></span><span className="pg">p. 57</span></button>
                  <button type="button" role="tab" id="tab-ch-4" aria-controls="ch-4" aria-selected="false"><span className="n">04</span><span>The ‘X’ Factor Unveiled</span><span className="pg">p. 81</span></button>
                  <button type="button" role="tab" id="tab-ch-5" aria-controls="ch-5" aria-selected="false"><span className="n">05</span><span>‘X’-treme Reach<span className="vi">▶ VIDEO</span></span><span className="pg">p. 101</span></button>
                  <button type="button" role="tab" id="tab-ch-6" aria-controls="ch-6" aria-selected="false"><span className="n">06</span><span>‘X’-tract Emotional Influence<span className="vi">▶ VIDEO</span></span><span className="pg">p. 141</span></button>
                  <button type="button" role="tab" id="tab-ch-7" aria-controls="ch-7" aria-selected="false"><span className="n">07</span><span>‘X’-tend Value<span className="vi">▶ VIDEO</span></span><span className="pg">p. 199</span></button>
                </div>
                <div className="part">
                  <div className="part__h"><b>Part III. Scaling</b><span>REWIRE X Phase 3 · Module 6</span></div>
                  <button type="button" role="tab" id="tab-ch-8" aria-controls="ch-8" aria-selected="false"><span className="n">08</span><span>‘X’-pand Intelligence<span className="vi">▶ VIDEO</span></span><span className="pg">p. 261</span></button>
                  <button type="button" role="tab" id="tab-ch-9" aria-controls="ch-9" aria-selected="false"><span className="n">09</span><span>Concluding Thoughts<span className="vi">▶ VIDEO</span></span><span className="pg">p. 321</span></button>
                </div>
              </div>
              <div className="toc-b__foot"><a className="btn btn--gold" href="#chapter" data-track="book-contents-chapter">Get a free chapter</a><a className="btn btn--line" href="https://www.amazon.com/dp/8199321768" rel="noopener" data-track="book-contents-order" style={{ color: "var(--paper)" }}>Order the book</a></div>
            </div>
            <div className="toc-b__panels">
              <div className="chap" id="ch-1" role="tabpanel" aria-labelledby="tab-ch-1" tabIndex="0"><p className="chap__k">Part I · Visualising the Future &amp; Navigating Disruption</p><h3>Chapter 1 · The Rise of Exponentials</h3> <a className="vid" href="https://www.youtube.com/watch?v=fYczwzJDw4g" rel="noopener" data-yt="fYczwzJDw4g" data-yt-inline="" data-title="Chapter 1 · The Rise of Exponentials" aria-label="Play video: Chapter 1 · The Rise of Exponentials">
                  <img src="https://i.ytimg.com/vi/fYczwzJDw4g/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
                  <span className="vid__play" aria-hidden="true" />
                  <span className="vid__cap"><b>Chapter 1 · The Rise of Exponentials</b><span>Anuj Pandey · Chapter video</span></span>
                </a> <p className="chap__line">Why linear thinking fails, and why exponential is the new normal.</p><div className="chap__hl">
                  <p>Key highlights</p>
                  <ul>
                    <li>Why traditional linear thinking no longer works, and why exponential is the new normal.</li>
                    <li>The impact of exponential technologies on industries and the wider business ecosystem.</li>
                  </ul>
                </div><p className="chap__cases"><b>Case studies</b><span>NVIDIA</span> · <span>OpenAI</span> · <span>Google</span></p><div className="chap__go"><span>Learn it in REWIRE X</span><Link href="/learning-hub/the-exponential-shift/" data-track="book-chapter-module">Module 1 · The Exponential Shift →</Link></div></div>
              <div className="chap" id="ch-2" role="tabpanel" aria-labelledby="tab-ch-2" tabIndex="0" hidden><p className="chap__k">Part I · Visualising the Future &amp; Navigating Disruption</p><h3>Chapter 2 · Converged Horizon</h3> <a className="vid" href="https://www.youtube.com/watch?v=u6BCpX6D-z4" rel="noopener" data-yt="u6BCpX6D-z4" data-yt-inline="" data-title="Chapter 2 · Converged Horizon" aria-label="Play video: Chapter 2 · Converged Horizon">
                  <img src="https://i.ytimg.com/vi/u6BCpX6D-z4/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
                  <span className="vid__play" aria-hidden="true" />
                  <span className="vid__cap"><b>Chapter 2 · Converged Horizon</b><span>Anuj Pandey · Chapter video</span></span>
                </a> <p className="chap__line">How technologies, data and networks are converging, and what that horizon means for strategy.</p><div className="chap__go"><span>Learn it in REWIRE X</span><Link href="/learning-hub/the-exponential-shift/" data-track="book-chapter-module">Module 1 · The Exponential Shift →</Link></div></div>
              <div className="chap" id="ch-3" role="tabpanel" aria-labelledby="tab-ch-3" tabIndex="0" hidden><p className="chap__k">Part II · Building the Foundation</p><h3>Chapter 3 · Hyper-converged Eco-system</h3> <a className="vid" href="https://www.youtube.com/watch?v=RgfVHx6D3Os" rel="noopener" data-yt="RgfVHx6D3Os" data-yt-inline="" data-title="Chapter 3 · Hyper-converged Eco-system" aria-label="Play video: Chapter 3 · Hyper-converged Eco-system">
                  <img src="https://i.ytimg.com/vi/RgfVHx6D3Os/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
                  <span className="vid__play" aria-hidden="true" />
                  <span className="vid__cap"><b>Chapter 3 · Hyper-converged Eco-system</b><span>Anuj Pandey · Chapter video</span></span>
                </a> <p className="chap__line">The construct of the hyper-converged ecosystem: designing adaptive, intelligent systems.</p><div className="chap__go"><span>Learn it in REWIRE X</span><Link href="/learning-hub/hyper-convergence/" data-track="book-chapter-module">Module 2 · Hyper-Convergence →</Link></div></div>
              <div className="chap" id="ch-4" role="tabpanel" aria-labelledby="tab-ch-4" tabIndex="0" hidden>
                <p className="chap__k">Part II · Building the Foundation</p>
                <h3>Chapter 4 · The ‘X’ Factor Unveiled</h3>
                <div className="chap__novid">Chapter video to come</div>
                <p className="chap__line">Convergence, divergence and the X-Factor: growth that a linear business model cannot replicate.</p>
                <div className="chap__go"><span>Learn it in REWIRE X</span><Link href="/learning-hub/hyper-convergence/" data-track="book-chapter-module">Module 2 · Hyper-Convergence →</Link></div>
              </div>
              <div className="chap" id="ch-5" role="tabpanel" aria-labelledby="tab-ch-5" tabIndex="0" hidden><p className="chap__k">Part II · Building the Foundation</p><h3>Chapter 5 · ‘X’-treme Reach</h3> <a className="vid" href="https://www.youtube.com/watch?v=e786Hv2nM9A" rel="noopener" data-yt="e786Hv2nM9A" data-yt-inline="" data-title="Chapter 5 · X-treme Reach" aria-label="Play video: Chapter 5 · X-treme Reach">
                  <img src="https://i.ytimg.com/vi/e786Hv2nM9A/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
                  <span className="vid__play" aria-hidden="true" />
                  <span className="vid__cap"><b>Chapter 5 · X-treme Reach</b><span>Anuj Pandey · Chapter video</span></span>
                </a> <p className="chap__line">Designing products that reach the customer at the point where a need first appears.</p><div className="chap__go"><span>Learn it in REWIRE X</span><Link href="/learning-hub/" data-track="book-chapter-module">Module 3 · X-treme Reach →</Link></div></div>
              <div className="chap" id="ch-6" role="tabpanel" aria-labelledby="tab-ch-6" tabIndex="0" hidden><p className="chap__k">Part II · Building the Foundation</p><h3>Chapter 6 · ‘X’-tract Emotional Influence</h3> <a className="vid" href="https://www.youtube.com/watch?v=yWinGTRoLgk" rel="noopener" data-yt="yWinGTRoLgk" data-yt-inline="" data-title="Chapter 6 · X-tract Emotional Influence" aria-label="Play video: Chapter 6 · X-tract Emotional Influence">
                  <img src="https://i.ytimg.com/vi/yWinGTRoLgk/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
                  <span className="vid__play" aria-hidden="true" />
                  <span className="vid__cap"><b>Chapter 6 · X-tract Emotional Influence</b><span>Anuj Pandey · Chapter video</span></span>
                </a> <p className="chap__line">The emotional network: designing experiences that influence at the moment of truth.</p><div className="chap__go"><span>Learn it in REWIRE X</span><Link href="/learning-hub/" data-track="book-chapter-module">Module 4 · X-tracting Emotional Influence →</Link></div></div>
              <div className="chap" id="ch-7" role="tabpanel" aria-labelledby="tab-ch-7" tabIndex="0" hidden><p className="chap__k">Part II · Building the Foundation</p><h3>Chapter 7 · ‘X’-tend Value</h3> <a className="vid" href="https://www.youtube.com/watch?v=EzP3TuRUfFM" rel="noopener" data-yt="EzP3TuRUfFM" data-yt-inline="" data-title="Chapter 7 · X-tend Value" aria-label="Play video: Chapter 7 · X-tend Value">
                  <img src="https://i.ytimg.com/vi/EzP3TuRUfFM/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
                  <span className="vid__play" aria-hidden="true" />
                  <span className="vid__cap"><b>Chapter 7 · X-tend Value</b><span>Anuj Pandey · Chapter video</span></span>
                </a> <p className="chap__line">The value network: extending value through ecosystem leverage at each tipping point.</p><div className="chap__go"><span>Learn it in REWIRE X</span><Link href="/learning-hub/" data-track="book-chapter-module">Module 5 · X-tending Value →</Link></div></div>
              <div className="chap" id="ch-8" role="tabpanel" aria-labelledby="tab-ch-8" tabIndex="0" hidden><p className="chap__k">Part III · Scaling</p><h3>Chapter 8 · ‘X’-pand Intelligence</h3> <a className="vid" href="https://www.youtube.com/watch?v=TnAK7LPYcbs" rel="noopener" data-yt="TnAK7LPYcbs" data-yt-inline="" data-title="Chapter 8 · X-pand Intelligence" aria-label="Play video: Chapter 8 · X-pand Intelligence">
                  <img src="https://i.ytimg.com/vi/TnAK7LPYcbs/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
                  <span className="vid__play" aria-hidden="true" />
                  <span className="vid__cap"><b>Chapter 8 · X-pand Intelligence</b><span>Anuj Pandey · Chapter video</span></span>
                </a> <p className="chap__line">The intelligence network and the era of cognitive enterprises: how the outcomes scale.</p><div className="chap__go"><span>Learn it in REWIRE X</span><Link href="/learning-hub/" data-track="book-chapter-module">Module 6 · X-pand Intelligence →</Link></div></div>
              <div className="chap" id="ch-9" role="tabpanel" aria-labelledby="tab-ch-9" tabIndex="0" hidden><p className="chap__k">Part III · Scaling</p><h3>Chapter 9 · Concluding Thoughts</h3> <a className="vid" href="https://www.youtube.com/watch?v=TTwB3HCItJI" rel="noopener" data-yt="TTwB3HCItJI" data-yt-inline="" data-title="Chapter 9 · Concluding Thoughts" aria-label="Play video: Chapter 9 · Concluding Thoughts">
                  <img src="https://i.ytimg.com/vi/TTwB3HCItJI/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
                  <span className="vid__play" aria-hidden="true" />
                  <span className="vid__cap"><b>Chapter 9 · Concluding Thoughts</b><span>Anuj Pandey · Chapter video</span></span>
                </a> <p className="chap__line">The future belongs to those who are exponential by design.</p></div>
            </div>
          </div>
          <div className="phase-map" aria-label="How the book maps to REWIRE X">
            <div>
              <span>Part I → Phase 1</span>
              <b>Visualise &amp; Navigate</b>
              <p>REWIRE X Phase 1 · Modules 1–2</p>
            </div>
            <div>
              <span>Part II → Phase 2</span>
              <b>Build</b>
              <p>REWIRE X Phase 2 · Modules 2–5</p>
            </div>
            <div>
              <span>Part III → Phase 3</span>
              <b>Scale</b>
              <p>REWIRE X Phase 3 · Module 6</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band" id="evidence">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Why it matters</p>
            <h2 className="h2">The gap between AI leaders and everyone else is already measurable.</h2>
          </div>
          <div className="evidence">
            <div className="fact">
              <p className="fact__n">1.7<small>×</small></p>
              <p className="fact__t">Revenue growth of AI leaders compared with laggards.</p>
            </div>
            <div className="fact">
              <p className="fact__n">1.6<small>×</small></p>
              <p className="fact__t">EBIT margin of the same leaders.</p>
            </div>
            <div className="fact">
              <p className="fact__n">3.6<small>×</small></p>
              <p className="fact__t">Three-year total shareholder return.</p>
            </div>
          </div>
          <p className="src mt-s">Source: <a href="https://www.bcg.com/press/30september2025-ai-leaders-outpace-laggards-revenue-growth-cost-savings" rel="noopener">BCG, The Widening AI Value Gap: Build for the Future 2025</a>, 30 September 2025. Survey of 1,250 senior executives; "AI leaders" are the 5% of companies BCG classes as future-built.</p>
        </div>
      </section>
      <section className="band band--dark" id="after">
        <div className="wrap spot"><div className="spot__copy">
            <p className="eyebrow">After the book</p>
            <h2 className="h2">The book explains why. REWIRE X builds how.</h2>
            <p className="lede">REWIRE X turns the book's ideas into a structured journey of cases, exercises and application. Start with Module 1, The Exponential Shift, and watch the first lessons free.</p>
            <p className="price-line" style={{ color: "var(--mute-dark)" }}>Module 1 from <b data-price-now="explore" style={{ color: "var(--paper)" }}>₹5,000</b><span data-founding-note="" hidden style={{ color: "var(--gold)" }} /></p>
            <div className="actions"><Link className="btn btn--gold" href="/learning-hub/the-exponential-shift/" data-track="book-bridge-m1">Start REWIRE X Module 1</Link> <Link className="link" href="/learning-hub/">See the Learning Hub →</Link></div>
          </div> <Link className="x-cover" href="/courses/the-exponential-shift/#content" data-cover="MODULE 1" data-cover-sub="The Exponential Shift" aria-label="Free lessons from Module 1" data-track="book-bridge-cover" /></div>
      </section>
      <section className="band band--alt" id="chapter">
        <div className="wrap">
          <div className="cards cards--2">
            <div className="card" style={{ background: "var(--navy)", borderColor: "var(--navy)" }}><span className="card__k" style={{ color: "var(--gold)" }}>Free chapter</span> <p className="card__t" style={{ color: "var(--paper)" }}>Read the opening chapter before you buy.</p><form className="lead x-lead" data-source="book-chapter" data-module="book" data-detail="" noValidate>
                <label className="lead-label" htmlFor="lead-book-chapter">Email me the free chapter</label>
                <div className="lead-row">
                  <input id="lead-book-chapter" type="email" name="email" autoComplete="email" placeholder="you@company.com" required />
                  <button type="submit">Send it</button>
                </div>
                <p className="lead-note">One email with what you asked for, then occasional REWIRE X updates. Unsubscribe any time.</p>
              </form></div>
            <div className="card"><span className="card__k">For teams and educators</span> <p className="card__t">Reading it together?</p><p className="card__d">Leadership teams use the book as shared pre-reading before a strategy offsite, and business schools adopt it for courses on strategy and AI. Ask about team copies and an author session.</p> <Link className="card__go" href="/contact/" data-track="book-teams">Talk to us →</Link></div>
          </div>
        </div>
      </section>
      <section className="band" id="faq">
        <div className="wrap faq">
          <div className="head" style={{ margin: "0" }}>
            <p className="eyebrow">Questions</p>
            <h2 className="h2">About the book.</h2>
          </div>
          <div className="faq__list">
            <details>
              <summary>Who is the book for?</summary>
              <p>Leaders who own growth or transformation, the teams who carry it out, and management students who will lead organisations shaped by AI.</p>
            </details>
            <details>
              <summary>Is it a book about AI?</summary>
              <p>It is a book about growth. AI is the force that makes the argument urgent, but the subject is how organisations are designed to compound: their products, experiences, value and networks.</p>
            </details>
            <details>
              <summary>Do I need a technical background?</summary>
              <p>No. The book is written for business leaders. Where technology matters, it is explained through what it changes in the business.</p>
            </details>
            <details>
              <summary>How does the book relate to REWIRE X?</summary>
              <p>The book creates the mental model. REWIRE X turns it into capability through six modules of cases, exercises and application. Many readers start Module 1 after finishing the book.</p>
            </details>
          </div>
        </div>
      </section>
    </main>
      <SiteScripts page="book" />
    </>
  );
}
