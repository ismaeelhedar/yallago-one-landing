import Image from "next/image";
import Link from "next/link";
import styles from "./Lockup.module.css";

/**
 * One / Lockup — "lg" 36.4px (desktop header), "sm" 26px (footer), "xs" 21px (mobile header).
 * `tone="light"` is for white backgrounds: the yallago.net logo and the One mark in brand blue.
 */
export default function Lockup({ size = "lg", tone = "dark" }: { size?: "lg" | "sm" | "xs"; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <Link href="/" className={`${styles.lockup} ${styles[size]} ${light ? styles.light : ""}`} aria-label="YallaGo! One">
      {light ? (
        <Image src="/landing/yallago-logo.svg" alt="YallaGo!" width={171} height={72} className={styles.siteLogo} priority={size !== "sm"} />
      ) : (
        // Source is 4096px wide; declare the display size so next/image serves a ~1x/2x variant
        <Image src="/landing/hero/yallago.png" alt="YallaGo!" width={92} height={35} className={styles.yallago} priority={size === "lg"} />
      )}
      <span className={styles.divider} />
      <Image src={light ? "/landing/hero/one-mark-deep.svg" : "/landing/hero/one-mark.svg"} alt="One" width={72.8} height={36.4} className={styles.mark} />
    </Link>
  );
}
