"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import GiftCard from "./GiftCard";
import GiftJourney from "./GiftJourney";
import OneCardTilt from "./OneCardTilt";
import PhoneFrame from "./PhoneFrame";
import { usePlayWhenVisible, useJourney, type Stage } from "./useJourney";
import styles from "./HeroShowcase.module.css";

// The end of the gift's way: home → the card flies into the phone → «ربحت شهرًا مجانًا» → benefits → member.
const SEQUENCE: Stage[] = ["home", "gift", "benefits", "member"];
const GIFT = SEQUENCE.indexOf("gift");
const CHIPS: Partial<Record<Stage, string>> = {
  home: "هديتك جاهزة!",
  gift: "مبروك! شهرٌ مجاني",
  benefits: "خصم 10% وتوصيل مجاني",
  member: "أنت الآن عضو",
};

// Float out around the phone once the benefits are on screen
const PERKS = [
  { icon: "/landing/benefits/taxi-badge.webp", text: "خصم 10% على 10 مشاوير", short: "خصم 10% للمشاوير" },
  { icon: "/landing/benefits/food.webp", text: "توصيل مجاني لطعامك", short: "توصيل طعام مجاني" },
  { icon: "/landing/benefits/grocery-3d.webp", text: "توصيل مجاني لبقالتك", short: "توصيل بقالة مجاني" },
];

// Where the card lands: the card picture in the «ربحت شهرًا» popup, as fractions of the phone
// body (417 × 876 incl. bezel; the popup card sits at 136–264 × 316–390 on the 393 screen).
const LANDING = { x0: 148 / 417, x1: 276 / 417, y0: 328 / 876, y1: 402 / 876 };
const FLIGHT_MS = 760;
const COMEBACK_DELAY_MS = 650;
// Gives the visitor a moment to try the drag before the card does it by itself
const FIRST_STEP_MS = 1800;
// Below this the pointer counts as a click, not a drag
const DRAG_SLOP_PX = 6;

// Sparks thrown out of the phone when the gift opens
const SPARK_COLORS = ["var(--yellow-300)", "var(--brand-primary)", "var(--blue-300)", "var(--yellow-200)"];
const SPARKS = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2 + (i % 2) * 0.2;
  const distance = 170 + (i % 3) * 55;
  return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance, color: SPARK_COLORS[i % 4], round: i % 3 !== 0 };
});

/**
 * The three services circling the phone. Positions are written straight to CSS variables
 * each frame, so React doesn't re-render; a satellite passes behind the phone on the far
 * half of its orbit. `boostKey` spins them fast for a moment (the gift opening).
 */
function Orbit({ running, boostKey }: { running: boolean; boostKey: number }) {
  const itemsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const speed = useRef(1);

  useEffect(() => {
    if (boostKey > 0) speed.current = 7;
  }, [boostKey]);

  useEffect(() => {
    const place = (theta: number) =>
      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        const a = theta + (i * Math.PI * 2) / PERKS.length;
        const depth = Math.sin(a); // 1 = in front of the phone, -1 = behind it
        el.style.setProperty("--ox", Math.cos(a).toFixed(4));
        el.style.setProperty("--oy", depth.toFixed(4));
        el.style.setProperty("--s", (0.82 + depth * 0.2).toFixed(3));
        el.style.zIndex = depth > 0 ? "3" : "0";
        el.style.opacity = (0.72 + depth * 0.28).toFixed(3);
      });

    let theta = 0.6;
    if (!running) {
      place(theta);
      return;
    }
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const dt = Math.min(64, now - last);
      last = now;
      speed.current += (1 - speed.current) * Math.min(1, dt / 700);
      theta += dt * 0.00042 * speed.current;
      place(theta);
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running]);

  return (
    <div className={styles.orbit} aria-hidden>
      {PERKS.map((perk, i) => (
        <span
          key={perk.icon}
          ref={(el) => {
            itemsRef.current[i] = el;
          }}
          className={styles.satellite}
        >
          <Image src={perk.icon} alt="" width={44} height={44} />
        </span>
      ))}
    </div>
  );
}

export default function HeroShowcase({ variant }: { variant: "desktop" | "mobile" }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  // The card is on its way back after landing: ignore it until it is in place
  const returning = useRef(false);
  const [dragging, setDragging] = useState(false);
  const [flying, setFlying] = useState(false);
  const [overPhone, setOverPhone] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);
  const [touched, setTouched] = useState(false);
  const [reduced, setReduced] = useState(false);
  const visible = usePlayWhenVisible(rootRef);
  const { stage, index, round, goTo } = useJourney(SEQUENCE, visible && !dragging && !flying, {
    firstDelay: FIRST_STEP_MS,
    stillIndex: GIFT,
    // On its own, the card flies in after a moment; the gift opens when it lands
    leadIn: { from: "home", ms: 0, takeover: true, onStart: () => flyIntoPhone() },
  });

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // The card reached the phone: sparks, the orbit spins up, the gift opens
  function land() {
    setBurstKey((k) => k + 1);
    goTo(GIFT);
  }

  /**
   * The card flies into the phone and shrinks onto the card picture in the gift popup,
   * then comes back to its place from below.
   */
  function flyIntoPhone() {
    const slot = cardRef.current;
    const card = slot?.querySelector("img")?.getBoundingClientRect();
    const phone = phoneRef.current?.getBoundingClientRect();
    if (returning.current) return;
    if (!slot || !card || !phone || reduced || flying) {
      land();
      return;
    }
    const box = slot.getBoundingClientRect();
    const cx = card.left + card.width / 2;
    const cy = card.top + card.height / 2;
    const tx = phone.left + ((LANDING.x0 + LANDING.x1) / 2) * phone.width;
    const ty = phone.top + ((LANDING.y0 + LANDING.y1) / 2) * phone.height;
    const scale = ((LANDING.x1 - LANDING.x0) * phone.width) / card.width;
    const [dx, dy] = [tx - cx, ty - cy];

    setFlying(true);
    slot.style.transformOrigin = `${cx - box.left}px ${cy - box.top}px`;
    const flight = slot.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 70}px) scale(${(1 + scale) / 1.8}) rotate(-10deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(6deg)`, opacity: 1, offset: 0.86 },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale * 0.85}) rotate(6deg)`, opacity: 0 },
      ],
      { duration: FLIGHT_MS, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "forwards" },
    );
    flight.onfinish = () => {
      land();
      // The journey carries on now; the card's comeback plays on top of it
      setFlying(false);
      returning.current = true;
      slot.style.setProperty("--dx", "0px");
      slot.style.setProperty("--dy", "0px");
      flight.cancel();
      const back = slot.animate(
        [
          { transform: "translateY(70px) scale(0.85)", opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 700, delay: COMEBACK_DELAY_MS, easing: "cubic-bezier(0.34, 1.4, 0.64, 1)", fill: "backwards" },
      );
      back.onfinish = () => {
        returning.current = false;
      };
    };
  }

  function activate() {
    setTouched(true);
    flyIntoPhone();
  }

  // Tapping the screen ripples where the finger landed and moves the app on
  function advancePhone(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    // Screen px of the 393 × 852 display inside the 12px bezel
    const x = ((event.clientX - rect.left) / rect.width) * 417 - 12;
    const y = ((event.clientY - rect.top) / rect.height) * 876 - 12;
    setRipple((r) => ({ x, y, key: (r?.key ?? 0) + 1 }));
    setTouched(true);
    goTo((index + 1) % SEQUENCE.length);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  }

  // ── Drag the card onto the phone ──
  function cardOverPhone() {
    const card = cardRef.current?.querySelector("img")?.getBoundingClientRect();
    const phone = phoneRef.current?.getBoundingClientRect();
    if (!card || !phone) return false;
    const cx = card.left + card.width / 2;
    const cy = card.top + card.height / 2;
    return cx > phone.left - 40 && cx < phone.right + 40 && cy > phone.top && cy < phone.bottom;
  }

  function handleCardDown(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || flying || returning.current) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handleCardMove(event: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    const dy = event.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < DRAG_SLOP_PX) return;
    if (!d.moved) {
      d.moved = true;
      setDragging(true);
    }
    event.currentTarget.style.setProperty("--dx", `${dx}px`);
    event.currentTarget.style.setProperty("--dy", `${dy}px`);
    setOverPhone(cardOverPhone());
  }

  function handleCardUp(event: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    const dropped = d.moved && cardOverPhone();
    const slot = event.currentTarget;
    setDragging(false);
    setOverPhone(false);
    if (!d.moved || dropped) {
      // Flies on from where it was let go
      activate();
      return;
    }
    // Once the drag class (no transition) is gone, so the card springs back instead of jumping
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        slot.style.setProperty("--dx", "0px");
        slot.style.setProperty("--dy", "0px");
      }),
    );
  }

  // The phone turns toward the pointer; the card tilts on its own
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const root = rootRef.current;
    if (!root || event.pointerType === "touch") return;
    const rect = root.getBoundingClientRect();
    root.style.setProperty("--px", (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
    root.style.setProperty("--py", (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
  }

  function handlePointerLeave() {
    rootRef.current?.style.setProperty("--px", "0");
    rootRef.current?.style.setProperty("--py", "0");
  }

  const showPerks = stage === "benefits" || stage === "member";
  const cardSlotClass = [styles.cardSlot, dragging && styles.dragging, flying && styles.flying].filter(Boolean).join(" ");

  return (
    <div
      ref={rootRef}
      className={`${styles.showcase} ${styles[variant]} ${overPhone ? styles.overPhone : ""}`}
      data-stage={stage}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={styles.phoneSlot}>
        <span className={styles.phoneGlow} aria-hidden />
        {variant === "desktop" && <Orbit running={visible && !reduced} boostKey={burstKey} />}
        {burstKey > 0 && (
          <span key={burstKey} className={styles.burst} aria-hidden>
            <span className={styles.ring} />
            <span className={`${styles.ring} ${styles.ringLate}`} />
            {SPARKS.map((s, i) => (
              <span
                key={i}
                className={`${styles.spark} ${s.round ? styles.sparkRound : ""}`}
                style={{ "--x": `${s.x}px`, "--y": `${s.y}px`, background: s.color } as CSSProperties}
              />
            ))}
          </span>
        )}
        <button ref={phoneRef} type="button" className={styles.phonePose} onClick={advancePhone} aria-label="التالي في التطبيق">
          <PhoneFrame label="تطبيق YallaGo! يعرض هدية الشهر المجاني">
            <GiftJourney stage={stage} runKey={round} eager />
            {ripple && (
              <span key={ripple.key} className={styles.screenRipple} style={{ left: `${ripple.x}em`, top: `${ripple.y}em` }} />
            )}
          </PhoneFrame>
        </button>
      </div>

      <ul className={`${styles.perks} ${showPerks ? styles.perksShown : ""}`} aria-hidden>
        {PERKS.map((perk) => (
          <li key={perk.text} className={styles.perk}>
            <Image src={perk.icon} alt="" width={28} height={28} />
            {variant === "mobile" ? perk.short : perk.text}
          </li>
        ))}
      </ul>

      {variant === "desktop" && (
        <>
          <div
            ref={cardRef}
            className={cardSlotClass}
            role="button"
            tabIndex={0}
            aria-label="فعّل الهدية على الهاتف"
            onPointerDown={handleCardDown}
            onPointerMove={handleCardMove}
            onPointerUp={handleCardUp}
            onPointerCancel={handleCardUp}
            onKeyDown={handleKeyDown}
          >
            <OneCardTilt chip={CHIPS[stage]} className={styles.card} />
          </div>

          {/* Until the visitor has tried it */}
          {!touched && stage === "home" && (
            <p className={styles.dragHint} aria-hidden>
              {/* Lucide arrow-right: toward the phone */}
              <svg className={styles.dragArrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
              اسحب البطاقة إلى الهاتف
            </p>
          )}
        </>
      )}

      {variant === "mobile" && (
        <>
          <div ref={cardRef} className={cardSlotClass}>
            <div className={styles.giftIn}>
              <GiftCard priority onPop={activate} />
            </div>
          </div>
          {!touched && !showPerks && (
            <p className={styles.tapHint} aria-hidden>
              المس البطاقة لتفتح هديتك
              {/* Lucide arrow-down: toward the card */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14" />
                <path d="m19 12-7 7-7-7" />
              </svg>
            </p>
          )}
        </>
      )}
    </div>
  );
}
