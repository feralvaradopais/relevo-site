import type { CSSProperties } from "react";
import { hero } from "@/lib/content";
import { CENTER, LENS_R, VB, callouts, guides, leaderPath, pct, people, ribbons, tasks, teamLinks } from "./heroGeometry";
import { TeamMotion } from "./TeamMotion";
import { MotionToggle } from "./MotionToggle";
import styles from "./HeroFigure.module.css";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/**
 * Lám. 01 — the team at the center. People stay still; the two rings are the
 * system, carrying work around them and handing it over resolved.
 */
export function HeroFigure() {
  const { figure } = hero;
  const captionId = "fig-01-caption";
  const descId = "fig-01-desc";

  return (
    <figure className={styles.figure} data-set="0" aria-labelledby={captionId} aria-describedby={descId}>
      <div className={styles.canvas}>
        <svg className={styles.svg} viewBox={`0 0 ${VB.w} ${VB.h}`} aria-hidden="true" focusable="false">
          {/* Construction layer: axes, registration marks, faint field circle. */}
          <g className={styles.construction}>
            <circle cx={CENTER.x} cy={CENTER.y} r={298} className={styles.field} />
            <path d={`M8 ${CENTER.y}H${VB.w - 8}M${CENTER.x} 8V${VB.h - 8}`} className={styles.axis} />
            {[
              [16, 16],
              [VB.w - 16, 16],
              [16, VB.h - 16],
              [VB.w - 16, VB.h - 16],
            ].map(([x, y]) => (
              <path key={`${x}-${y}`} d={`M${x - 7} ${y}H${x + 7}M${x} ${y - 7}V${y + 7}`} className={styles.reg} />
            ))}
          </g>

          {/* The system: two orbital ribbons. */}
          {ribbons.map((family, f) => (
            <g key={f} className={styles.ribbon} data-family={f}>
              {family.map((c) => (
                <path
                  key={c.i}
                  d={c.d}
                  className={styles.contour}
                  opacity={c.opacity}
                  style={{ "--i": c.i, "--drift": c.drift } as Vars}
                />
              ))}
            </g>
          ))}

          {guides.map((d, i) => (
            <path key={i} d={d} pathLength={1} className={styles.guide} style={{ "--g": i } as Vars} />
          ))}

          {/* Open center: room for the team. */}
          <circle cx={CENTER.x} cy={CENTER.y} r={LENS_R} className={styles.lens} />
          <circle cx={CENTER.x} cy={CENTER.y} r={LENS_R} className={styles.lensRule} />

          {/* Leaders to each person. */}
          {callouts.map((c, k) => (
            <g key={k} className={styles.callout} data-k={k} style={{ "--k": k } as Vars}>
              <path d={leaderPath(c)} pathLength={1} className={`${styles.leader} ${styles.leaderWide}`} />
              <path d={leaderPath(c, c.compact)} pathLength={1} className={`${styles.leader} ${styles.leaderCompact}`} />
            </g>
          ))}

          {/* The team. */}
          <g className={styles.team}>
            {teamLinks.map((d, i) => (
              <path key={i} d={d} className={styles.teamLink} />
            ))}
            {people.map((p, k) => (
              <g key={k} className={styles.person} data-k={k} style={{ "--k": k } as Vars}>
                <circle cx={p.at.x} cy={p.at.y} r={p.r + 9} className={styles.personRing} />
                <circle cx={p.at.x} cy={p.at.y} r={p.r} className={styles.personCore} />
              </g>
            ))}
          </g>

          {/* The system at work (client enhancement over static positions). */}
          <TeamMotion tasks={tasks} people={people.map((p) => p.at)} sets={figure.teams.map((t) => [...t.tasks])} />
        </svg>

        {/* Labels are real text, positioned over the drawing. */}
        <ol className={styles.labels}>
          {callouts.map((c, k) => {
            const style: Vars = {
              "--l": pct(c.box.x0, VB.w),
              "--w": pct(c.box.x1 - c.box.x0, VB.w),
              "--t": pct(c.box.y, VB.h),
              "--l-c": pct(c.compact.x0, VB.w),
              "--w-c": pct(c.compact.x1 - c.compact.x0, VB.w),
              "--t-c": pct(c.compact.y, VB.h),
              "--k": k,
            };
            return (
              <li key={k} className={styles.label} data-side={c.side} data-k={k} style={style}>
                {/* One variant per team; only the first is read by assistive tech. */}
                {figure.teams.map((team, t) => {
                  const p = team.people[k];
                  return (
                    <span key={t} className={styles.labelSet} data-set={t} aria-hidden={t > 0 || undefined}>
                      <span className={styles.labelName}>
                        <span className={styles.labelNum}>{p.n}</span> {p.name}
                      </span>
                      <span className={styles.labelDetail}>{p.detail}</span>
                    </span>
                  );
                })}
              </li>
            );
          })}
        </ol>
      </div>

      <figcaption className={styles.caption}>
        <span id={captionId} className="annot">
          {figure.number} — {figure.caption}
        </span>
        <span className={styles.legend} aria-hidden="true">
          <span className={`annot ${styles.legendItem}`}>
            <span className={styles.swatchPerson} />
            {figure.legend.team}
          </span>
          <span className={`annot ${styles.legendItem}`}>
            <span className={styles.swatchWork} />
            {figure.legend.work}
          </span>
        </span>
        <MotionToggle pauseLabel={figure.motion.pause} playLabel={figure.motion.play} />
      </figcaption>
      <p id={descId} className="sr-only">
        {figure.description}
      </p>
    </figure>
  );
}
