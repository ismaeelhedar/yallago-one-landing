"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";
import { goToStore } from "@/config/links";
import styles from "./CtaButton.module.css";

type CtaButtonProps = {
  children?: string;
  className?: string;
  /** Leans a few px toward the cursor (desktop hero) */
  magnetic?: boolean;
  /** "light" on blue backgrounds (the final banner) */
  tone?: "brand" | "light";
};

const MAGNET_PULL = 0.25;
const MAGNET_MAX_PX = 8;

/**
 * "cta" component in the yallago.net button style, with a glow that pulses on (Glow=Off ⇄ Glow=On in Figma).
 * On a phone it opens that phone's store; otherwise it brings the store badges into view
 * and makes them pulse. Without JS it is a plain link to the download section.
 */
export default function CtaButton({ children = "فعّل هديتك الآن", className, magnetic = false, tone = "brand" }: CtaButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  function onClick(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    goToStore();
  }

  function onPointerMove(e: PointerEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!magnetic || !el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    const clamp = (v: number) => Math.max(-MAGNET_MAX_PX, Math.min(MAGNET_MAX_PX, v));
    el.style.setProperty("--mx", `${clamp((e.clientX - rect.left - rect.width / 2) * MAGNET_PULL)}px`);
    el.style.setProperty("--my", `${clamp((e.clientY - rect.top - rect.height / 2) * MAGNET_PULL)}px`);
  }

  function onPointerLeave() {
    ref.current?.style.setProperty("--mx", "0px");
    ref.current?.style.setProperty("--my", "0px");
  }

  return (
    <a
      ref={ref}
      href="#download"
      className={`${styles.cta} ${tone === "light" ? styles.light : ""} ${className ?? ""}`}
      onClick={onClick}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
      <span className={styles.icon} aria-hidden>
        {/* Lucide arrow-left: forward in RTL */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 19-7-7 7-7" />
          <path d="M19 12H5" />
        </svg>
      </span>
    </a>
  );
}
