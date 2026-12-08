import Link from "next/link";
import SiteScripts from "@/components/xbd/SiteScripts";

export const metadata = {
  "title": "Anuj Pandey | Author of Exponential by Design",
  "description": "Anuj Pandey is the author of Exponential by Design and founder of XBD Consulting, with more than twenty years of enterprise transformation experience.",
  "alternates": {
    "canonical": "https://www.xbd.co.in/about-anuj"
  },
  "openGraph": {
    "type": "website",
    "siteName": "XBD · Exponential by Design",
    "title": "Anuj Pandey | Author of Exponential by Design",
    "description": "Anuj Pandey is the author of Exponential by Design and founder of XBD Consulting, with more than twenty years of enterprise transformation experience.",
    "url": "https://www.xbd.co.in/about-anuj",
    "images": [
      "https://www.xbd.co.in/og/about.png"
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Person\", \"@id\": \"https://www.xbd.co.in/about-anuj#person\", \"name\": \"Anuj Pandey\", \"jobTitle\": \"Founder and Managing Partner\", \"worksFor\": {\"@id\": \"https://www.xbd.co.in/#org\"}, \"url\": \"https://www.xbd.co.in/about-anuj\", \"image\": \"https://cdn.sanity.io/images/6bjtp9fw/production/8c5e463f64dfa221609b7cf4b0fc2b4d2d4b0150-1800x2100.webp?w=900&fm=webp\", \"sameAs\": [\"https://x.com/AnujByDesign\", \"https://www.youtube.com/@AnujXBD\"], \"knowsAbout\": [\"Exponential growth\", \"AI-first organisations\", \"Operating model design\", \"Hyperconvergence\", \"X-Framework\"]}, {\"@type\": \"BreadcrumbList\", \"itemListElement\": [{\"@type\": \"ListItem\", \"position\": 1, \"name\": \"Home\", \"item\": \"https://www.xbd.co.in/\"}, {\"@type\": \"ListItem\", \"position\": 2, \"name\": \"About Anuj Pandey\", \"item\": \"https://www.xbd.co.in/about-anuj\"}]}]}" }} />
      <main id="main">
      <section className="x-hero x-hero--page" data-wires="">
        <div className="wrap x-hero__grid">
          <div className="x-hero__stack">
            <p className="eyebrow">About · Author · Strategist · Advisor</p>
            <h1 className="h1">Anuj Pandey</h1>
            <p className="x-hero__sub">Author of Exponential by Design. Founder and Managing Partner of XBD Consulting. Twenty years of enterprise transformation, focused on one question: how is exponential growth designed?</p>
            <div className="actions"><a className="btn btn--gold" href="#speaking" data-track="about-speaking">Invite Anuj to speak</a> <a className="btn btn--line" data-url="bookCall" href="https://xbdconsulting.zohobookings.in/358162000000389048/#/358162000000389048?booknow=true" data-track="about-call">Book a discovery call</a></div>
          </div>
          <div className="ph ph--portrait ph--has-img">
            <img src={"https://cdn.sanity.io/images/6bjtp9fw/production/8c5e463f64dfa221609b7cf4b0fc2b4d2d4b0150-1800x2100.webp?w=900&fm=webp"} alt="Portrait of Anuj Pandey" loading="lazy" decoding="async" />
          </div>
        </div>
      </section>
      <section className="band" id="story">
        <div className="wrap">
          <div className="thesis" style={{ marginTop: "0", borderTop: "0", paddingTop: "0" }}>
            <p className="thesis__q">In an AI-first world, exponential growth is not primarily a technology problem. It is a <em>design</em> problem.</p>
            <div className="prose">
              <p>Anuj Pandey has spent more than two decades leading enterprise transformation, with Tech Mahindra, Bharti Airtel, British Telecom, HCL Technologies and CAPA India.</p>
              <p>That work produced the conviction that runs through everything he writes and teaches. He set out the argument in <strong>Exponential by Design</strong>, following his earlier book, <em>Disruptive Digital: The New Normal</em> (2018).</p>
              <p>He founded XBD Consulting to help leadership teams put the argument to work, and built REWIRE X to turn it into a learning journey for leaders and management students.</p>
            </div>
          </div>
          <ul className="career mt-m" aria-label="Career">
            <li>Tech Mahindra</li>
            <li>Bharti Airtel</li>
            <li>British Telecom</li>
            <li>HCL Technologies</li>
            <li>CAPA India</li>
          </ul>
        </div>
      </section>
      <section className="band band--alt" id="work">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">The work</p>
            <h2 className="h2">One idea, four ways to work with it.</h2>
          </div>
          <div className="cards cards--4"><Link className="card" href="/book/">
              <span className="card__k">Writes</span>
              <p className="card__t">Exponential by Design</p>
              <p className="card__d">The book that sets out the argument and the X-Framework.</p>
              <span className="card__go">The book →</span>
            </Link> <Link className="card" href="/learning-hub/">
              <span className="card__k">Teaches</span>
              <p className="card__t">REWIRE X</p>
              <p className="card__d">Six modules that turn the book into capability for leaders and students.</p>
              <span className="card__go">The Learning Hub →</span>
            </Link> <Link className="card" href="/organisations/">
              <span className="card__k">Advises</span>
              <p className="card__t">REWIRE X for Organisations</p>
              <p className="card__d">Leadership teams designing the AI-first organisation on their own business.</p>
              <span className="card__go">The programme →</span>
            </Link> <a className="card" href="#speaking">
              <span className="card__k">Speaks</span>
              <p className="card__t">Keynotes and briefings</p>
              <p className="card__d">Conferences, boards and leadership offsites, in person or virtual.</p>
              <span className="card__go">Speaking →</span>
            </a></div>
        </div>
      </section>
      <section className="band band--dark" id="speaking">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Speaking</p>
            <h2 className="h2">Keynotes and leadership briefings.</h2>
            <p className="lede">For conferences, summits, boards and leadership offsites. Each talk is shaped to the audience and its industry.</p>
          </div>
          <div className="cards">
            <div className="card">
              <span className="card__k">Keynote</span>
              <p className="card__t">Exponential by Design</p>
              <p className="card__d">Why growth in an AI-first world is a design problem, and what the organisations that compound do differently.</p>
            </div>
            <div className="card">
              <span className="card__k">Keynote</span>
              <p className="card__t">Hyper-convergence</p>
              <p className="card__d">How AI rewires the consumer, the product and the experience, and the networks that make growth compound.</p>
            </div>
            <div className="card">
              <span className="card__k">Leadership briefing</span>
              <p className="card__t">The AI-first operating model</p>
              <p className="card__d">From pilots to an organisation designed around intelligence. For boards and executive teams.</p>
            </div>
          </div>
          <div className="head mt-l" style={{ marginBottom: "20px" }}>
            <h3 className="h3">Recent stages</h3>
          </div>
          <div className="vids"><a className="vid" href="https://www.youtube.com/watch?v=R7GPK8q4YR4" rel="noopener" data-yt="R7GPK8q4YR4" data-yt-inline="" data-title="Digital by Design: the travel ecosystem" aria-label="Play video: Digital by Design: the travel ecosystem">
              <img src="https://i.ytimg.com/vi/R7GPK8q4YR4/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
              <span className="vid__play" aria-hidden="true" />
              <span className="vid__cap"><b>Digital by Design: the travel ecosystem</b><span>CAPA Aviation Summit 2024 · 13 min</span></span>
            </a><a className="vid" href="https://www.youtube.com/watch?v=9qaSJzYnvqA" rel="noopener" data-yt="9qaSJzYnvqA" data-yt-inline="" data-title="Transforming the travel ecosystem in the age of AI" aria-label="Play video: Transforming the travel ecosystem in the age of AI">
              <img src="https://i.ytimg.com/vi/9qaSJzYnvqA/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
              <span className="vid__play" aria-hidden="true" />
              <span className="vid__cap"><b>Transforming the travel ecosystem in the age of AI</b><span>CAPA Aviation Summit 2024 · 22 min</span></span>
            </a><a className="vid" href="https://www.youtube.com/watch?v=5ctDX8CMD2o" rel="noopener" data-yt="5ctDX8CMD2o" data-yt-inline="" data-title="The importance of design for airports" aria-label="Play video: The importance of design for airports">
              <img src="https://i.ytimg.com/vi/5ctDX8CMD2o/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
              <span className="vid__play" aria-hidden="true" />
              <span className="vid__cap"><b>The importance of design for airports</b><span>Airport Modernization Summit 2024 · 15 min</span></span>
            </a></div>
          <div className="actions mt-m"><Link className="btn btn--gold" href="/contact/" data-track="about-speak-enquire">Enquire about a keynote</Link></div>
        </div>
      </section>
    </main>
      <SiteScripts page="about" />
    </>
  );
}
