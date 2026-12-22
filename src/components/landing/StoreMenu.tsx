"use client";

import { useEffect, useId, useRef, useState } from "react";
import StoreBadges from "./StoreBadges";
import StoreQr from "./StoreQr";
import styles from "./StoreMenu.module.css";

/** «حمّل التطبيق» in the header: opens a small panel to pick the store. */
export default function StoreMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // Closes on a click outside or Escape (focus goes back to the button)
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        ref={buttonRef}
        type="button"
        className={className}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
      >
        حمّل التطبيق
        {/* Lucide chevron-down */}
        <svg className={styles.chevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div id={panelId} className={styles.panel} data-open={open || undefined} hidden={!open}>
        <p className={styles.title}>اختر متجرك</p>
        <p className={styles.note}>وفعّل هديتك خلال دقيقة</p>
        <StoreBadges className={styles.badges} />
        {/* Desktop: the phone is in the visitor's other hand */}
        <div className={`${styles.qrBlock} desktop-only`}>
          <span className={styles.or}>أو صوّر الرمز بكاميرا موبايلك</span>
          <StoreQr size={120} />
        </div>
      </div>
    </div>
  );
}
