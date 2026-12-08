import Link from "next/link";
import SiteScripts from "@/components/xbd/SiteScripts";

export const metadata = {
  "title": "Contact XBD | Anuj Pandey",
  "description": "Book a discovery call, ask about REWIRE X, or invite Anuj Pandey to speak. XBD replies within one business day.",
  "alternates": {
    "canonical": "https://www.xbd.co.in/contact"
  },
  "openGraph": {
    "type": "website",
    "siteName": "XBD · Exponential by Design",
    "title": "Contact XBD | Anuj Pandey",
    "description": "Book a discovery call, ask about REWIRE X, or invite Anuj Pandey to speak. XBD replies within one business day.",
    "url": "https://www.xbd.co.in/contact",
    "images": [
      "https://www.xbd.co.in/og/contact.png"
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
            <p className="eyebrow">Contact</p>
            <h1 className="h1">Start a conversation.</h1>
            <p className="x-hero__sub">Tell us what you are working on. Every enquiry is read by the XBD team and answered within one business day.</p>
          </div>
        </div>
      </section>
      <section className="band band--tight">
        <div className="wrap">
          <div className="cards"><a className="card" data-url="bookCall" href="https://xbdconsulting.zohobookings.in/358162000000389048/#/358162000000389048?booknow=true" data-track="contact-call">
              <span className="card__k">Leadership teams</span>
              <p className="card__t">Rewire your organisation</p>
              <p className="card__d">A 30-minute discovery call on REWIRE X for Organisations, advisory or a leadership briefing.</p>
              <span className="card__go">Book a discovery call →</span>
            </a> <div className="card">
              <span className="card__k">Learners</span>
              <p className="card__t">REWIRE X questions</p>
              <p className="card__d">Enrolment, access and certificates for REWIRE X modules.</p>
              <a className="foot__mail" href="mailto:rewirex@xbd.co.in" style={{ color: "var(--ink)", marginTop: "auto" }}>rewirex@xbd.co.in</a>
            </div> <a className="card" href="#enquire">
              <span className="card__k">Speaking &amp; press</span>
              <p className="card__t">Keynotes, media and partnerships</p>
              <p className="card__d">Event invitations, interviews and partnership proposals.</p>
              <span className="card__go">Use the form ↓</span>
            </a></div>
        </div>
      </section>
      <section className="band band--alt" id="enquire">
        <div className="wrap close" style={{ alignItems: "start" }}>
          <div className="close__copy">
            <p className="eyebrow">Write to us</p>
            <h2 className="h2">Send an enquiry.</h2>
            <div className="prose">
              <p>
                <strong>Email</strong>
                <br />
                <span className="foot__mail" style={{ color: "var(--ink)" }}>anuj@xbd.co.in</span>
              </p>
              <p><strong>Hours</strong><br />Monday to Friday, 9:00 to 19:00 IST</p>
              <p><strong>Where we work</strong><br />Based in India, working with leadership teams worldwide, on site and virtually.</p>
            </div>
          </div>
          <form className="form" data-enquiry="" data-endpoint="https://pfhbikkeyphmbmybfbuh.supabase.co/functions/v1/save" noValidate>
            <input type="hidden" name="page" defaultValue="contact" />
            <div className="sr" aria-hidden="true">
              <label htmlFor="f-hp">Leave empty</label>
              <input id="f-hp" name="xbd_trap" type="text" tabIndex="-1" autoComplete="off" data-lpignore="true" data-1p-ignore="" />
            </div>
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input id="f-name" name="name" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="f-email">Work email</label>
              <input id="f-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="f-org">Organisation <span>(optional)</span></label>
              <input id="f-org" name="organisation" autoComplete="organization" />
            </div>
            <div className="field">
              <label htmlFor="f-role">Role <span>(optional)</span></label>
              <input id="f-role" name="role" autoComplete="organization-title" />
            </div>
            <div className="field">
              <label htmlFor="f-topic">What is this about?</label>
              <select id="f-topic" name="topic" defaultValue="general">
                <option value="organisations">REWIRE X for Organisations</option>
                <option value="keynote">Keynote or leadership briefing</option>
                <option value="advisory">Advisory</option>
                <option value="learner">A REWIRE X learner question</option>
                <option value="press">Press or partnership</option>
                <option value="general">Something else</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="f-size">Leadership team size <span>(optional)</span></label>
              <select id="f-size" name="size">
                <option value="">Choose</option>
                <option>Under 10</option>
                <option>10–25</option>
                <option>25–50</option>
                <option>50+</option>
              </select>
            </div>
            <div className="field field--full">
              <label htmlFor="f-msg">What would you like to change?</label>
              <textarea id="f-msg" name="message" required />
            </div>
            <label className="check" htmlFor="f-consent">
              <input id="f-consent" type="checkbox" name="consent" defaultValue="yes" required />
              <span>XBD may use these details to reply to my enquiry, as set out in the <Link href="/privacy/">privacy notice</Link>.</span>
            </label>
            <label className="check" htmlFor="f-mkt">
              <input id="f-mkt" type="checkbox" name="marketing" defaultValue="yes" />
              <span>Also send me occasional insights from XBD. <span style={{ color: "var(--ink-3)" }}>(optional)</span></span>
            </label>
            <div className="form__foot">
              <button className="btn btn--navy" type="submit">Send enquiry</button>
              <p className="form__msg" role="status" aria-live="polite">We reply within one business day.</p>
            </div>
          </form>
        </div>
      </section>
    </main>
      <SiteScripts page="contact" />
    </>
  );
}
