"use client";

import { useEffect, useRef } from "react";

/**
 * Plays the editor's correction on each pair of Lám. 02 as the reader reaches
 * it: the phrase is struck through, then the real cause is set beside it. It
 * only reads the scroll, never moves it, and each pair plays once. The server
 * renders every pair already corrected; without motion it stays that way.
 */
export function Correction() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = anchor.current?.parentElement;
    if (!root || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const line = window.innerHeight * 0.75;
    // Pairs already above the reading line at load stay corrected.
    const pending = Array.from(root.querySelectorAll<HTMLElement>("[data-pair]")).filter(
      (el) => el.getBoundingClientRect().top > line,
    );
    if (!pending.length) return;

    pending.forEach((el) => (el.dataset.armed = ""));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.play = "";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    pending.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return <span ref={anchor} hidden />;
}
