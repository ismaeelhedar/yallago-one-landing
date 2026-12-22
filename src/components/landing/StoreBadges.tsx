import Image from "next/image";
import { LINKS } from "@/config/links";
import styles from "./StoreBadges.module.css";

// The stores' own badges (Apple's "Download on the App Store", Google's "Get it on Google Play"),
// used whole: both are 3.375 : 1, so they line up at one height
export const STORES = [
  { key: "appStore", label: "App Store", src: "/landing/stores/app-store.svg", aria: "Download on the App Store" },
  { key: "googlePlay", label: "Google Play", src: "/landing/stores/google-play.svg", aria: "Get it on Google Play" },
] as const;

export default function StoreBadges({
  googlePlayHref = LINKS.googlePlay || "#",
  appStoreHref = LINKS.appStore || "#",
  className,
}: {
  googlePlayHref?: string;
  appStoreHref?: string;
  className?: string;
}) {
  const hrefs = { appStore: appStoreHref, googlePlay: googlePlayHref };
  return (
    <div className={`${styles.stores} ${className ?? ""}`}>
      {STORES.map((store) => (
        <a key={store.key} href={hrefs[store.key]} className={styles.badge} aria-label={store.aria}>
          <Image src={store.src} alt="" width={175} height={52} className={styles.image} />
        </a>
      ))}
    </div>
  );
}
