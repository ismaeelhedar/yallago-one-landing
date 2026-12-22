"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import styles from "./SwipeToActivate.module.css";

// Thumb travel on the 345px track: 345 − 52 (thumb) − 2 × 5 (inset) − 2 (border)
const TRAVEL_PX = 281;
const COMPLETE_AT = 0.7;

type SwipeToActivateProps = {
  /** Called once the swipe completes, e.g. to point the visitor at the store badges */
  onComplete?: () => void;
};

/**
 * Swipe (Idle → Hint loop, drag → Done) from the mobile final section.
 * In RTL the thumb starts on the right and is dragged left. Enter / Space also completes it.
 */
export default function SwipeToActivate({ onComplete }: SwipeToActivateProps) {
  const [done, setDone] = useState(false);
  const [drag, setDrag] = useState<number | null>(null); // 0…1 while dragging
  const startX = useRef(0);

  function complete() {
    setDrag(null);
    if (done) return;
    setDone(true);
    onComplete?.();
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (done) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startX.current = e.clientX;
    setDrag(0);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (drag === null) return;
    // Dragging left is progress in RTL
    const progress = Math.min(1, Math.max(0, (startX.current - e.clientX) / TRAVEL_PX));
    setDrag(progress);
  }

  function onPointerUp() {
    if (drag === null) return;
    if (drag >= COMPLETE_AT) complete();
    else setDrag(null);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      complete();
    }
  }

  const progress = done ? 1 : (drag ?? 0);
  const state = done ? styles.done : drag !== null ? styles.dragging : styles.idle;

  return (
    <div
      className={`${styles.swipe} ${state}`}
      style={{ "--p": progress } as CSSProperties}
      role="button"
      tabIndex={0}
      aria-pressed={done}
      aria-label={done ? "تم! اختر متجرك" : "اسحب لتفعيل هديتك"}
      onKeyDown={onKeyDown}
    >
      <span className={styles.fill} aria-hidden />
      <span className={styles.label} aria-hidden>
        {done ? "تم! اختر متجرك" : "اسحب لتفعيل هديتك"}
      </span>
      <div
        className={styles.thumb}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setDrag(null)}
        aria-hidden
      >
        <Image
          src={done ? "/landing/mobile/swipe-check.svg" : "/landing/mobile/swipe-arrow.svg"}
          alt=""
          width={22}
          height={22}
          draggable={false}
        />
      </div>
    </div>
  );
}
