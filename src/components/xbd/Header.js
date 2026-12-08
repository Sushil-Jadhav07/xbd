"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Brand from "./Brand";
import { URLS } from "./links";

const NAV = [
  { href: "/x-framework/", label: "X-Framework" },
  { href: "/book/", label: "Book" },
  { href: "/learning-hub/", label: <>REWIRE <i>X</i></>, className: "nav__rx" },
  { href: "/organisations/", label: "For Organisations" },
  { href: "/insights/", label: "Insights" },
  { href: "/about-anuj/", label: "About" },
];

const MOBILE = "(max-width: 1180px)";

export default function Header() {
  const pathname = (usePathname() || "/").replace(/\/$/, "") || "/";
  // Desktop renders the nav open; the media query below closes it on small screens.
  const [open, setOpen] = useState(true);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const sync = () => {
      setMobile(mq.matches);
      setOpen(!mq.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!mobile) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.querySelector(".nav-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobile]);

  // Close the mobile menu after navigating.
  useEffect(() => {
    if (window.matchMedia(MOBILE).matches) setOpen(false);
  }, [pathname]);

  const isCurrent = (rawHref) => {
    const href = rawHref.replace(/\/$/, "") || "/"; // hrefs end in "/" (trailingSlash); pathname here does not
    return pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
  };

  return (
    <header className="site-header">
      <div className="wrap">
        <Brand label="XBD, Exponential by Design: home" />
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={mobile && open ? "true" : "false"}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="nav-toggle__bars"><span /></span>Menu
        </button>
        <nav className="nav" id="site-nav" aria-label="Primary" data-open={open ? "true" : "false"}>
          <ul className="nav__list">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link className={item.className} href={item.href} aria-current={isCurrent(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a className="btn btn--gold btn--sm" data-url="assessment" data-track="header-assessment" href={URLS.assessment}>
            Take the assessment
          </a>
        </nav>
      </div>
    </header>
  );
}
