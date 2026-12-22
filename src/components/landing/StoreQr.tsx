"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { OPEN_APP_PARAM } from "@/config/links";
import styles from "./StoreQr.module.css";

// Same breakpoint as the page's desktop-only class
const DESKTOP = "(min-width: 1024px)";

/**
 * Desktop: a QR code of this very page with ?open=app, so the phone that scans it lands on
 * the app or the right store (see OpenAppFromQr). Built in the browser, so it follows
 * whatever path the page is deployed on.
 */
export default function StoreQr({ size = 112, caption, className }: { size?: number; caption?: string; className?: string }) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    // Phones never show it, so they never download the QR library either
    if (!window.matchMedia(DESKTOP).matches) return;
    let cancelled = false;
    const url = new URL(window.location.pathname, window.location.origin);
    url.searchParams.set(OPEN_APP_PARAM, "app");
    import("qrcode")
      .then(({ default: QRCode }) =>
        QRCode.toDataURL(url.toString(), { margin: 0, width: size * 3, errorCorrectionLevel: "M", color: { dark: "#0b1b2b", light: "#ffffff" } }),
      )
      .then((data) => !cancelled && setSrc(data))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [size]);

  return (
    <div className={`${styles.qr} ${className ?? ""}`}>
      <span className={styles.code} style={{ width: size, height: size }}>
        {src && <Image src={src} alt="رمز QR لتحميل التطبيق" width={size} height={size} unoptimized />}
      </span>
      {caption && <span className={styles.caption}>{caption}</span>}
    </div>
  );
}
