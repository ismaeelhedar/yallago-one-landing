"use client";

import { goToStore } from "@/config/links";
import StorePicker from "./StorePicker";
import SwipeToActivate from "./SwipeToActivate";
import styles from "./MobileActivate.module.css";

// Mobile final section: swipe to activate → the phone's store, or the badges light up ("تم! اختر متجرك").
export default function MobileActivate() {
  return (
    <div className={styles.activate}>
      <SwipeToActivate onComplete={goToStore} />
      <p className={styles.or}>أو حمّل التطبيق مباشرة</p>
      <StorePicker />
    </div>
  );
}
