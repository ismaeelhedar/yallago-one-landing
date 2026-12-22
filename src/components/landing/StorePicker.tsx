"use client";

import { useEffect, useRef, useState } from "react";
import { PICK_STORE_EVENT } from "@/config/links";
import StoreBadges from "./StoreBadges";
import styles from "./StorePicker.module.css";

/**
 * Store badges that pulse twice whenever something asks the visitor to pick a store
 * (a CTA on desktop, or a completed swipe on mobile). Only the visible instance reacts.
 */
export default function StorePicker() {
  const ref = useRef<HTMLDivElement>(null);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    let timer = 0;
    function onPick() {
      const el = ref.current;
      if (!el || el.offsetParent === null) return; // hidden copy (desktop vs. mobile)
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      // Let the scroll mostly land before pulsing
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setPulse((n) => n + 1), 450);
    }
    window.addEventListener(PICK_STORE_EVENT, onPick);
    return () => {
      window.removeEventListener(PICK_STORE_EVENT, onPick);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={ref} key={pulse} className={`${styles.picker} ${pulse ? styles.pulse : ""}`}>
      <StoreBadges />
    </div>
  );
}
