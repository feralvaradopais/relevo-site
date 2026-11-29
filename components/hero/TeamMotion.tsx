"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Point } from "@/lib/atlas/geometry";
import type { Task } from "./heroGeometry";
import styles from "./HeroFigure.module.css";

type Props = { tasks: Task[]; people: Point[]; /** Task labels per team, cycled. */ sets: string[][] };

/*
 * The system at work: each task rides a ring, turns in and is handed to a
 * person; requests wait for approval first. The team never moves.
 * Progressive enhancement over a complete static figure: no motion under
 * reduced-motion, paused off-screen, and a visible pause control (WCAG 2.2.2).
 */
const CYCLE = 12; // s, per task
const STAGGER = CYCLE / 6;
const START = 1.9; // after the rings settle (CSS entrance)
const TEAM_HOLD = 10; // s each team stays before the next one takes over

const chipWidth = (label: string) => Math.round(label.length * 9 + 20);

export function TeamMotion({ tasks, people, sets }: Props) {
  const root = useRef<SVGGElement>(null);

  useEffect(() => {
    const g = root.current;
    if (!g) return;
    const figure = g.closest("figure");
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    const q = <T extends Element>(sel: string) => Array.from(g.querySelectorAll<T>(sel));
    const chips = q<SVGGElement>("[data-chip]");
    const orbits = q<SVGPathElement>("[data-orbit]");
    const approaches = q<SVGPathElement>("[data-approach]");
    const halos = q<SVGCircleElement>("[data-halo]");
    const checks = q<SVGGElement>("[data-check]");

    let current = 0;
    let userPaused = false;
    let visible = true;
    let clear: gsap.core.Tween | undefined;

    const ctx = gsap.context(() => {
      gsap.set(chips, { opacity: 0 });
      gsap.set(checks, { opacity: 0 });

      const deliver = (k: number) => {
        gsap.fromTo(halos[k], { attr: { r: 16 }, opacity: 0.85 }, { attr: { r: 40 }, opacity: 0, duration: 1.1, ease: "power2.out" });
        gsap.fromTo(checks[k], { opacity: 0 }, { opacity: 1, duration: 0.2, yoyo: true, repeat: 1, repeatDelay: 0.9 });
        if (figure) figure.dataset.active = String(k);
        clear?.kill();
        clear = gsap.delayedCall(1.4, () => {
          if (figure?.dataset.active === String(k)) delete figure.dataset.active;
        });
      };

      // Re-label a chip (text and box width) while it is invisible.
      const relabel = (chip: SVGGElement, label: string) => {
        const w = chipWidth(label);
        const [halo, box] = Array.from(chip.querySelectorAll("rect"));
        chip.querySelector("text")!.textContent = label;
        halo.setAttribute("x", String(-w / 2 - 6));
        halo.setAttribute("width", String(w + 12));
        box.setAttribute("x", String(-w / 2));
        box.setAttribute("width", String(w));
      };

      const master = gsap.timeline({ paused: true });

      tasks.forEach((t, i) => {
        const chip = chips[i];
        const orbit = orbits[i];
        const approach = approaches[i];
        const lo = orbit.getTotalLength();
        const la = approach.getTotalLength();
        const place = (path: SVGPathElement, len: number, p: number) => {
          const pt = path.getPointAtLength(len * p);
          chip.setAttribute("transform", `translate(${pt.x.toFixed(2)} ${pt.y.toFixed(2)})`);
        };
        const o = { p: 0 };
        const a = { p: 0 };
        const tl = gsap.timeline({ repeat: -1 });
        tl.call(() => {
          delete chip.dataset.stale;
          relabel(chip, sets[current][i] ?? t.label);
          place(orbit, lo, 0);
        })
          .to(chip, { opacity: 1, duration: 0.5, ease: "none" })
          .to(o, { p: 1, duration: 5.2, ease: "sine.inOut", onUpdate: () => place(orbit, lo, o.p) }, 0);
        tl.to(a, { p: 1, duration: 1, ease: "power2.inOut", onUpdate: () => place(approach, la, a.p) });
        // Requests arrive at the person and wait for their approval.
        if (t.approval) {
          tl.call(() => chip.setAttribute("data-waiting", "true"))
            .to({}, { duration: 1.6 })
            .call(() => {
              chip.removeAttribute("data-waiting");
              chip.setAttribute("data-approved", "true");
            })
            .to({}, { duration: 0.5 });
        }
        tl.call(() => {
          if (!chip.dataset.stale) deliver(t.person);
        })
          .to(chip, { opacity: 0, duration: 0.25, ease: "none" })
          .call(() => chip.removeAttribute("data-approved"))
          .to({}, { duration: Math.max(0.1, CYCLE - tl.duration()) });
        master.add(tl, START + i * STAGGER);
      });

      // A new team takes the center: labels cross-fade, work in flight from the
      // previous team fades out, and new chips carry the new team's tasks.
      const nextTeam = () => {
        current = (current + 1) % sets.length;
        if (figure) figure.dataset.set = String(current);
        chips.forEach((chip) => {
          if (Number(gsap.getProperty(chip, "opacity")) > 0.05) {
            chip.dataset.stale = "true";
            chip.removeAttribute("data-waiting");
            gsap.to(chip, { opacity: 0, duration: 0.35, ease: "none" });
          }
        });
      };
      if (sets.length > 1) {
        const teams = gsap.timeline({ repeat: -1 });
        teams.to({}, { duration: TEAM_HOLD }).call(nextTeam);
        master.add(teams, START);
      }

      const sync = () => (userPaused || !visible || document.hidden ? master.pause() : master.play());
      sync();

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        sync();
      });
      io.observe(g.ownerSVGElement ?? g);
      const onToggle = (e: Event) => {
        userPaused = Boolean((e as CustomEvent<{ paused: boolean }>).detail?.paused);
        sync();
      };
      figure?.addEventListener("atlas:motion", onToggle);
      document.addEventListener("visibilitychange", sync);
      figure?.setAttribute("data-motion", "on");

      return () => {
        io.disconnect();
        figure?.removeEventListener("atlas:motion", onToggle);
        document.removeEventListener("visibilitychange", sync);
        figure?.removeAttribute("data-motion");
        if (figure) figure.dataset.set = "0";
      };
    }, g);

    return () => ctx.revert();
  }, [tasks, sets]);

  return (
    <g ref={root}>
      {/* Invisible guides the work travels along. */}
      {tasks.map((t, i) => (
        <g key={i} className={styles.routes}>
          <path d={t.orbit} data-orbit />
          <path d={t.approach} data-approach />
        </g>
      ))}

      {/* Feedback at each person: a ripple and a check when work arrives. */}
      {people.map((p, k) => (
        <g key={k}>
          <circle cx={p.x} cy={p.y} r={16} className={styles.handoff} data-halo opacity={0} />
          <g data-check transform={`translate(${p.x} ${p.y})`} className={styles.check}>
            <path d="M-4.5 0.4 L-1.2 3.6 L5 -3.2" />
          </g>
        </g>
      ))}

      {tasks.map((t, i) => {
        const label = sets[0]?.[i] ?? t.label;
        const w = chipWidth(label);
        return (
          <g key={i} data-chip transform={`translate(${t.rest.x} ${t.rest.y})`} className={styles.chip}>
            <rect x={-w / 2 - 6} y={-18} width={w + 12} height={36} rx={9} className={styles.chipHalo} />
            <rect x={-w / 2} y={-12} width={w} height={24} rx={4} className={styles.chipBox} />
            <text className={styles.chipText} textAnchor="middle" dominantBaseline="central" y={1}>
              {label}
            </text>
            <rect x={-7} y={-7} width={14} height={14} rx={2.5} className={styles.chipDot} />
          </g>
        );
      })}
    </g>
  );
}
