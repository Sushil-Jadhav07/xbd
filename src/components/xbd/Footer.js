import Link from "next/link";
import Brand from "./Brand";
import { SOCIAL, URLS } from "./links";

const COLUMNS = [
  {
    title: "Learn",
    links: [
      { href: "/book/", label: "Exponential by Design, the book" },
      { href: "/learning-hub/", label: "REWIRE X Learning Hub" },
      { href: "/learning-hub/the-exponential-shift/", label: "Module 1 · The Exponential Shift" },
      { href: "/learning-hub/hyper-convergence/", label: "Module 2 · Hyper-Convergence" },
      { href: "/courses/the-exponential-shift/#content", label: "Free lessons" },
    ],
  },
  {
    title: "For organisations",
    links: [
      { href: "/organisations/", label: "REWIRE X for Organisations" },
      { href: URLS.assessment, label: "Maturity Assessment", url: "assessment" },
      { href: "/about-anuj/#speaking", label: "Keynotes and briefings" },
      { href: URLS.bookCall, label: "Book a discovery call", url: "bookCall" },
    ],
  },
  {
    title: "XBD",
    links: [
      { href: "/about-anuj/", label: "About Anuj Pandey" },
      { href: "/insights/", label: "Insights" },
      { href: "/contact/", label: "Contact" },
    ],
  },
];

function FooterLink({ href, label, url }) {
  if (/^https?:/.test(href)) return <a data-url={url} href={href}>{label}</a>;
  return <Link href={href}>{label}</Link>;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot__letter">
          <div className="foot__letter-copy">
            <p className="foot__letter-k">The newsletter</p>
            <p className="foot__letter-t">The Exponential Newsletter</p>
            <p className="foot__letter-d">One idea on designing exponential growth, once a month. New long-form thinking, the frameworks behind it, and first access to REWIRE X.</p>
          </div>
          <form className="lead x-lead foot__form" data-source="newsletter-footer" data-module="letter" data-detail="" noValidate>
            <label className="lead-label sr" htmlFor="lead-newsletter-footer">Email address</label>
            <div className="lead-row">
              <input id="lead-newsletter-footer" type="email" name="email" autoComplete="email" placeholder="you@company.com" required />
              <button type="submit">Subscribe</button>
            </div>
            <p className="lead-note">Monthly. No spam; unsubscribe any time. <Link href="/privacy/">Privacy</Link></p>
          </form>
        </div>
        <div className="foot__grid">
          <div className="foot__brand">
            <Brand className="brand--foot" />
            <p className="foot__line">Exponential growth is a design problem.</p>
            <p className="foot__mail">anuj@xbd.co.in</p>
            <ul className="social">
              {SOCIAL.map((s) => (
                <li key={s.label}><a href={s.href} aria-label={s.label} rel="noopener">{s.text}</a></li>
              ))}
            </ul>
          </div>
          {COLUMNS.map((col) => (
            <div className="foot__col" key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}><FooterLink {...l} /></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="foot__base">
          <p>© {new Date().getFullYear()} XBD Consulting LLP. All rights reserved.</p>
          <nav aria-label="Legal">
            <Link href="/privacy/">Privacy</Link>
            <Link href="/terms/">Terms</Link>
            <Link href="/privacy/#cookies">Cookies</Link>
            <a href="/privacy/#cookies" data-cookie-settings="">Cookie settings</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
