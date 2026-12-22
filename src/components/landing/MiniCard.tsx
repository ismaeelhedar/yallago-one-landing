import Image from "next/image";
import styles from "./MiniCard.module.css";

/**
 * Small One card beside the benefits title. Its chip shows whichever benefit is hovered,
 * so the card_chip effect from Figma happens where the visitor is looking.
 * Not in the Figma frame; built from the hero card art and tokens.
 */
export default function MiniCard({ chip }: { chip: string }) {
  return (
    <div className={styles.mini} aria-live="polite">
      <Image src="/landing/hero/one-card-v3.webp" alt="" width={1110} height={800} sizes="220px" className={styles.card} />
      <span key={chip} className={styles.chip}>
        {chip}
      </span>
    </div>
  );
}
