"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { OFFER } from "@/config/offer";
import { STAGE_MS, type Stage } from "./useJourney";
import styles from "./GiftJourney.module.css";

const SIZES = "(max-width: 1023px) 220px, 300px";

// Screen groups, in the order the app pushes them
const GROUP: Record<Stage, number> = { signup: 0, otp: 1, home: 2, gift: 2, benefits: 2, member: 2 };

// Sign-up keypad (O3.01): key centres in screen px
const PHONE_NUMBER = "994556634";
const KEY_X = [78, 197, 316]; // columns from the left: 3-6-9, 2-5-8-0, 1-4-7
const KEY_Y = [446, 511, 576, 641];
function keyCentre(digit: string): [number, number] {
  const d = Number(digit);
  if (d === 0) return [KEY_X[1], KEY_Y[3]];
  return [KEY_X[2 - ((d - 1) % 3)], KEY_Y[Math.floor((d - 1) / 3)]];
}

// OTP (O3.02): four boxes, filled left to right
const CODE = "4827";
const BOX_X = [66, 154.5, 243, 331.5];

// Taps on each screen's main button, just before the next screen
const TAPS: Partial<Record<Stage, [number, number]>> = {
  signup: [193, 740],
  gift: [196, 590],
  benefits: [196, 636],
};
const TAP_LEAD_MS = 480;

// Once a member, the services tiles carry their perk, as in the live app: x is the tile's centre
const PERK_BADGES = [
  { x: 345, text: `خصم ${OFFER.taxiDiscount * 100}%` },
  { x: 246, text: "توصيل مجاني" },
  { x: 147, text: "توصيل مجاني" },
];

// Confetti burst from the gift popup's card
const CONFETTI = [
  [-150, -120, "var(--yellow-300)"],
  [-110, -170, "var(--blue-300)"],
  [-40, -190, "var(--c-white)"],
  [30, -185, "var(--yellow-200)"],
  [100, -160, "var(--blue-200)"],
  [150, -110, "var(--yellow-300)"],
  [-170, -40, "var(--c-white)"],
  [170, -50, "var(--blue-300)"],
  [-120, 40, "var(--yellow-200)"],
  [120, 30, "var(--c-white)"],
] as const;

/** Counts 0 → `count` every `every` ms after `delay`, while `active`; restarts with `runKey`. */
function useTicker(active: boolean, runKey: number, count: number, every: number, delay: number) {
  const [n, setN] = useState(0);

  useEffect(() => {
    setN(0);
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(count);
      return;
    }
    let i = 0;
    let timer = window.setTimeout(function tick() {
      i += 1;
      setN(i);
      if (i < count) timer = window.setTimeout(tick, every);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [active, runKey, count, every, delay]);

  return n;
}

function Shot({ name, width = 786, height = 1704, className, eager }: { name: string; width?: number; height?: number; className?: string; eager?: boolean }) {
  return (
    <Image
      src={`/landing/app/${name}.webp`}
      alt=""
      width={width}
      height={height}
      sizes={SIZES}
      loading={eager ? "eager" : undefined}
      className={className}
    />
  );
}

function Touch({ at, delay = 0 }: { at: [number, number]; delay?: number }) {
  return (
    <span
      className={styles.touch}
      style={{ left: `${at[0]}em`, top: `${at[1]}em`, animationDelay: `${delay}ms` } as CSSProperties}
    />
  );
}

/** `eager` for the hero, where the phone is on screen from the first paint */
export default function GiftJourney({ stage, runKey, eager = false }: { stage: Stage; runKey: number; eager?: boolean }) {
  const group = GROUP[stage];
  const typed = useTicker(stage === "signup", runKey, PHONE_NUMBER.length, 110, 250);
  const entered = useTicker(stage === "otp", runKey, CODE.length, 170, 650);
  const run = `${stage}-${runKey}`;
  const tap = TAPS[stage];

  const screenClass = (i: number) => `${styles.screen} ${i === group ? styles.active : i < group ? styles.past : ""}`;
  const number = PHONE_NUMBER.slice(0, typed).replace(/^(\d{3})(\d{1,3})/, "$1 $2").replace(/^(\d{3} \d{3})(\d)/, "$1 $2");

  return (
    <div className={styles.journey} data-stage={stage}>
      {/* 1 · Phone number, typed on the keypad */}
      <div className={screenClass(0)}>
        <Shot name="signup-v2" className={styles.fill} />
        <p className={styles.number}>
          <bdi dir="ltr">{number}</bdi>
          <span className={styles.caret} />
        </p>
        {typed > 0 && <span key={`${run}-${typed}`} className={styles.keyFlash} style={keyStyle(PHONE_NUMBER[typed - 1])} />}
      </div>

      {/* 2 · Code over WhatsApp */}
      <div className={screenClass(1)}>
        <Shot name="otp" className={styles.fill} />
        {CODE.split("").map((digit, i) => (
          <span key={i} className={`${styles.otpDigit} ${i < entered ? styles.filled : ""}`} style={{ left: `calc(${BOX_X[i]} * var(--p))` }}>
            {i < entered ? digit : ""}
          </span>
        ))}
        {entered < CODE.length && <span className={styles.otpFocus} style={{ left: `${BOX_X[entered]}em` }} />}
        {stage === "otp" && (
          <div key={run} className={styles.notification}>
            <span className={styles.notificationIcon}>
              {/* Lucide message-circle */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
            </span>
            <span className={styles.notificationText}>
              <span className={styles.notificationTitle}>
                واتساب <span className={styles.notificationTime}>الآن</span>
              </span>
              <span>
                رمز التحقق من <bdi dir="ltr">YallaGo!</bdi>: <bdi dir="ltr">{CODE}</bdi>
              </span>
            </span>
          </div>
        )}
      </div>

      {/* 3 · Home, where the gift is waiting (v2: the YallaGo! One tab bar from Figma) */}
      <div className={screenClass(2)}>
        <Shot name="home-v2" className={styles.fill} eager={eager} />
        <Shot name="home-member-v2" className={`${styles.fill} ${styles.member}`} eager={eager} />
        {stage === "member" && <span key={run} className={styles.memberShine} />}
        {stage === "member" &&
          PERK_BADGES.map((badge, i) => (
            <span
              key={`${run}-${i}`}
              className={styles.perkBadge}
              style={{ left: `calc(${badge.x} * var(--p))`, animationDelay: `${350 + i * 160}ms` }}
            >
              {badge.text}
            </span>
          ))}
        <Shot name="home-dim-v2" className={`${styles.fill} ${styles.scrim}`} eager={eager} />
        <div className={`${styles.popup} ${styles.popupGift}`}>
          <Shot name="popup-gift" width={698} height={721} className={styles.popupImage} eager={eager} />
        </div>
        <div className={`${styles.popup} ${styles.popupBenefits}`}>
          <Shot name="popup-perks" width={698} height={909} className={styles.popupImage} eager={eager} />
          {/* The design's rows promise every ride and every order; written over with the plan's limits */}
          <p className={`${styles.perkRow} ${styles.perkRowTaxi}`}>
            <span className={styles.perkRowTitle}>
              خصم {OFFER.taxiDiscount * 100}% على {OFFER.ridesPerMonth} رحلات تكسي
            </span>
            <span className={styles.perkRowBody}>حتى {OFFER.maxRideSaving} ل.س للرحلة، يُطبَّق تلقائيًا</span>
          </p>
          <p className={`${styles.perkRow} ${styles.perkRowFood}`}>
            <span className={styles.perkRowBody}>{OFFER.foodDeliveries} توصيلات مجانية خلال الشهر</span>
          </p>
          <p className={`${styles.perkRow} ${styles.perkRowGrocery}`}>
            <span className={styles.perkRowBody}>{OFFER.groceryDeliveries} توصيلات مجانية خلال الشهر</span>
          </p>
        </div>
        {stage === "gift" && (
          <span key={run} className={styles.confetti}>
            {CONFETTI.map(([x, y, c], i) => (
              <span key={i} style={{ "--x": `${x}em`, "--y": `${y}em`, background: c } as CSSProperties} />
            ))}
          </span>
        )}
      </div>

      {tap && <Touch key={run} at={tap} delay={STAGE_MS[stage] - TAP_LEAD_MS} />}
      {stage === "signup" && typed > 0 && <Touch key={`${run}-k${typed}`} at={keyCentre(PHONE_NUMBER[typed - 1])} />}
    </div>
  );
}

function keyStyle(digit: string): CSSProperties {
  const [x, y] = keyCentre(digit);
  return { left: `${x}em`, top: `${y}em` };
}
