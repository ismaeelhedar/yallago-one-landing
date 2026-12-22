"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import styles from "./OneCardTilt.module.css";

// Max tilt per axis, from the "TL" hover variant in Figma (rotateX 8°, rotateY -10°).
const MAX_TILT_X = 8;
const MAX_TILT_Y = 10;

export default function OneCardTilt({ chip = "هديتك جاهزة!", className }: { chip?: string; className?: string }) {
  const sceneRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const scene = sceneRef.current;
    if (!scene || event.pointerType === "touch") return;
    const rect = scene.getBoundingClientRect();
    // -1 … 1 from the centre of the card's square
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    scene.style.setProperty("--tilt-x", `${(-ny * MAX_TILT_X).toFixed(2)}deg`);
    scene.style.setProperty("--tilt-y", `${(nx * MAX_TILT_Y).toFixed(2)}deg`);
    // Holographic sheen follows the pointer across the card
    scene.style.setProperty("--hx", `${((nx + 1) * 50).toFixed(1)}%`);
    scene.style.setProperty("--hy", `${((ny + 1) * 50).toFixed(1)}%`);
  }

  function handlePointerLeave() {
    sceneRef.current?.style.setProperty("--tilt-x", "0deg");
    sceneRef.current?.style.setProperty("--tilt-y", "0deg");
    sceneRef.current?.style.removeProperty("--hx");
    sceneRef.current?.style.removeProperty("--hy");
  }

  return (
    <div
      className={`${styles.root} ${className ?? ""}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={sceneRef} className={styles.scene}>
        <div className={styles.pose}>
          <div className={styles.card}>
            <Image
              src="/landing/hero/one-card-v3.webp"
              alt="بطاقة YallaGo! One"
              width={1110}
              height={800}
              priority
              sizes="506px"
              className={styles.cardImage}
            />
            <div className={styles.patch} aria-hidden>
              <div className={styles.patchSource}>
                <Image
                  src="/landing/hero/one-card-v3.webp"
                  alt=""
                  width={1110}
                  height={800}
                  sizes="506px"
                  className={styles.cardImage}
                />
              </div>
            </div>
            <span className={styles.holo} aria-hidden />
          </div>
          <span key={chip} className={styles.chip}>
            {chip}
          </span>
        </div>
      </div>
    </div>
  );
}
