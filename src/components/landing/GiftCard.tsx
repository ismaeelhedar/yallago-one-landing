"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./GiftCard.module.css";

// Confetti end points from the "Float=Pop" variant, relative to the burst origin (instance px).
// Pieces 0, 3, 6, 9 and 12 are strips; the rest are dots.
const CONFETTI = [
  { x: 220.1, y: 45.4, r: 0, c: "#ffc72b" },
  { x: 193.5, y: 119.9, r: -47, c: "#5c9eff" },
  { x: 108.6, y: 185.0, r: -94, c: "#ffffff" },
  { x: -25.1, y: 220.6, r: -141, c: "#ffe599" },
  { x: -115.4, y: 133.0, r: 172, c: "#8cccff" },
  { x: -218.4, y: 99.1, r: 125, c: "#ffc72b" },
  { x: -294.7, y: 29.5, r: 78, c: "#5c9eff" },
  { x: -316.9, y: -65.4, r: 31, c: "#ffffff" },
  { x: -168.8, y: -104.6, r: -16, c: "#ffe599" },
  { x: -96.3, y: -164.0, r: -63, c: "#8cccff" },
  { x: 22.5, y: -198.0, r: -110, c: "#ffc72b" },
  { x: 166.1, y: -191.5, r: -157, c: "#5c9eff" },
  { x: 190.5, y: -86.4, r: 156, c: "#ffffff" },
  { x: 261.3, y: -26.1, r: 109, c: "#ffe599" },
];

// Float=Pop holds 1.6s before settling back to Float=Down
const POP_HOLD_MS = 1600;

/**
 * `priority` for the instance in the mobile hero, where it is the largest image on first load.
 * `onPop` lets the hero replay the phone's story when the card is tapped.
 */
export default function GiftCard({ priority = false, onPop }: { priority?: boolean; onPop?: () => void }) {
  const [popped, setPopped] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function pop() {
    window.clearTimeout(timer.current);
    setPopped(true);
    timer.current = window.setTimeout(() => setPopped(false), POP_HOLD_MS);
    onPop?.();
  }

  return (
    <button
      type="button"
      className={`${styles.giftCard} ${popped ? styles.popped : ""}`}
      onClick={pop}
      aria-label="افتح هديتك"
    >
      <span className={styles.float}>
        <span className={styles.card}>
          <Image
            src="/landing/hero/one-card-v3.webp"
            alt=""
            width={1110}
            height={800}
            sizes="448px"
            priority={priority}
            className={styles.cardImage}
          />
          <span className={styles.patch} aria-hidden>
            <span className={styles.patchSource}>
              <Image src="/landing/hero/one-card-v3.webp" alt="" width={1110} height={800} sizes="448px" className={styles.cardImage} />
            </span>
          </span>
          <span className={styles.shine} aria-hidden>
            <span className={styles.shineBand} />
          </span>
        </span>
      </span>

      {CONFETTI.map((p, i) => (
        <span
          key={i}
          className={`${styles.confetti} ${i % 3 === 0 ? styles.strip : ""}`}
          style={{ "--x": `${p.x}em`, "--y": `${p.y}em`, "--r": `${p.r}deg`, background: p.c } as CSSProperties}
          aria-hidden
        />
      ))}

      <span className={styles.readyChip} aria-hidden>
        هديتك جاهزة!
      </span>
    </button>
  );
}
