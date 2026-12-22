import Image from "next/image";
import styles from "./Marquee.module.css";

const ITEMS = ["شهرٌ كامل مجانًا", "خصم 10% على 10 مشاوير", "10 توصيلات طعام مجانية", "10 توصيلات بقالة مجانية", "بلا بطاقة دفع"];
// Enough copies to cover a 1920 screen plus the one group that scrolls out
const COPIES = 6;

export default function Marquee() {
  return (
    <div className={styles.marquee}>
      <p className="sr-only">{ITEMS.join(" · ")}</p>
      <div className={styles.track} aria-hidden>
        {Array.from({ length: COPIES }, (_, copy) => (
          <div key={copy} className={styles.group}>
            {ITEMS.map((item) => (
              <span key={item} className={styles.item}>
                {item}
                <Image src="/landing/marquee/dot.svg" alt="" width={8} height={8} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
