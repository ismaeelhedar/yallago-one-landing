import type { ReactNode } from "react";
import styles from "./PhoneFrame.module.css";

/** Phone body around a 393 × 852 screen; lengths are in em of --phone-unit (1 screen px). */
export default function PhoneFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.phone} role="img" aria-label={label}>
      <span className={`${styles.button} ${styles.buttonAction}`} aria-hidden />
      <span className={`${styles.button} ${styles.buttonPower}`} aria-hidden />
      <div className={styles.display} aria-hidden>
        {children}
        <span className={styles.island} />
        <span className={styles.glare} />
      </div>
    </div>
  );
}
