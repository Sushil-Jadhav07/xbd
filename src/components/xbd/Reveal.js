"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Scroll reveal for the redesigned pages: section heads and cards fade up as they enter the
   viewport, siblings staggered. The classes are removed once the transition ends, so each
   element's own hover transforms and transitions from the design take over again. */
const TARGETS = [
  ".head", ".door", ".idea", ".drv", ".step", ".outcome-card", ".post", ".feed__item", ".card", ".term",
  ".chap", ".layer", ".disc", ".stat", ".tier", ".fact", ".xf__step", ".contrast__row", ".phase", ".brief",
  ".xfw__fig", ".faq__list", ".proof li", ".person > .vid", ".x-cover", ".spot__copy", ".close__copy",
  ".x-lead", ".prose", ".mod", ".fmod", ".foot__letter",
].join(",");

/* Scroll progress bar. Set from a scroll listener rather than a CSS scroll-driven animation
   (animation-timeline: scroll()), which crashed Chrome tabs on first load. */
function useProgressBar(pathname) {
  useEffect(() => {
    const bar = document.querySelector(".xbd-progress");
    if (!bar) return;
    const paint = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) + ")";
    };
    paint();
    window.addEventListener("scroll", paint, { passive: true });
    window.addEventListener("resize", paint);
    return () => {
      window.removeEventListener("scroll", paint);
      window.removeEventListener("resize", paint);
    };
  }, [pathname]);
}

export default function Reveal() {
  const pathname = usePathname();
  useProgressBar(pathname);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const els = Array.from(document.querySelectorAll(TARGETS)).filter(
      (el) => !el.parentElement.closest(TARGETS) && !el.closest("[hidden]")
    );
    const seen = new Map();
    els.forEach((el) => {
      const n = seen.get(el.parentElement) || 0;
      seen.set(el.parentElement, n + 1);
      el.style.setProperty("--rv-i", Math.min(n, 5));
      el.classList.add("rv");
    });

    const finish = (el) => {
      el.classList.remove("rv", "rv-in");
      el.style.removeProperty("--rv-i");
    };
    const timers = [];
    const pending = new Set(els);
    const show = (el) => {
      if (!pending.delete(el)) return;
      io.unobserve(el);
      el.classList.add("rv-in");
      const delay = parseFloat(el.style.getPropertyValue("--rv-i") || 0) * 90;
      timers.push(setTimeout(() => finish(el), 900 + delay));
    };
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && show(e.target)),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => io.observe(el));

    // A fast scroll or an anchor jump can carry elements past the viewport between observer
    // checks; anything that is now above the bottom of the screen is revealed regardless.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      pending.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight) show(el); });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sweep); };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      els.forEach(finish);
    };
  }, [pathname]);

  return <div className="xbd-progress" aria-hidden="true" />;
}
