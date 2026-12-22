"use client";

import Image from "next/image";
import { useState } from "react";
import { LINKS } from "@/config/links";
import { OFFER } from "@/config/offer";
import { reveal } from "./reveal";
import section from "./section.module.css";
import styles from "./Faq.module.css";

// Answers only restate what the page already promises (free month, no card, the offer in
// config/offer.ts, reminders at 7 and 3 days, no renewal without consent).
const QUESTIONS = [
  { q: "هل أدفع شيئًا الآن؟", a: "لا شيء على الإطلاق. الاشتراك هدية مجانية لمدة شهر كامل، ولا نطلب منك بطاقة دفع." },
  { q: "كيف أفعّل هديتي؟", a: "حمّل التطبيق وسجّل برقم هاتفك الذي وصلتك عليه رسالتنا، وتتفعّل هديتك تلقائيًا خلال دقيقة." },
  {
    q: "ما الخدمات التي تشملها المزايا؟",
    a: `كل شهر: خصم ${OFFER.taxiDiscount * 100}% على ${OFFER.ridesPerMonth} مشاوير تكسي (حتى ${OFFER.maxRideSaving} ل.س للمشوار)، و${OFFER.foodDeliveries} توصيلات طعام مجانية، و${OFFER.groceryDeliveries} توصيلات بقالة مجانية.`,
  },
  { q: "متى تبدأ الهدية؟", a: "من لحظة تفعيلها في التطبيق، وتستمر شهرًا كاملًا، فلا يضيع منها يوم." },
  {
    q: "ماذا يحدث بعد انتهاء الشهر؟",
    a: `نذكّرك قبل النهاية بسبعة أيام ثم بثلاثة. ولن يتجدد اشتراكك إلا إذا اخترت المتابعة بنفسك، بـ ${OFFER.price} ل.س فقط شهريًا.`,
  },
];

export default function Faq() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <section id="faq" className={`${section.section} ${section.sheet} ${styles.faq}`}>
      <div className={styles.row}>
        <div className={`${section.titleBlock} ${styles.title}`} {...reveal()}>
          <p className={section.eyebrow}>أسئلة شائعة</p>
          <h2 className={section.title}>لديك سؤال؟</h2>
          <p className={`${styles.lead} desktop-only`}>إجابات سريعة عن كل ما يخص هديتك.</p>
        </div>

        <div className={styles.list}>
          {QUESTIONS.map((item, i) => {
            const isOpen = open.has(i);
            return (
              <div key={item.q} className={`${styles.item} ${isOpen ? styles.open : ""}`} {...reveal(80 + i * 80)}>
                <button
                  type="button"
                  className={styles.question}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => toggle(i)}
                >
                  <span>{item.q}</span>
                  <Image src="/landing/faq/plus.svg" alt="" width={22} height={22} className={styles.icon} />
                </button>
                <div id={`faq-${i}`} className={styles.answerWrap} role="region">
                  <div className={styles.answerInner}>
                    <p className={styles.answer}>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Not in the Figma frame: visitors arrive from WhatsApp, so that's where more questions go */}
          <div className={styles.ask} {...reveal(400)}>
            <p className={styles.askText}>
              لديك سؤال آخر؟
              <span className={styles.askSub}>فريقنا جاهز لمساعدتك عبر واتساب.</span>
            </p>
            <a className={styles.askButton} href={LINKS.whatsapp || "#"} target="_blank" rel="noopener noreferrer">
              {/* Lucide message-circle */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              تحدّث معنا على واتساب
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
