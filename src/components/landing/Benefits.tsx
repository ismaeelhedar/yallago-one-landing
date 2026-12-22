"use client";

import Image from "next/image";
import { useState } from "react";
import { FARE_AFTER, MONTHLY_RIDE_SAVING, OFFER, PRICE_MULTIPLE, RIDE_CAP_TEXT, TOTAL_DELIVERIES } from "@/config/offer";
import CountUp from "./CountUp";
import MiniCard from "./MiniCard";
import { reveal } from "./reveal";
import section from "./section.module.css";
import styles from "./Benefits.module.css";

type Benefit = {
  key: "taxi" | "food" | "grocery";
  title: string;
  body: string;
  /** Shorter line used by the mobile frame */
  short: string;
  value: string;
  currency?: string;
  /** card_chip text from Figma, shown on the mini card while this benefit is hovered */
  chip: string;
  /** Desktop card footer, from the page's own numbers */
  meta: string;
  featured?: boolean;
};

// Monthly savings example, from the offer's numbers (config/offer.ts)
const EXAMPLE_FARE = OFFER.exampleFare;
const TAXI_PERCENT = OFFER.taxiDiscount * 100;
const RIDES_PER_MONTH = OFFER.ridesPerMonth;

const DEFAULT_CHIP = "هديتك جاهزة!";

const BENEFITS: Benefit[] = [
  {
    key: "taxi",
    title: "التكسي",
    body: `خصمٌ فوري على أجرة ${RIDES_PER_MONTH} مشاوير كل شهر، ${RIDE_CAP_TEXT}، دون أكواد ولا انتظار.`,
    short: `خصمٌ على ${RIDES_PER_MONTH} مشاوير شهريًا`,
    value: `−${TAXI_PERCENT}%`,
    chip: `−${TAXI_PERCENT}% على ${RIDES_PER_MONTH} مشاوير`,
    meta: `مشوار بـ ${EXAMPLE_FARE} ل.س؟ تدفع ${FARE_AFTER} ل.س فقط`,
    featured: true,
  },
  {
    key: "food",
    title: "الطعام",
    body: "اطلب من مطعمك المفضّل، ورسوم التوصيل علينا.",
    short: "التوصيل على حسابنا",
    value: "0",
    currency: "ل.س",
    chip: "توصيل الطعام 0 ل.س",
    meta: `${OFFER.foodDeliveries} توصيلات طعام مجانية كل شهر`,
  },
  {
    key: "grocery",
    title: "البقالة",
    body: "احتياجات بيتك تصلك إلى الباب، بلا رسوم توصيل.",
    short: "التوصيل على حسابنا",
    value: "0",
    currency: "ل.س",
    chip: "توصيل البقالة 0 ل.س",
    meta: `${OFFER.groceryDeliveries} توصيلات بقالة مجانية كل شهر`,
  },
];

function BenefitIcon({ service }: { service: Benefit["key"] }) {
  if (service === "food") {
    return <Image src="/landing/benefits/food.webp" alt="" width={48} height={48} className={styles.iconFull} />;
  }
  if (service === "taxi") {
    return (
      <span className={`${styles.layer} ${styles.taxiBadge}`}>
        <Image src="/landing/benefits/taxi-badge.webp" alt="" width={48} height={48} />
      </span>
    );
  }
  return (
    <>
      <span className={`${styles.layer} ${styles.groceryBadge}`}>
        <Image src="/landing/benefits/grocery-badge.webp" alt="" width={48} height={48} />
      </span>
      <span className={`${styles.layer} ${styles.grocery3d}`}>
        <Image src="/landing/benefits/grocery-3d.webp" alt="" width={48} height={48} />
      </span>
    </>
  );
}

function BenefitValue({ benefit }: { benefit: Benefit }) {
  if (benefit.key === "taxi") {
    return (
      <p className={styles.value}>
        <bdi dir="ltr">
          <CountUp to={TAXI_PERCENT} prefix="−" suffix="%" />
        </bdi>
      </p>
    );
  }
  return (
    <p className={styles.value}>
      <bdi dir="ltr">{benefit.value}</bdi>
      <span className={styles.currency}> {benefit.currency}</span>
    </p>
  );
}

export default function Benefits() {
  const [chip, setChip] = useState(DEFAULT_CHIP);

  return (
    <section id="benefits" className={`${section.section} ${styles.benefits}`}>
      <div className={section.header}>
        <div className={section.titleBlock} {...reveal()}>
          <p className={section.eyebrow}>ماذا تحصل عليه؟</p>
          <h2 className={section.title}>
            بطاقة واحدة. <br className="mobile-only" />
            ثلاث مزايا.
          </h2>
          <p className={styles.lead}>
            وفّر في مشاويرك وطلباتك اليومية من أول يوم.
            <span className={styles.hoverHint}> مرّر المؤشر على أي ميزة لترى ما تقدّمه لك.</span>
          </p>
        </div>
        <div className={`${styles.miniWrap} desktop-only`} {...reveal(120)}>
          <MiniCard chip={chip} />
        </div>
      </div>

      <div className={styles.row}>
        {BENEFITS.map((b, i) => (
          <article
            key={b.key}
            className={`${styles.card} ${b.featured ? styles.featured : ""}`}
            onMouseEnter={() => setChip(b.chip)}
            onMouseLeave={() => setChip(DEFAULT_CHIP)}
            {...reveal(i * 110)}
          >
            <div className={styles.tile}>
              <span className={styles.icon}>
                <BenefitIcon service={b.key} />
              </span>
            </div>
            <div className={styles.text}>
              <h3 className={styles.title}>{b.title}</h3>
              <p className={styles.body}>
                <span className="desktop-only">{b.body}</span>
                <span className="mobile-only">{b.short}</span>
              </p>
            </div>
            <BenefitValue benefit={b} />
            <p className={`${styles.meta} desktop-only`}>{b.meta}</p>
          </article>
        ))}
      </div>

      {/* Not in the Figma frame: what the month is worth, from the page's own numbers */}
      <div className={styles.summary} {...reveal(150)}>
        <div className={styles.summaryText}>
          <p className={styles.summaryLabel}>كم ستوفّر هذا الشهر؟</p>
          <p className={styles.summaryBody}>
            {RIDES_PER_MONTH} مشاوير بخصم {TAXI_PERCENT}% ({RIDE_CAP_TEXT})، و{OFFER.foodDeliveries} توصيلات طعام و{OFFER.groceryDeliveries} توصيلات بقالة رسومها على حسابنا.
            المشاوير وحدها توفّر حتى {PRICE_MULTIPLE} أضعاف سعر الاشتراك بعد الشهر المجاني ({OFFER.price} ل.س).
          </p>
        </div>
        <p className={styles.summaryValue}>
          <span className={styles.summaryUpTo}>حتى</span>
          <bdi dir="ltr" className={styles.summaryNumber}>
            <CountUp to={MONTHLY_RIDE_SAVING} />
          </bdi>
          <span className={styles.summaryCurrency}>ل.س</span>
          <span className={styles.summaryPlus}>+ {TOTAL_DELIVERIES} توصيلًا مجانيًا</span>
        </p>
      </div>

      <p className={styles.footnote} {...reveal(200)}>
        كل شهر: {RIDES_PER_MONTH} مشاوير تكسي بخصم {TAXI_PERCENT}% بحدٍّ أقصى {OFFER.maxRideSaving} ل.س للمشوار، و{OFFER.foodDeliveries}{" "}
        توصيلات طعام مجانية، و{OFFER.groceryDeliveries} توصيلات بقالة مجانية.
      </p>
    </section>
  );
}
