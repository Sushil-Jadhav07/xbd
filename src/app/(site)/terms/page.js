import SiteScripts from "@/components/xbd/SiteScripts";

export const metadata = {
  "title": "Terms of use | XBD",
  "description": "Terms of use for xbd.co.in and REWIRE X purchases.",
  "alternates": {
    "canonical": "https://www.xbd.co.in/terms"
  },
  "openGraph": {
    "type": "website",
    "siteName": "XBD · Exponential by Design",
    "title": "Terms of use | XBD",
    "description": "Terms of use for xbd.co.in and REWIRE X purchases.",
    "url": "https://www.xbd.co.in/terms",
    "images": [
      "https://www.xbd.co.in/og/terms.png"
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

      <main id="main">
      <section className="x-hero x-hero--page">
        <div className="wrap">
          <div className="x-hero__stack">
            <p className="eyebrow">Legal</p>
            <h1 className="h1">Terms of use</h1>
            <p className="note">Last updated: [DATE OF PUBLICATION]</p>
          </div>
        </div>
      </section>
      <section className="band band--tight">
        <div className="wrap legal">
          <nav className="legal__toc" aria-label="On this page"><a href="#about">About these terms</a><a href="#site">Using the site</a><a href="#programmes">REWIRE X programmes and purchases</a><a href="#org">Organisational engagements</a><a href="#ip">Intellectual property</a><a href="#advice">No professional advice</a><a href="#links">Links to other sites</a><a href="#liability">Liability</a><a href="#law">Governing law</a><a href="#contact">Contact</a></nav>
          <div className="legal__body">
            <p className="draft"><strong>Draft for legal review.</strong> Prepared as a starting point under India's Digital Personal Data Protection Act, 2023. Have counsel confirm it, fill the bracketed items, and remove this note before publishing.</p>
            <h2 id="about">About these terms</h2>
            <p>These terms govern your use of www.xbd.co.in, operated by XBD Consulting LLP ("XBD"). By using the site you agree to them.</p>
            <h2 id="site">Using the site</h2>
            <p>You may browse, read and share links to the site for personal and internal business use. Do not copy substantial parts of it, attempt to disrupt it, or use it for anything unlawful.</p>
            <h2 id="programmes">REWIRE X programmes and purchases</h2>
            <ul>
              <li>REWIRE X modules are sold and delivered through Graphy. Graphy's own terms also apply to your account and checkout.</li>
              <li>Prices are shown in Indian rupees or US dollars and include taxes where stated at checkout. A Founding Member price, when offered, applies on the terms shown with it.</li>
              <li>Certificates are issued on completion of a module's requirements.</li>
              <li>Your access is personal. Accounts and course materials may not be shared, recorded or redistributed.</li>
            </ul>
            <h2 id="org">Organisational engagements</h2>
            <p>Workshops, REWIRE X for Organisations, advisory and keynotes are governed by a separate written agreement with the client organisation.</p>
            <h2 id="ip">Intellectual property</h2>
            <p>Exponential by Design, the X-Framework, REWIRE X and all course and site content are the intellectual property of XBD Consulting LLP or its licensors. Buying a module gives you a personal, non-transferable licence to use its materials for your own learning.</p>
            <h2 id="advice">No professional advice</h2>
            <p>Content on this site and in our programmes is educational. It is not legal, financial or investment advice, and outcomes for any organisation depend on how it is applied.</p>
            <h2 id="links">Links to other sites</h2>
            <p>The site links to services such as Graphy, LinkedIn and YouTube. We are not responsible for their content or practices.</p>
            <h2 id="liability">Liability</h2>
            <p>To the extent permitted by law, XBD is not liable for indirect or consequential loss arising from use of the site. Our total liability for a purchase is limited to the amount you paid for it.</p>
            <h2 id="law">Governing law</h2>
            <p>These terms are governed by the laws of India. Courts at [CITY] have exclusive jurisdiction. [CONFIRM]</p>
            <h2 id="contact">Contact</h2>
            <p>Questions about these terms: <strong>anuj@xbd.co.in</strong>.</p>
          </div>
        </div>
      </section>
    </main>
      <SiteScripts page="terms" />
    </>
  );
}
