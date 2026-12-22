"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import GiftJourney from "./GiftJourney";
import PhoneFrame from "./PhoneFrame";
import { reveal } from "./reveal";
import { STAGE_MS, usePlayWhenVisible, useJourney, type Stage } from "./useJourney";
import section from "./section.module.css";
import styles from "./Steps.module.css";

const STEPS = [
  { n: "01", title: "سجّل برقم هاتفك", body: "حمّل التطبيق وأدخل الرقم نفسه الذي وصلتك عليه رسالتنا." },
  { n: "02", title: "أكّد بالرمز", body: "يصلك رمزٌ من 4 أرقام عبر واتساب خلال ثوانٍ." },
  { n: "03", title: "افتح هديتك", body: "تنتظرك هديتك فور دخولك: شهرٌ كامل من YallaGo! One، مفعّلٌ تلقائيًا." },
  { n: "04", title: "ابدأ التوفير", body: "خصمٌ على مشاويرك وتوصيلٌ مجاني لطلباتك، من أول طلب." },
];

// Every screen of the way, tagged with the step it illustrates
const SEQUENCE: Stage[] = ["signup", "otp", "home", "gift", "benefits", "member"];
const STEP_OF = [0, 1, 2, 2, 3, 3];
const firstIndexOf = (step: number) => STEP_OF.indexOf(step);
const stepMs = (step: number) => SEQUENCE.reduce((ms, stage, i) => (STEP_OF[i] === step ? ms + STAGE_MS[stage] : ms), 0);

export default function Steps() {
  const stageRef = useRef<HTMLDivElement>(null);
  const playing = usePlayWhenVisible(stageRef, 0.4);
  const { stage, index, round, goTo } = useJourney(SEQUENCE, playing);
  const active = STEP_OF[index];

  // Tapping the phone moves on to the next step
  function next() {
    goTo(firstIndexOf((active + 1) % STEPS.length));
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = stageRef.current;
    if (!el || event.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--px", (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--py", (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
  }

  function handlePointerLeave() {
    stageRef.current?.style.setProperty("--px", "0");
    stageRef.current?.style.setProperty("--py", "0");
  }

  return (
    <section id="steps" className={`${section.section} ${section.sheet} ${styles.steps}`}>
      <div className={section.header}>
        <div className={section.titleBlock} {...reveal()}>
          <p className={section.eyebrow}>كيف تصلك هديتك؟</p>
          <h2 className={section.title}>
            4 خطوات. <br className="mobile-only" />
            دقيقة واحدة.
          </h2>
        </div>
        <p className={`${section.lead} desktop-only`} {...reveal(120)}>
          لا استمارات ولا بطاقات دفع. رقم هاتفك يكفي، وهديتك تنتظرك داخل التطبيق.
        </p>
      </div>

      <div className={styles.layout}>
        <ol className={styles.list}>
          {STEPS.map((step, i) => (
            <li key={step.n} {...reveal(i * 90)}>
              <button
                type="button"
                className={`${styles.step} ${i === active ? styles.active : ""}`}
                aria-current={i === active ? "step" : undefined}
                onClick={() => goTo(firstIndexOf(i))}
              >
                <span className={styles.number}>{step.n}</span>
                <span className={styles.text}>
                  <span className={styles.title}>{step.title}</span>
                  <span className={styles.body}>{step.body}</span>
                </span>
                {/* Fills over the step's screens; re-keyed so it restarts on every change */}
                {i === active && playing && (
                  <span
                    key={`${active}-${round}`}
                    className={styles.progress}
                    style={{ "--step-ms": `${stepMs(i)}ms` } as CSSProperties}
                    aria-hidden
                  />
                )}
              </button>
            </li>
          ))}
        </ol>

        <div
          ref={stageRef}
          className={styles.stage}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          {...reveal(150, "scale")}
        >
          {/* Mobile: the steps as numbers above the phone, so they stay in view with it */}
          <div className={`${styles.dots} mobile-only`}>
            {STEPS.map((step, i) => (
              <button
                key={step.n}
                type="button"
                className={`${styles.dot} ${i === active ? styles.dotActive : ""} ${i < active ? styles.dotDone : ""}`}
                aria-label={`الخطوة ${i + 1}: ${step.title}`}
                aria-current={i === active ? "step" : undefined}
                onClick={() => goTo(firstIndexOf(i))}
              >
                {step.n}
                {i === active && playing && (
                  <span
                    key={`${active}-${round}`}
                    className={styles.dotProgress}
                    style={{ "--step-ms": `${stepMs(i)}ms` } as CSSProperties}
                    aria-hidden
                  />
                )}
              </button>
            ))}
          </div>

          {/* Mobile: the active step's words right under the numbers, above the phone */}
          <div key={active} className={`${styles.caption} mobile-only`} aria-live="polite">
            <p className={styles.captionTitle}>{STEPS[active].title}</p>
            <p className={styles.captionBody}>{STEPS[active].body}</p>
          </div>

          <button type="button" className={styles.phoneButton} onClick={next} aria-label="الخطوة التالية">
            <span className={styles.phonePose}>
              <PhoneFrame label={`تطبيق YallaGo!: ${STEPS[active].title}`}>
                <GiftJourney stage={stage} runKey={round} />
              </PhoneFrame>
            </span>
          </button>
          <p className={styles.hint}>اضغط على الشاشة للخطوة التالية</p>
        </div>
      </div>
    </section>
  );
}
