import SiteScripts from "@/components/xbd/SiteScripts";

export const metadata = {
  "title": "Privacy notice | XBD",
  "description": "How XBD Consulting LLP collects and uses personal data on xbd.co.in.",
  "alternates": {
    "canonical": "https://www.xbd.co.in/privacy"
  },
  "openGraph": {
    "type": "website",
    "siteName": "XBD · Exponential by Design",
    "title": "Privacy notice | XBD",
    "description": "How XBD Consulting LLP collects and uses personal data on xbd.co.in.",
    "url": "https://www.xbd.co.in/privacy",
    "images": [
      "https://www.xbd.co.in/og/privacy.png"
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
            <h1 className="h1">Privacy notice</h1>
            <p className="note">Last updated: [DATE OF PUBLICATION]</p>
          </div>
        </div>
      </section>
      <section className="band band--tight">
        <div className="wrap legal">
          <nav className="legal__toc" aria-label="On this page"><a href="#who">Who we are</a><a href="#collect">What we collect</a><a href="#use">Why we use it</a><a href="#share">Who we share it with</a><a href="#cookies">Cookies</a><a href="#keep">How long we keep it</a><a href="#rights">Your rights</a><a href="#children">Children</a><a href="#changes">Changes to this notice</a></nav>
          <div className="legal__body">
            <p className="draft"><strong>Draft for legal review.</strong> Prepared as a starting point under India's Digital Personal Data Protection Act, 2023. Have counsel confirm it, fill the bracketed items, and remove this note before publishing.</p>
            <h2 id="who">Who we are</h2>
            <p>This notice explains how XBD Consulting LLP ("XBD", "we") handles personal data collected through www.xbd.co.in, the REWIRE X Learning Hub and the forms on this site. XBD is the Data Fiduciary for that data. Questions or requests: <strong>anuj@xbd.co.in</strong>. Grievance Officer: [NAME, EMAIL].</p>
            <h2 id="collect">What we collect</h2>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>What</th>
                    <th>Examples</th>
                    <th>Where it comes from</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Contact and enquiry details</td>
                    <td>Name, work email, organisation, role, your message</td>
                    <td>Contact and programme enquiry forms</td>
                  </tr>
                  <tr>
                    <td>Email sign-ups</td>
                    <td>Email address, what you asked for (free lessons, free chapter, monthly letter)</td>
                    <td>Sign-up forms on the site</td>
                  </tr>
                  <tr>
                    <td>Learner and purchase details</td>
                    <td>Name, email, course purchased, progress, certificate</td>
                    <td>Graphy, which runs REWIRE X courses and checkout</td>
                  </tr>
                  <tr>
                    <td>Assessment responses</td>
                    <td>Answers to the Maturity Assessment and contact details you add</td>
                    <td>The assessment tool</td>
                  </tr>
                  <tr>
                    <td>Usage data</td>
                    <td>Pages visited, campaign tags, device and browser type</td>
                    <td>Cookies and similar technologies</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>We do not receive or store payment card details. Payments are processed by Graphy and its payment partners.</p>
            <h2 id="use">Why we use it</h2>
            <ul>
              <li>To reply to your enquiry and arrange calls you request.</li>
              <li>To send what you asked for, such as free lessons or a chapter, and, if you agreed, occasional updates.</li>
              <li>To deliver courses, certificates and support you have bought.</li>
              <li>To understand which pages and campaigns help visitors, so we can improve the site.</li>
              <li>To meet legal, tax and accounting obligations.</li>
            </ul>
            <p>We process personal data on the basis of your consent, or for a legitimate use permitted by the DPDP Act, 2023, such as completing a purchase you made.</p>
            <h2 id="share">Who we share it with</h2>
            <p>We use service providers who process data on our behalf and under our instructions:</p>
            <ul>
              <li>Vercel (website hosting)</li>
              <li>Mailchimp, by Intuit (email)</li>
              <li>Graphy (courses, checkout and learner accounts)</li>
              <li>Google (Analytics and Tag Manager)</li>
              <li>[Scheduling tool used for discovery calls]</li>
            </ul>
            <p>Some of these providers store data outside India. We do not sell personal data.</p>
            <h2 id="cookies">Cookies</h2>
            <p>The site uses a small number of cookies and browser storage items:</p>
            <ul>
              <li><strong>Essential:</strong> needed for the site to work, such as remembering your menu state.</li>
              <li><strong>Preference:</strong> your chosen currency (stored in your browser as <code>rewire-cur</code>) and campaign tags for your visit.</li>
              <li><strong>Analytics:</strong> Google Analytics, via Google Tag Manager, to measure visits and conversions.</li>
            </ul>
            <p>You can block or delete cookies in your browser settings. [If an analytics consent banner is added, describe it here.]</p>
            <h2 id="keep">How long we keep it</h2>
            <p>Enquiries: up to [24] months after our last contact. Email sign-ups: until you unsubscribe. Learner and purchase records: as long as needed to provide the course and as required by tax law. Analytics data: according to the retention setting in Google Analytics, [14] months.</p>
            <h2 id="rights">Your rights</h2>
            <p>You can ask to access, correct, update or erase your personal data, withdraw consent at any time, and nominate another person to exercise these rights on your behalf. Every marketing email has an unsubscribe link. To make a request, email <strong>anuj@xbd.co.in</strong>. If you are not satisfied with our response, you may complain to the Data Protection Board of India.</p>
            <h2 id="children">Children</h2>
            <p>This site and its programmes are intended for adults. We do not knowingly collect personal data from anyone under 18 without verifiable consent from a parent or guardian.</p>
            <h2 id="changes">Changes to this notice</h2>
            <p>We will post any changes on this page and update the date above. Significant changes will be notified by email where we hold your address.</p>
          </div>
        </div>
      </section>
    </main>
      <SiteScripts page="privacy" />
    </>
  );
}
