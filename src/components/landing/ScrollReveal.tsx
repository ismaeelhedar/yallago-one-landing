"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __revealReady?: boolean;
  }
}

/**
 * Marks every [data-reveal] element with `data-revealed` the first time it scrolls into view.
 * An attribute rather than a class: React rewrites `className` whenever a component re-renders
 * (an FAQ item opening), which would wipe a class and hide the element again.
 * The hidden start state only applies under html.js-reveal, which REVEAL_BOOT_SCRIPT (reveal.ts) sets
 * before first paint, so the page stays fully visible without JS or with reduced motion.
 */
export default function ScrollReveal() {
  useEffect(() => {
    window.__revealReady = true;
    const root = document.documentElement;
    if (!root.classList.contains("js-reveal")) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
