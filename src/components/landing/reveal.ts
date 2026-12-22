import type { CSSProperties } from "react";

type RevealVariant = "up" | "scale";

/**
 * Props that mark an element to animate in when it scrolls into view (see ScrollReveal).
 * `delay` staggers siblings, e.g. cards in a row.
 */
// Runs in <head> before first paint: opt in to reveal animations (unless reduced motion),
// and back out after 3s if the app never hydrated, so content can't stay hidden.
export const REVEAL_BOOT_SCRIPT = `(function(){var d=document.documentElement;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js-reveal');setTimeout(function(){if(!window.__revealReady)d.classList.remove('js-reveal')},3000)})();`;

export function reveal(delay = 0, variant: RevealVariant = "up") {
  return {
    "data-reveal": variant,
    style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
  };
}
