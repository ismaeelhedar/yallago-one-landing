"use client";

import { useEffect, useState } from "react";
import CtaButton from "./CtaButton";
import styles from "./StickyCta.module.css";

/**
 * Mobile-only bottom bar with "فعّل هديتك". Not in the Figma frame; built from its tokens.
 * Shows once the hero's own CTA has scrolled away and hides again over the final section,
 * which has its own swipe control, so there is never more than one primary action on screen.
 */
export default function StickyCta() {
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);
  const [finalVisible, setFinalVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-cta");
    const final = document.getElementById("download");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === heroCta) setHeroCtaVisible(entry.isIntersecting);
        if (entry.target === final) setFinalVisible(entry.isIntersecting);
      }
    });
    if (heroCta) observer.observe(heroCta);
    if (final) observer.observe(final);
    return () => observer.disconnect();
  }, []);

  const shown = !heroCtaVisible && !finalVisible;

  return (
    <div className={`${styles.bar} mobile-only ${shown ? styles.shown : ""}`} aria-hidden={!shown} inert={!shown}>
      <p className={styles.text}>
        {/* One flex item, so the brand name doesn't split the line */}
        <span>
          شهر <span dir="ltr">YallaGo! One</span> مجانًا
        </span>
        <span className={styles.micro}>بلا أي دفع · خلال دقيقة</span>
      </p>
      <CtaButton className={styles.cta}>فعّل هديتك</CtaButton>
    </div>
  );
}
