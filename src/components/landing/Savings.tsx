import Image from "next/image";
import { FARE_AFTER, MONTHLY_RIDE_SAVING, OFFER, PRICE_MULTIPLE, RIDE_SAVING } from "@/config/offer";
import CountUp from "./CountUp";
import { reveal } from "./reveal";
import section from "./section.module.css";
import styles from "./Savings.module.css";

const PROMISES = [
  { icon: "calendar-check", title: "شهرٌ كامل يبدأ من يوم التفعيل", body: "لا يبدأ العدّ إلا حين تفعّلها، فلا يضيع منها يوم." },
  { icon: "bell-ring", title: "نذكّرك قبل النهاية", body: "تصلك رسالة قبل 7 أيام، وأخرى قبل 3 أيام." },
  { icon: "shield-check", title: "لا تجديد إلا بموافقتك", body: "لا اشتراك تلقائي. المتابعة قرارك وحدك." },
];

// Receipt · Stage 0 → 1 → 2, looped with CSS (see Savings.module.css)
function Receipt() {
  return (
    <div
      className={styles.receipt}
      role="img"
      aria-label={`إيصال مشوار تكسي: ${OFFER.exampleFare} ل.س، خصم YallaGo! One ${RIDE_SAVING} ل.س، المجموع ${FARE_AFTER} ل.س`}
    >
      <div className={styles.paper} aria-hidden>
        <p className={styles.receiptTitle}>إيصال مشوار تكسي</p>
        <span className={`${styles.rule} ${styles.ruleTop}`} />
        <p className={`${styles.line} ${styles.fareLabel}`}>أجرة المشوار</p>
        <p className={`${styles.line} ${styles.fareValue}`}>{OFFER.exampleFare} ل.س</p>
        <p className={`${styles.line} ${styles.discLabel}`}>
          خصم <span dir="ltr">YallaGo! One</span>
        </p>
        <p className={`${styles.line} ${styles.discValue}`}>− {RIDE_SAVING} ل.س</p>
        <span className={`${styles.rule} ${styles.ruleBottom}`} />
        <p className={styles.totalLabel}>المجموع</p>
        <p className={styles.oldTotal}>{OFFER.exampleFare} ل.س</p>
        <p className={styles.newTotal}>{FARE_AFTER} ل.س</p>
      </div>
      <div className={styles.stamp} aria-hidden>
        <span>وفّرت {RIDE_SAVING} ل.س</span>
      </div>
    </div>
  );
}

export default function Savings() {
  return (
    <section id="savings" className={`${section.section} ${section.sheet} ${styles.savings}`}>
      <div className={styles.row}>
        <article className={`${styles.bento} ${styles.light}`} {...reveal()}>
          <div className={section.titleBlock}>
            <p className={section.eyebrow}>خصمٌ واضح</p>
            <h2 className={styles.title}>
              ترى توفيرك <br className="mobile-only" />
              في كل إيصال.
            </h2>
            <p className={styles.lead}>
              هكذا يبدو إيصال مشوارك مع <span dir="ltr">YallaGo! One</span>. الخصم مكتوبٌ أمامك بوضوح.
            </p>
          </div>
          <div className={styles.visual}>
            <Receipt />
          </div>
        </article>

        <article className={`${styles.bento} ${styles.dark}`} {...reveal(140)}>
          <div className={section.titleBlock}>
            <p className={`${section.eyebrow} ${styles.eyebrowGold}`}>بلا مفاجآت</p>
            <h2 className={styles.title}>
              وبعد الشهر؟ <br className="mobile-only" />
              القرار لك.
            </h2>
          </div>
          <div className={styles.panel}>
            {PROMISES.map((p) => (
              <div key={p.icon} className={styles.promise}>
                <span className={styles.iconTile}>
                  <Image src={`/landing/savings/${p.icon}.svg`} alt="" width={20} height={20} />
                </span>
                <div className={styles.promiseText}>
                  <h3 className={styles.promiseTitle}>{p.title}</h3>
                  <p className={styles.promiseBody}>{p.body}</p>
                </div>
              </div>
            ))}
            <span className={styles.divider} />
            <div className={styles.price}>
              <p className={styles.priceLabel}>وإن أعجبتك التجربة</p>
              <p className={styles.amount}>
                <span className={styles.amountValue}>
                  <CountUp to={OFFER.price} />
                  <span className={styles.amountCurrency}> ل.س</span>
                </span>
                <span className={styles.priceLabel}> / شهريًا</span>
              </p>
            </div>
            {/* Puts the price next to what the rides alone save (offer.ts) */}
            <p className={styles.priceNote}>
              وتوفّر عليك حتى {MONTHLY_RIDE_SAVING} ل.س شهريًا من المشاوير وحدها، أي {PRICE_MULTIPLE} أضعاف سعرها، والتوصيل فوقها.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
