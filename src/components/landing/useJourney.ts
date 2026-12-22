"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

// The gift's way to the customer, from the app's own flow (Onde → Pro · 3 · التسجيل وهدية الترحيب).
// The location step is skipped: it adds nothing to the gift.
export type Stage = "signup" | "otp" | "home" | "gift" | "benefits" | "member";

/** How long each screen stays up; the screen's own taps and typing are timed against these. */
export const STAGE_MS: Record<Stage, number> = {
  signup: 2000,
  otp: 1800,
  home: 800,
  gift: 2100,
  benefits: 2200,
  member: 2600,
};

/** True while the element is on screen and the tab is visible; never true with reduced motion. */
export function usePlayWhenVisible(ref: RefObject<HTMLElement | null>, threshold = 0.3) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let inView = false;
    const update = () => setPlaying(inView && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref, threshold]);

  return playing;
}

/**
 * Something the page plays when leaving `from`: started `ms` before the next screen, or —
 * with `takeover` — instead of advancing, leaving the page to move the journey on itself.
 */
type LeadIn = { from: Stage; ms: number; onStart: () => void; takeover?: boolean };

/**
 * Steps through `sequence` while `playing`, looping at the end. `leadIn` starts something
 * (the hero card's touch) `ms` before leaving the `from` stage.
 */
export function useJourney(
  sequence: Stage[],
  playing: boolean,
  { firstDelay = 0, leadIn, stillIndex = 0 }: { firstDelay?: number; leadIn?: LeadIn; stillIndex?: number } = {},
) {
  const [index, setIndex] = useState(0);
  const [round, setRound] = useState(0);
  const leadInRef = useRef(leadIn);
  useEffect(() => {
    leadInRef.current = leadIn;
  });

  // With reduced motion nothing plays, so rest on the screen that tells the most
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setIndex(stillIndex);
  }, [stillIndex]);

  useEffect(() => {
    if (!playing) return;
    const stage = sequence[index];
    const wait = round === 0 && index === 0 && firstDelay ? firstDelay : STAGE_MS[stage];
    const lead = leadInRef.current?.from === stage ? leadInRef.current : undefined;
    const timers: number[] = [];
    if (!lead?.takeover) {
      timers.push(
        window.setTimeout(() => {
          if (index === sequence.length - 1) setRound((r) => r + 1);
          setIndex((index + 1) % sequence.length);
        }, wait),
      );
    }
    if (lead) timers.push(window.setTimeout(lead.onStart, Math.max(0, wait - lead.ms)));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [playing, index, round, sequence, firstDelay]);

  /** Jump to a screen; its timer starts over from there */
  const goTo = useCallback((i: number) => {
    setIndex(i);
    setRound((r) => r + 1);
  }, []);

  return { stage: sequence[index], index, round, goTo };
}
