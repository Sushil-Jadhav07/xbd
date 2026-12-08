import Link from "next/link";
import SiteScripts from "@/components/xbd/SiteScripts";
import networkThumb from "@/asset/network.webp";
import whyDesignThumb from "@/asset/whydesign.webp";

export const metadata = {
  "title": "XBD · Exponential by Design | Anuj Pandey",
  "description": "Exponential growth in an AI-first world is a design problem. The book, the REWIRE X learning programme and the transformation practice of Anuj Pandey and XBD Consulting.",
  "alternates": {
    "canonical": "https://www.xbd.co.in/"
  },
  "openGraph": {
    "type": "website",
    "siteName": "XBD · Exponential by Design",
    "title": "XBD · Exponential by Design | Anuj Pandey",
    "description": "Exponential growth in an AI-first world is a design problem. The book, the REWIRE X learning programme and the transformation practice of Anuj Pandey and XBD Consulting.",
    "url": "https://www.xbd.co.in/",
    "images": [
      "https://www.xbd.co.in/og/home.png"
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@graph\": [{\"@type\": \"Organization\", \"@id\": \"https://www.xbd.co.in/#org\", \"name\": \"XBD Consulting LLP\", \"alternateName\": \"XBD · Exponential by Design\", \"url\": \"https://www.xbd.co.in/\", \"email\": \"anuj@xbd.co.in\", \"sameAs\": [\"https://x.com/AnujByDesign\", \"https://www.linkedin.com/company/xponentialbydesign/\", \"https://www.youtube.com/@AnujXBD\", \"https://www.instagram.com/exponential_by_design/\", \"https://www.facebook.com/exponentialbydesign/\"], \"founder\": {\"@id\": \"https://www.xbd.co.in/about-anuj#person\"}}, {\"@type\": \"Person\", \"@id\": \"https://www.xbd.co.in/about-anuj#person\", \"name\": \"Anuj Pandey\", \"jobTitle\": \"Founder and Managing Partner\", \"worksFor\": {\"@id\": \"https://www.xbd.co.in/#org\"}, \"url\": \"https://www.xbd.co.in/about-anuj\", \"image\": \"https://cdn.sanity.io/images/6bjtp9fw/production/8c5e463f64dfa221609b7cf4b0fc2b4d2d4b0150-1800x2100.webp?w=900&fm=webp\", \"sameAs\": [\"https://x.com/AnujByDesign\", \"https://www.youtube.com/@AnujXBD\"], \"knowsAbout\": [\"Exponential growth\", \"AI-first organisations\", \"Operating model design\", \"Hyperconvergence\", \"X-Framework\"]}, {\"@type\": \"WebSite\", \"@id\": \"https://www.xbd.co.in/#site\", \"url\": \"https://www.xbd.co.in/\", \"name\": \"XBD · Exponential by Design\", \"publisher\": {\"@id\": \"https://www.xbd.co.in/#org\"}}, {\"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is Exponential by Design?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Exponential by Design is the proposition, set out by Anuj Pandey in his book of the same name, that in an AI-first world exponential growth is a design problem rather than a technology problem. Organisations that compound design growth into how they reach customers, influence decisions and extend value.\"}}, {\"@type\": \"Question\", \"name\": \"What is the X-Framework?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The X-Framework is the strategic model behind Exponential by Design. It explains how organisations move from linear to exponential growth through three movements, Convergence, Divergence and X-Factor, and three outcomes: X-treme Reach, X-tracting Emotional Influence and X-tending Value.\"}}, {\"@type\": \"Question\", \"name\": \"What is REWIRE X?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"REWIRE X is XBD's learning programme that turns Exponential by Design into capability: six self-paced modules for leaders and management students, and REWIRE X for Organisations, a three-layer programme for leadership teams.\"}}, {\"@type\": \"Question\", \"name\": \"Who is Anuj Pandey?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Anuj Pandey is the founder and managing partner of XBD Consulting and the author of Exponential by Design, with more than twenty years of enterprise transformation experience across Tech Mahindra, Bharti Airtel, British Telecom, HCL Technologies and CAPA India.\"}}, {\"@type\": \"Question\", \"name\": \"How do organisations work with XBD?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Most start with the Exponential by Design Maturity Assessment or a leadership briefing, then run Layer 1 of REWIRE X for Organisations, a 3-day Vision Workshop that applies the X-Framework to their own business.\"}}]}]}" }} />
      <main id="main">
      <section className="x-hero" data-wires="">
        <div className="wrap">
          <div className="x-hero__stack">
            <p className="eyebrow">Exponential by Design · XBD Consulting</p>
            <h1 className="h1">Exponential growth is a <em>design</em> problem.</h1>
            <p className="x-hero__sub">Every competitor can now buy the same AI. Very few have an organisation designed to compound on it. XBD helps leaders and leadership teams design that organisation, through a book, a learning programme and a transformation practice built on one framework.</p>
          </div>
          <div className="doors"><Link className="door" href="/book/" data-track="door-book"><span className="door__verb">Read · The idea</span> <span className="door__name">Exponential by Design</span> <span className="door__desc">The mental model. Why some organisations compound in an AI-first world while others only grow, and what they design differently.</span> <span className="door__meta">The book · Hardcover &amp; eBook</span> <span className="door__go">Explore the book →</span></Link> <Link className="door door--primary" href="/courses/the-exponential-shift/" data-track="door-rewire"><span className="door__verb">Learn · The capability</span> <span className="door__name">REWIRE <i>X</i></span> <span className="door__desc">Six modules that turn the book into capability, one assumption at a time. Module 1, The Exponential Shift, is open now with free lessons.</span> <span className="door__meta"><span data-m1="lessons">42</span> lessons · <span data-m1="minutes">140</span> min · from <b data-price-now="explore">₹5,000</b></span> <span className="door__go">Start with Module 1 →</span></Link> <Link className="door" href="/organisations/" data-track="door-org"><span className="door__verb">Transform · The organisation</span> <span className="door__name">REWIRE <i>X</i> for Organisations</span> <span className="door__desc">For leadership teams redesigning the business. From a vision reset to an organisation of AI practitioners, in three layers.</span> <span className="door__meta">3-day Vision Workshop · Three layers</span> <span className="door__go">Explore the programme →</span></Link></div>
          <p className="note mt-m">Not sure where your organisation stands? <a data-url="assessment" data-track="hero-assessment" href="https://assessment-xbd.replit.app/">Take the Exponential by Design Maturity Assessment →</a></p>
          <div className="hero-video"><a className="vid vid--feature" href="https://www.youtube.com/watch?v=NSDEovfKwXc" rel="noopener" data-yt="NSDEovfKwXc" data-yt-inline="" data-title="Why Exponential by Design" aria-label="Play video: Why Exponential by Design">
              <img src="https://i.ytimg.com/vi/NSDEovfKwXc/maxresdefault.jpg" alt="" loading="lazy" decoding="async" />
              <span className="vid__play" aria-hidden="true" />
              <span className="vid__cap"><b>Why Exponential by Design</b><span>Anuj Pandey · Introduction</span></span>
            </a></div>
        </div>
      </section>
      <section className="proof" aria-label="Endorsements">
        <div className="wrap">
          <p className="proof__label">Exponential by Design is endorsed by</p>
          <ul>
            <li><strong>CP Gurnani</strong>Co-Founder &amp; MD, AIONOS; former CEO, Tech Mahindra</li>
            <li><strong>Najib Khan</strong>Chief Business Officer, Ooredoo Group</li>
            <li><strong>Kapil Kaul</strong>CEO, CAPA India</li>
            <li><strong>Amin Mohammed</strong>CEO, KOUT Food Group</li>
          </ul>
        </div>
      </section>
      <section className="band band--dark" id="why-now">
        <div className="wrap">
          <div className="head">
            <p className="eyebrow">Why now</p>
            <h2 className="h2">Why hyper-growth is no longer optional.</h2>
            <p className="lede">Three decades of technology moved slowly, then all at once. Each era connected more of the world; this one converges it. We are at the bend in the curve, where intelligence gets cheaper every month and the advantage goes to organisations designed to compound on it.</p>
          </div>
          <figure className="xg" style={{ margin: "0" }}>
            <svg viewBox="0 0 1000 470" role="img" aria-labelledby="xg-t xg-d" data-xg="">
              <title id="xg-t">Three eras of technology, and where we are on the curve</title>
              <desc id="xg-d">An illustrative growth curve from 1990 to 2040 across three eras. Internet-connected, 1990 to 2010: the World Wide Web, smartphones and social media. Hyper-connected, 2010 to 2020: cloud computing, the Internet of Things and big data. Hyper-converged, from 2020: generative AI, autonomous systems and the internet of everything. The curve stays low for two decades, then bends sharply upward. We are here, in 2025, at the bend. The part of the curve after 2025 is a projection.</desc>
              <defs>
                <linearGradient id="xg-fade" x1="0" x2="1">
                  <stop offset="0" stopColor="#C9A45C" stopOpacity=".0" />
                  <stop offset="1" stopColor="#C9A45C" stopOpacity=".16" />
                </linearGradient>
                <radialGradient id="xg-dot">
                  <stop offset="0" stopColor="#FFF1CF" />
                  <stop offset=".4" stopColor="#E2C58A" stopOpacity=".8" />
                  <stop offset="1" stopColor="#C9A45C" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g className="xg-era" style={{ "--i": "0" }}>
                <rect className="xg-band" x="80.0" y="40" width="340.0" height="360" />
                <text className="xg-era__n" x="94.0" y="64">INTERNET-CONNECTED</text>
                <text className="xg-era__t" x="94.0" y="88">World Wide Web</text>
                <text className="xg-era__t" x="94.0" y="107">Smartphones</text>
                <text className="xg-era__t" x="94.0" y="126">Social media</text>
              </g>
              <g className="xg-era" style={{ "--i": "1" }}>
                <rect className="xg-band" x="420.0" y="40" width="170.0" height="360" />
                <text className="xg-era__n" x="434.0" y="64">HYPER-CONNECTED</text>
                <text className="xg-era__t" x="434.0" y="88">Cloud computing</text>
                <text className="xg-era__t" x="434.0" y="107">Internet of Things</text>
                <text className="xg-era__t" x="434.0" y="126">Big data</text>
              </g>
              <g className="xg-era" style={{ "--i": "2" }}>
                <rect className="xg-band xg-band--now" x="590.0" y="40" width="340.0" height="360" />
                <text className="xg-era__n" x="604.0" y="64">HYPER-CONVERGED</text>
                <text className="xg-era__t" x="604.0" y="88">Generative AI</text>
                <text className="xg-era__t" x="604.0" y="107">Autonomous systems</text>
                <text className="xg-era__t" x="604.0" y="126">Internet of everything</text>
              </g>
              <line className="xg-axis" x1="80" y1="400" x2="930" y2="400" />
              <line className="xg-tick" x1="80.0" y1="400" x2="80.0" y2="406" />
              <text className="xg-year" x="80.0" y="426" textAnchor="middle">1990</text>
              <line className="xg-tick" x1="250.0" y1="400" x2="250.0" y2="406" />
              <text className="xg-year" x="250.0" y="426" textAnchor="middle">2000</text>
              <line className="xg-tick" x1="420.0" y1="400" x2="420.0" y2="406" />
              <text className="xg-year" x="420.0" y="426" textAnchor="middle">2010</text>
              <line className="xg-tick" x1="590.0" y1="400" x2="590.0" y2="406" />
              <text className="xg-year" x="590.0" y="426" textAnchor="middle">2020</text>
              <line className="xg-tick" x1="675.0" y1="400" x2="675.0" y2="406" />
              <text className="xg-year xg-year--now" x="675.0" y="426" textAnchor="middle">2025</text>
              <line className="xg-tick" x1="760.0" y1="400" x2="760.0" y2="406" />
              <text className="xg-year" x="760.0" y="426" textAnchor="middle">2030</text>
              <line className="xg-tick" x1="930.0" y1="400" x2="930.0" y2="406" />
              <text className="xg-year" x="930.0" y="426" textAnchor="middle">2040</text>
              <text className="xg-ylab" transform="translate(52 300) rotate(-90)">CAPABILITY</text>
              <path className="xg-area" d="M80.0 400.0 L88.5 399.8 L97.0 399.6 L105.5 399.4 L114.0 399.2 L122.5 399.0 L131.0 398.8 L139.5 398.5 L148.0 398.3 L156.5 398.0 L165.0 397.8 L173.5 397.5 L182.0 397.2 L190.5 396.9 L199.0 396.6 L207.5 396.3 L216.0 395.9 L224.5 395.6 L233.0 395.2 L241.5 394.8 L250.0 394.4 L258.5 394.0 L267.0 393.5 L275.5 393.0 L284.0 392.6 L292.5 392.1 L301.0 391.5 L309.5 391.0 L318.0 390.4 L326.5 389.8 L335.0 389.2 L343.5 388.5 L352.0 387.8 L360.5 387.1 L369.0 386.4 L377.5 385.6 L386.0 384.8 L394.5 384.0 L403.0 383.1 L411.5 382.2 L420.0 381.2 L428.5 380.2 L437.0 379.2 L445.5 378.1 L454.0 377.0 L462.5 375.8 L471.0 374.6 L479.5 373.3 L488.0 371.9 L496.5 370.5 L505.0 369.1 L513.5 367.5 L522.0 365.9 L530.5 364.3 L539.0 362.5 L547.5 360.7 L556.0 358.9 L564.5 356.9 L573.0 354.8 L581.5 352.7 L590.0 350.5 L598.5 348.1 L607.0 345.7 L615.5 343.1 L624.0 340.5 L632.5 337.7 L641.0 334.8 L649.5 331.8 L658.0 328.7 L666.5 325.4 L675.0 322.0 L675.0 400 L80 400 Z" />
              <path className="xg-past" pathLength="1" d="M80.0 400.0 L88.5 399.8 L97.0 399.6 L105.5 399.4 L114.0 399.2 L122.5 399.0 L131.0 398.8 L139.5 398.5 L148.0 398.3 L156.5 398.0 L165.0 397.8 L173.5 397.5 L182.0 397.2 L190.5 396.9 L199.0 396.6 L207.5 396.3 L216.0 395.9 L224.5 395.6 L233.0 395.2 L241.5 394.8 L250.0 394.4 L258.5 394.0 L267.0 393.5 L275.5 393.0 L284.0 392.6 L292.5 392.1 L301.0 391.5 L309.5 391.0 L318.0 390.4 L326.5 389.8 L335.0 389.2 L343.5 388.5 L352.0 387.8 L360.5 387.1 L369.0 386.4 L377.5 385.6 L386.0 384.8 L394.5 384.0 L403.0 383.1 L411.5 382.2 L420.0 381.2 L428.5 380.2 L437.0 379.2 L445.5 378.1 L454.0 377.0 L462.5 375.8 L471.0 374.6 L479.5 373.3 L488.0 371.9 L496.5 370.5 L505.0 369.1 L513.5 367.5 L522.0 365.9 L530.5 364.3 L539.0 362.5 L547.5 360.7 L556.0 358.9 L564.5 356.9 L573.0 354.8 L581.5 352.7 L590.0 350.5 L598.5 348.1 L607.0 345.7 L615.5 343.1 L624.0 340.5 L632.5 337.7 L641.0 334.8 L649.5 331.8 L658.0 328.7 L666.5 325.4 L675.0 322.0" />
              <path className="xg-future" d="M675.0 322.0 L683.5 318.4 L692.0 314.7 L700.5 310.8 L709.0 306.8 L717.5 302.5 L726.0 298.1 L734.5 293.5 L743.0 288.7 L751.5 283.7 L760.0 278.5 L768.5 273.0 L777.0 267.3 L785.5 261.4 L794.0 255.2 L802.5 248.7 L811.0 241.9 L819.5 234.9 L828.0 227.5 L836.5 219.9 L845.0 211.9 L853.5 203.5 L862.0 194.8 L870.5 185.7 L879.0 176.2 L887.5 166.3 L896.0 156.0 L904.5 145.2 L913.0 134.0 L921.5 122.2 L930.0 110.0" />
              <path className="xg-track" d="M80.0 400.0 L88.5 399.8 L97.0 399.6 L105.5 399.4 L114.0 399.2 L122.5 399.0 L131.0 398.8 L139.5 398.5 L148.0 398.3 L156.5 398.0 L165.0 397.8 L173.5 397.5 L182.0 397.2 L190.5 396.9 L199.0 396.6 L207.5 396.3 L216.0 395.9 L224.5 395.6 L233.0 395.2 L241.5 394.8 L250.0 394.4 L258.5 394.0 L267.0 393.5 L275.5 393.0 L284.0 392.6 L292.5 392.1 L301.0 391.5 L309.5 391.0 L318.0 390.4 L326.5 389.8 L335.0 389.2 L343.5 388.5 L352.0 387.8 L360.5 387.1 L369.0 386.4 L377.5 385.6 L386.0 384.8 L394.5 384.0 L403.0 383.1 L411.5 382.2 L420.0 381.2 L428.5 380.2 L437.0 379.2 L445.5 378.1 L454.0 377.0 L462.5 375.8 L471.0 374.6 L479.5 373.3 L488.0 371.9 L496.5 370.5 L505.0 369.1 L513.5 367.5 L522.0 365.9 L530.5 364.3 L539.0 362.5 L547.5 360.7 L556.0 358.9 L564.5 356.9 L573.0 354.8 L581.5 352.7 L590.0 350.5 L598.5 348.1 L607.0 345.7 L615.5 343.1 L624.0 340.5 L632.5 337.7 L641.0 334.8 L649.5 331.8 L658.0 328.7 L666.5 325.4 L675.0 322.0 L683.5 318.4 L692.0 314.7 L700.5 310.8 L709.0 306.8 L717.5 302.5 L726.0 298.1 L734.5 293.5 L743.0 288.7 L751.5 283.7 L760.0 278.5 L768.5 273.0 L777.0 267.3 L785.5 261.4 L794.0 255.2 L802.5 248.7 L811.0 241.9 L819.5 234.9 L828.0 227.5 L836.5 219.9 L845.0 211.9 L853.5 203.5 L862.0 194.8 L870.5 185.7 L879.0 176.2 L887.5 166.3 L896.0 156.0 L904.5 145.2 L913.0 134.0 L921.5 122.2 L930.0 110.0" />
              <line className="xg-now-line" x1="675.0" y1="322.0" x2="675.0" y2="400" />
              <circle className="xg-now-ring" cx="675.0" cy="322.0" r="11" />
              <circle className="xg-now" cx="675.0" cy="322.0" r="5.5" />
              <text className="xg-here" x="659.0" y="304.0" textAnchor="end">WE ARE HERE</text>
              <text className="xg-proj" x="848.0" y="200.8" textAnchor="end">PROJECTION</text>
              <circle className="xg-runner" r="16" fill="url(#xg-dot)" cx="80" cy="400" />
            </svg>
            <figcaption className="src">Illustrative curve. Eras and technologies: XBD, <em>Exponential by Design</em>.</figcaption>
          </figure>
          <p className="drv__head">Four drivers are compounding at the same time</p>
          <div className="drivers">
            <div className="drv" style={{ "--i": "0" }}>
              <p className="drv__n"><span data-count="280" data-dec="0">280</span><small>×</small></p>
              <p className="drv__l">cheaper AI</p>
              <p className="drv__d">Fall in the cost of GPT-3.5-level inference in about 18 months, to October 2024.</p>
            </div>
            <div className="drv" style={{ "--i": "1" }}>
              <p className="drv__n"><span data-count="5" data-dec="0">5</span><small> mo</small></p>
              <p className="drv__l">compute doubling</p>
              <p className="drv__d">Training compute for notable AI models doubles about every five months.</p>
            </div>
            <div className="drv" style={{ "--i": "2" }}>
              <p className="drv__n"><span data-count="8" data-dec="0">8</span><small> mo</small></p>
              <p className="drv__l">data doubling</p>
              <p className="drv__d">Datasets used to train large language models double about every eight months.</p>
            </div>
            <div className="drv" style={{ "--i": "3" }}>
              <p className="drv__n"><span data-count="30" data-dec="0">30</span><small>%</small></p>
              <p className="drv__l">cheaper hardware</p>
              <p className="drv__d">AI hardware price-performance improves about 30% a year; energy efficiency about 40%.</p>
            </div>
          </div>
          <p className="src mt-s">Source: <a href="https://hai.stanford.edu/ai-index/2025-ai-index-report" rel="noopener">Stanford HAI, AI Index Report 2025</a>, chapter 1 highlights.</p>
          <div className="gap">
            <p className="gap__q">The gap is already visible.</p>
            <p className="gap__t">Only <b>5%</b> of companies are future-built for AI. They grow revenue <b>1.7×</b> faster than laggards and return <b>3.6×</b> more to shareholders over three years. Sixty per cent report minimal value from AI at all.</p>
            <p className="src"><a href="https://www.bcg.com/press/30september2025-ai-leaders-outpace-laggards-revenue-growth-cost-savings" rel="noopener">BCG, The Widening AI Value Gap, September 2025</a> · 1,250 executives surveyed</p>
          </div>
        </div>
      </section>
      <section className="band" id="what-is">
        <div className="wrap">
          <div className="head head--split">
            <div>
              <p className="eyebrow">What is Exponential by Design</p>
              <h2 className="h2">Two ideas at the core.</h2>
            </div>
            <p className="lede" style={{ maxWidth: "440px" }}>Growth is designed, not found. And it compounds through networks, not headcount. The X-Framework, below, is how the two come together.</p>
          </div>
          <div className="ideas">
            <article className="idea">
              <a className="vid" rel="noopener" aria-label="Watch: The power of networks" href="https://www.youtube.com/watch?v=6UFKW6JwzGk" data-yt="6UFKW6JwzGk" data-yt-inline=""><img src={whyDesignThumb.src} alt="" loading="lazy" decoding="async" /><span className="vid__play" aria-hidden="true" /><span className="vid__cap"><b>The power of networks</b><span>Anuj Pandey · video</span></span></a>
              <h3 className="idea__t">Network power</h3>
              <p className="idea__d">Converged systems connected so that every move extends reach and speeds up the next one.</p>
            </article>
            <article className="idea">
              <a className="vid" rel="noopener" aria-label="Watch: Why by design?" href="https://www.youtube.com/watch?v=j2s7t_bNa3Q" data-yt="j2s7t_bNa3Q" data-yt-inline=""><img src={networkThumb.src} alt="" loading="lazy" decoding="async" /><span className="vid__play" aria-hidden="true" /><span className="vid__cap"><b>Why by design?</b><span>Anuj Pandey · video</span></span></a>
              <h3 className="idea__t">Design at the core</h3>
              <p className="idea__d">Exponential growth is designed into how the company works, so growth is deliberate rather than luck.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="band band--dark" id="x-framework">
        <div className="wrap xfw">
          <div className="head" style={{ marginBottom: "0" }}>
            <p className="eyebrow">The X-Framework</p>
            <h2 className="h2">One framework behind everything XBD does.</h2>
            <p className="lede">The X-Framework explains how organisations move from linear to exponential growth. It runs through the book, both REWIRE X programmes and every advisory engagement.</p>
          </div>
          <figure className="xfw__fig" style={{ margin: "0" }}>
            <svg viewBox="0 0 1000 440" role="img" aria-labelledby="xfw-t xfw-d" data-xfw="">
              <title id="xfw-t">The X-Framework</title>
              <desc id="xfw-d">Convergence: the Connect, Emotional and Value networks, each a network of interconnected nodes and connected to one another, converge into a single junction, the X-Factor. Divergence: from the X-Factor, growth fans out into three outcomes, X-treme Reach, X-tracting Emotional Influence and X-tending Value. In the animation each cycle doubles the signal that reaches the outcomes, to show compounding growth.</desc>
              <defs>
                <radialGradient id="xf-glow">
                  <stop offset="0" stopColor="#F3DFB0" stopOpacity=".75" />
                  <stop offset=".45" stopColor="#C9A45C" stopOpacity=".22" />
                  <stop offset="1" stopColor="#C9A45C" stopOpacity="0" />
                </radialGradient>
              </defs>
              <text x="24" y="36" className="t-gold">CONVERGENCE</text>
              <text x="540" y="36" textAnchor="middle" className="t-gold">X-FACTOR</text>
              <text x="845" y="36" textAnchor="middle" className="t-gold">DIVERGENCE</text>
              <line className="xf-rule" x1="24" y1="50" x2="976" y2="50" />
              <line className="xf-cross" x1="336.0" y1="144.3" x2="318.0" y2="199.1" />
              <line className="xf-cross" x1="295.0" y1="151.1" x2="349.2" y2="221.0" />
              <line className="xf-cross" x1="364.0" y1="120.0" x2="357.8" y2="252.9" />
              <line className="xf-cross" x1="318.0" y1="263.1" x2="295.0" y2="318.9" />
              <line className="xf-cross" x1="278.2" y1="252.9" x2="336.0" y2="325.7" />
              <line className="xf-cross" x1="357.8" y1="252.9" x2="364.0" y2="350.0" />
              <line className="xf-link" x1="318" y1="120" x2="364.0" y2="120.0" />
              <line className="xf-link" x1="318" y1="120" x2="336.0" y2="144.3" />
              <line className="xf-link" x1="318" y1="120" x2="295.0" y2="151.1" />
              <line className="xf-link" x1="318" y1="120" x2="282.0" y2="120.0" />
              <line className="xf-link" x1="318" y1="120" x2="295.0" y2="88.9" />
              <line className="xf-link" x1="318" y1="120" x2="336.0" y2="95.7" />
              <line className="xf-link" x1="364.0" y1="120.0" x2="336.0" y2="144.3" />
              <line className="xf-link" x1="336.0" y1="144.3" x2="295.0" y2="151.1" />
              <line className="xf-link" x1="295.0" y1="151.1" x2="282.0" y2="120.0" />
              <line className="xf-link" x1="282.0" y1="120.0" x2="295.0" y2="88.9" />
              <line className="xf-link" x1="295.0" y1="88.9" x2="336.0" y2="95.7" />
              <line className="xf-link" x1="336.0" y1="95.7" x2="364.0" y2="120.0" />
              <line className="xf-link" x1="364.0" y1="120.0" x2="282.0" y2="120.0" />
              <line className="xf-link" x1="336.0" y1="144.3" x2="295.0" y2="88.9" />
              <circle className="xf-n xf-hub" cx="318" cy="120" r="4.5" />
              <circle className="xf-n" cx="364.0" cy="120.0" r="3" />
              <circle className="xf-n" cx="336.0" cy="144.3" r="3" />
              <circle className="xf-n" cx="295.0" cy="151.1" r="3" />
              <circle className="xf-n" cx="282.0" cy="120.0" r="3" />
              <circle className="xf-n" cx="295.0" cy="88.9" r="3" />
              <circle className="xf-n" cx="336.0" cy="95.7" r="3" />
              <text x="24" y="117" className="t-net">CONNECT NETWORK</text>
              <text x="24" y="135" className="t-sub">Connectivity · relationships</text>
              <path className="xf-in" d="M366 120 C 448 120, 430 235, 508 235" />
              <line className="xf-link" x1="318" y1="235" x2="357.8" y2="252.9" />
              <line className="xf-link" x1="318" y1="235" x2="318.0" y2="263.1" />
              <line className="xf-link" x1="318" y1="235" x2="278.2" y2="252.9" />
              <line className="xf-link" x1="318" y1="235" x2="286.8" y2="221.0" />
              <line className="xf-link" x1="318" y1="235" x2="318.0" y2="199.1" />
              <line className="xf-link" x1="318" y1="235" x2="349.2" y2="221.0" />
              <line className="xf-link" x1="357.8" y1="252.9" x2="318.0" y2="263.1" />
              <line className="xf-link" x1="318.0" y1="263.1" x2="278.2" y2="252.9" />
              <line className="xf-link" x1="278.2" y1="252.9" x2="286.8" y2="221.0" />
              <line className="xf-link" x1="286.8" y1="221.0" x2="318.0" y2="199.1" />
              <line className="xf-link" x1="318.0" y1="199.1" x2="349.2" y2="221.0" />
              <line className="xf-link" x1="349.2" y1="221.0" x2="357.8" y2="252.9" />
              <line className="xf-link" x1="357.8" y1="252.9" x2="286.8" y2="221.0" />
              <line className="xf-link" x1="318.0" y1="263.1" x2="318.0" y2="199.1" />
              <circle className="xf-n xf-hub" cx="318" cy="235" r="4.5" />
              <circle className="xf-n" cx="357.8" cy="252.9" r="3" />
              <circle className="xf-n" cx="318.0" cy="263.1" r="3" />
              <circle className="xf-n" cx="278.2" cy="252.9" r="3" />
              <circle className="xf-n" cx="286.8" cy="221.0" r="3" />
              <circle className="xf-n" cx="318.0" cy="199.1" r="3" />
              <circle className="xf-n" cx="349.2" cy="221.0" r="3" />
              <text x="24" y="232" className="t-net">EMOTIONAL NETWORK</text>
              <text x="24" y="250" className="t-sub">Trust · belonging · influence</text>
              <path className="xf-in" d="M366 235 C 448 235, 430 235, 508 235" />
              <line className="xf-link" x1="318" y1="350" x2="364.0" y2="350.0" />
              <line className="xf-link" x1="318" y1="350" x2="336.0" y2="374.3" />
              <line className="xf-link" x1="318" y1="350" x2="295.0" y2="381.1" />
              <line className="xf-link" x1="318" y1="350" x2="282.0" y2="350.0" />
              <line className="xf-link" x1="318" y1="350" x2="295.0" y2="318.9" />
              <line className="xf-link" x1="318" y1="350" x2="336.0" y2="325.7" />
              <line className="xf-link" x1="364.0" y1="350.0" x2="336.0" y2="374.3" />
              <line className="xf-link" x1="336.0" y1="374.3" x2="295.0" y2="381.1" />
              <line className="xf-link" x1="295.0" y1="381.1" x2="282.0" y2="350.0" />
              <line className="xf-link" x1="282.0" y1="350.0" x2="295.0" y2="318.9" />
              <line className="xf-link" x1="295.0" y1="318.9" x2="336.0" y2="325.7" />
              <line className="xf-link" x1="336.0" y1="325.7" x2="364.0" y2="350.0" />
              <line className="xf-link" x1="364.0" y1="350.0" x2="282.0" y2="350.0" />
              <line className="xf-link" x1="336.0" y1="374.3" x2="295.0" y2="318.9" />
              <circle className="xf-n xf-hub" cx="318" cy="350" r="4.5" />
              <circle className="xf-n" cx="364.0" cy="350.0" r="3" />
              <circle className="xf-n" cx="336.0" cy="374.3" r="3" />
              <circle className="xf-n" cx="295.0" cy="381.1" r="3" />
              <circle className="xf-n" cx="282.0" cy="350.0" r="3" />
              <circle className="xf-n" cx="295.0" cy="318.9" r="3" />
              <circle className="xf-n" cx="336.0" cy="325.7" r="3" />
              <text x="24" y="347" className="t-net">VALUE NETWORK</text>
              <text x="24" y="365" className="t-sub">Creation · exchange of value</text>
              <path className="xf-in" d="M366 350 C 448 350, 430 235, 508 235" />
              <path className="xf-out" d="M572 235 C 640 235, 650 120, 700 120" />
              <rect className="xf-box" x="700" y="86" width="280" height="68" />
              <rect className="xf-bar" x="700" y="150" width="0" height="4" />
              <text x="716" y="120" className="t-big">X-treme Reach</text>
              <text x="716" y="140">MODULE 3 · REWIRE X</text>
              <path className="xf-out" d="M572 235 C 640 235, 650 235, 700 235" />
              <rect className="xf-box" x="700" y="201" width="280" height="68" />
              <rect className="xf-bar" x="700" y="265" width="0" height="4" />
              <text x="716" y="235" className="t-big">X-tracting Emotional Influence</text>
              <text x="716" y="255">MODULE 4 · REWIRE X</text>
              <path className="xf-out" d="M572 235 C 640 235, 650 350, 700 350" />
              <rect className="xf-box" x="700" y="316" width="280" height="68" />
              <rect className="xf-bar" x="700" y="380" width="0" height="4" />
              <text x="716" y="350" className="t-big">X-tending Value</text>
              <text x="716" y="370">MODULE 5 · REWIRE X</text>
              <circle className="xf-glow" cx="540" cy="235" r="70" fill="url(#xf-glow)" />
              <circle className="xf-ring" cx="540" cy="235" r="30" />
              <circle className="xf-node" cx="540" cy="235" r="12" />
              <text x="540" y="299" textAnchor="middle" className="xf-mult" aria-hidden="true" />
              <g className="xf-pulses" aria-hidden="true" />
            </svg>
          </figure>
          <div className="steps3">
            <div className="step">
              <span className="step__k">01</span>
              <p className="step__t">Convergence</p>
              <p className="step__d">Technology, data, intelligence, networks and human experience stop living in separate functions and come together.</p>
            </div>
            <div className="step">
              <span className="step__k">02</span>
              <p className="step__t">Divergence</p>
              <p className="step__d">What converges is recombined into sharply differentiated products, experiences and business models.</p>
            </div>
            <div className="step">
              <span className="step__k">03</span>
              <p className="step__t">X-Factor</p>
              <p className="step__d">Growth that a linear business model cannot easily replicate, built from three outcomes.</p>
            </div>
          </div>
          <div className="outcomes">
            <div className="outcome-card"><em>Outcome 1</em><b>X-treme Reach</b><s>Reach bought with spend</s><span>Reach at the point a need first appears</span></div>
            <div className="outcome-card"><em>Outcome 2</em><b>X-tracting Emotional Influence</b><s>Influence through campaigns</s><span>Influence at the moment of influence</span></div>
            <div className="outcome-card"><em>Outcome 3</em><b>X-tending Value</b><s>Defend the core</s><span>Extend value at each tipping point</span></div>
          </div>
          <p className="note"><Link href="/x-framework/" data-track="home-glossary">The X-Framework, term by term →</Link></p>
        </div>
      </section>
      <section className="band band--alt" id="rewire-x">
        <div className="wrap spot"><Link className="x-cover" href="/courses/the-exponential-shift/#content" data-cover="MODULE 1" data-cover-sub="The Exponential Shift · Open now" aria-label="Watch the free lessons of Module 1, The Exponential Shift" data-track="spot-cover" /> <div className="spot__copy">
            <p className="eyebrow">REWIRE X · Module 1 is open</p>
            <h2 className="h2">The Exponential Shift.</h2>
            <p className="lede">Every competitor can buy the same AI. So why do some organisations compound while others just grow? Module 1 answers that question through sixteen companies, and shows where your organisation is still wired for linear growth.</p>
            <div className="facts">
              <div><b data-m1="lessons">42</b><span>video lessons</span></div>
              <div><b data-m1="minutes">140</b><span>minutes</span></div>
              <div><b>16</b><span>companies</span></div>
              <div><b>Cert.</b><span>on completion</span></div>
            </div>
            <p className="price-line">From <b data-price-now="explore">₹5,000</b><span data-founding-note="" hidden /></p>
            <div className="actions"><Link className="btn btn--navy" href="/courses/the-exponential-shift/#content" data-track="spot-free-lessons">▶ Watch the free lessons</Link> <Link className="btn btn--line" href="/learning-hub/" data-track="spot-hub">See all six modules</Link></div>
            <ol className="journey" aria-label="The six REWIRE X modules">
              <li className="on"><b>01 · OPEN</b>Growth</li>
              <li className="next"><b>02 · NEXT</b>The market</li>
              <li><b>03</b>Reach</li>
              <li><b>04</b>Influence</li>
              <li><b>05</b>Value</li>
              <li><b>06</b>Intelligence</li>
            </ol>
            <p className="note">Certificate of completion · Secure checkout in ₹ or $</p>
          </div></div>
      </section>
      <section className="band band--dark" id="anuj">
        <div className="wrap person person--video"><a className="vid" href="https://www.youtube.com/watch?v=_BE6XYJGBwA" rel="noopener" data-yt="_BE6XYJGBwA" data-yt-inline="" data-title="Rethinking growth in the exponential era" aria-label="Play video: Rethinking growth in the exponential era">
            <img src="https://i.ytimg.com/vi/_BE6XYJGBwA/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
            <span className="vid__play" aria-hidden="true" />
            <span className="vid__cap"><b>Rethinking growth in the exponential era</b><span>Anuj Pandey · Welcome to The Exponential Shift</span></span>
          </a> <div className="person__copy">
            <p className="eyebrow">The author · In his words</p>
            <h2 className="h2">Anuj Pandey</h2>
            <p className="person__role">Founder and Managing Partner, XBD Consulting · Author of <em>Exponential by Design</em></p>
            <div className="prose">
              <p>Anuj has spent more than twenty years leading enterprise transformation. Exponential by Design distils one conviction from that work: organisations do not become exponential by adopting technology faster. They become exponential when growth is designed into how they work.</p>
            </div>
            <ul className="career" aria-label="Career">
              <li>Tech Mahindra</li>
              <li>Bharti Airtel</li>
              <li>British Telecom</li>
              <li>HCL Technologies</li>
              <li>CAPA India</li>
            </ul>
            <div className="actions"><Link className="btn btn--line" href="/about-anuj/#speaking" data-track="home-keynote">Invite Anuj to speak</Link> <Link className="link" href="/about-anuj/">About Anuj →</Link></div>
          </div></div>
      </section>
      <section className="band" id="insights">
        <div className="wrap">
          <div className="head head--split"><div>
              <p className="eyebrow">Insights</p>
              <h2 className="h2">Long-form thinking.</h2>
            </div> <Link className="link" href="/insights/">All insights and talks →</Link></div>
          <div className="feature"><Link className="post post--lead" href="/insights/exponential-operating-system/"><span className="post__k"><span>Article</span><span>18 min read</span><time dateTime="2024-12-23">23 Dec 2024</time></span><span className="post__t">The Exponential Operating System (X-OS): How Intelligent Enterprises Will Win the Next Decade</span><span className="post__d">Agentic AI is forcing a structural shift in enterprise architecture. X-OS is a four-layer design for an organisation that runs on continuous intelligence.</span><span className="post__go">Read the article →</span></Link><Link className="post" href="/insights/compounding-intelligence/"><span className="post__k"><span>Article</span><span>15 min read</span><time dateTime="2025-10-04">4 Oct 2025</time></span><span className="post__t">How Compounding Intelligence Will Create the Next Fortune 100 Companies</span><span className="post__d">Most companies use AI to cut cost, so their gains level off. The next market leaders are being built on intelligence that compounds with every decision.</span><span className="post__go">Read the article →</span></Link><Link className="post" href="/insights/end-of-traditional-digital-transformation/"><span className="post__k"><span>Article</span><span>10 min read</span><time dateTime="2025-01">Jan 2025</time></span><span className="post__t">The End of Traditional Digital Transformation: Enter the Intelligence-First Era</span><span className="post__d">Enterprise AI adoption is rising, but value lags. Why digital transformation failed to scale intelligence, and how intelligence-first design drives growth.</span><span className="post__go">Read the article →</span></Link></div>
        </div>
      </section>
      <section className="band band--alt" id="linkedin">
        <div className="wrap"><div className="head head--split"><div>
              <p className="eyebrow">Latest from LinkedIn</p>
              <h2 className="h2">In conversation.</h2>
            </div> <a className="link" href="https://www.linkedin.com/company/xponentialbydesign/" rel="noopener">Follow on LinkedIn ↗</a></div>  <div className="feed feed--live" data-linkedin-feed="" data-embed-src="https://elfsightcdn.com/platform.js" data-limit="6"><a className="feed__item" href="https://www.linkedin.com/company/xponentialbydesign/" rel="noopener"><span className="feed__who"><span className="feed__av" aria-hidden="true">AP</span><span><b>Anuj Pandey</b>26 Jun · LinkedIn</span></span><span className="feed__t">The traditional 5-year strategic roadmap is becoming a liability in today’s rapidly evolving landscape.</span><span className="feed__meta"><span>Video</span><span>♡ 12</span></span><span className="feed__go">Read on LinkedIn ↗</span></a><a className="feed__item" href="https://www.linkedin.com/company/xponentialbydesign/" rel="noopener"><span className="feed__who"><span className="feed__av" aria-hidden="true">AP</span><span><b>Anuj Pandey</b>24 Jun · LinkedIn</span></span><span className="feed__t">Can a company truly design for exponential growth without a unified, clean data layer today?</span><span className="feed__meta"><span>Video</span><span>♡ 14</span></span><span className="feed__go">Read on LinkedIn ↗</span></a><a className="feed__item" href="https://www.linkedin.com/company/xponentialbydesign/" rel="noopener"><span className="feed__who"><span className="feed__av" aria-hidden="true">AP</span><span><b>Anuj Pandey</b>17 Jun · LinkedIn</span></span><span className="feed__t">Everyone is preparing for the AI era. The problem: it doesn’t exist, and that changes how leaders should prepare.</span><span className="feed__meta"><span>Video</span><span>♡ 41</span></span><span className="feed__go">Read on LinkedIn ↗</span></a><div className="feed__widget elfsight-app-254a2dfa-37c1-4a91-aa25-ba2ad4d5531a" data-elfsight-app-lazy="" /></div></div>
      </section>
      <section className="band" id="faq">
        <div className="wrap faq">
          <div className="head" style={{ margin: "0" }}>
            <p className="eyebrow">Questions</p>
            <h2 className="h2">In short.</h2>
          </div>
          <div className="faq__list">
            <details>
              <summary>What is Exponential by Design?</summary>
              <p>Exponential by Design is the proposition, set out by Anuj Pandey in his book of the same name, that in an AI-first world exponential growth is a design problem rather than a technology problem. Organisations that compound design growth into how they reach customers, influence decisions and extend value.</p>
            </details>
            <details>
              <summary>What is the X-Framework?</summary>
              <p>The X-Framework is the strategic model behind Exponential by Design. It explains how organisations move from linear to exponential growth through three movements, Convergence, Divergence and X-Factor, and three outcomes: X-treme Reach, X-tracting Emotional Influence and X-tending Value.</p>
            </details>
            <details>
              <summary>What is REWIRE X?</summary>
              <p>REWIRE X is XBD's learning programme that turns Exponential by Design into capability: six self-paced modules for leaders and management students, and REWIRE X for Organisations, a three-layer programme for leadership teams.</p>
            </details>
            <details>
              <summary>Who is Anuj Pandey?</summary>
              <p>Anuj Pandey is the founder and managing partner of XBD Consulting and the author of Exponential by Design, with more than twenty years of enterprise transformation experience across Tech Mahindra, Bharti Airtel, British Telecom, HCL Technologies and CAPA India.</p>
            </details>
            <details>
              <summary>How do organisations work with XBD?</summary>
              <p>Most start with the Exponential by Design Maturity Assessment or a leadership briefing, then run Layer 1 of REWIRE X for Organisations, a 3-day Vision Workshop that applies the X-Framework to their own business.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="band band--dark" id="start">
        <div className="wrap close">
          <div className="close__copy">
            <p className="eyebrow">Start free</p>
            <h2 className="h2">Watch the first lessons of REWIRE X before you decide.</h2>
            <p className="lede">The same videos enrolled learners see, from Module 1, The Exponential Shift.</p>
            <div className="actions"><Link className="btn btn--gold" href="/courses/the-exponential-shift/#content" data-track="close-free-lessons">▶ Watch the free lessons</Link></div>
          </div>
          <form className="lead x-lead" data-source="home-closing" data-module="m1" data-detail="" noValidate>
            <label className="lead-label" htmlFor="lead-home-closing">Or send the free lessons to my inbox</label>
            <div className="lead-row">
              <input id="lead-home-closing" type="email" name="email" autoComplete="email" placeholder="you@company.com" required />
              <button type="submit">Send them</button>
            </div>
            <p className="lead-note">One email with what you asked for, then occasional REWIRE X updates. Unsubscribe any time.</p>
          </form>
        </div>
      </section>
    </main>
      <SiteScripts page="home" />
    </>
  );
}
