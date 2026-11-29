"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import styles from "./HeroFigure.module.css";

const QUERY = "(prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** Pause control for the hero motion. Only rendered when motion actually runs. */
export function MotionToggle({ pauseLabel, playLabel }: { pauseLabel: string; playLabel: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const available = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const [paused, setPaused] = useState(false);

  const toggle = () => {
    const next = !paused;
    setPaused(next);
    ref.current?.closest("figure")?.dispatchEvent(new CustomEvent("atlas:motion", { detail: { paused: next } }));
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`annot ${styles.toggle}`}
      onClick={toggle}
      hidden={!available}
    >
      <span aria-hidden="true" className={styles.toggleIcon} data-paused={paused || undefined} />
      {paused ? playLabel : pauseLabel}
    </button>
  );
}
