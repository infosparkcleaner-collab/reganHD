"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)"; // matches --ease-out-soft in globals.css

/**
 * Fades [data-reveal] elements in as they enter the viewport. Mounted once in the layout.
 * Uses the Web Animations API (fill: forwards) instead of adding a class or attribute: the page
 * segment can hydrate after this effect runs, and any DOM attribute change would be a hydration mismatch.
 */
export function RevealObserver() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const done = new WeakSet<Element>();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || done.has(e.target)) continue;
          done.add(e.target);
          io.unobserve(e.target);
          if (reduce) continue; // CSS already shows it
          const delay = parseFloat(getComputedStyle(e.target).getPropertyValue("--d")) || 0;
          e.target.animate(
            [
              { opacity: 0, transform: "translateY(16px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 560, delay, easing: EASE, fill: "forwards" },
          );
        }
      },
      { threshold: 0.15 },
    );
    const scan = () =>
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        if (!done.has(el)) io.observe(el);
      });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
