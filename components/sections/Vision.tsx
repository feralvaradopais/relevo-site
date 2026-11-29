import type { CSSProperties } from "react";
import { vision } from "@/lib/content";
import { SectionHead } from "@/components/site/SectionHead";
import { VVB, anchors, plates, risers } from "./visionGeometry";
import styles from "./Vision.module.css";

type Vars = CSSProperties & Record<`--${string}`, string | number>;
const pct = (v: number, of: number) => `${Math.round((v / of) * 10000) / 100}%`;

export function Vision() {
  const v = vision;
  const f = v.figure;
  // Content lists layers top → bottom; geometry is bottom → top.
  const layers = [...f.layers].reverse();
  const LABEL_END = 188;

  return (
    <section id={v.id} className={styles.section} aria-labelledby={`${v.id}-title`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.text}>
          <SectionHead id={v.id} folio={v.folio} kicker={v.kicker} title={v.title}>
            <p className={styles.lead}>{v.body}</p>
          </SectionHead>
        </div>

        <figure className={styles.figure} aria-labelledby="fig-03-caption" aria-describedby="fig-03-desc">
          <div className={styles.canvas}>
            <svg viewBox={`0 0 ${VVB.w} ${VVB.h}`} className={styles.svg} aria-hidden="true" focusable="false">
              <g className={styles.risers}>
                {risers.map((d, i) => (
                  <path key={i} d={d} />
                ))}
              </g>
              {plates.map((p, k) => (
                <g key={k} className={styles.plate} data-k={k} style={{ "--k": k } as Vars}>
                  <path d={p.left} className={styles.sideL} />
                  <path d={p.right} className={styles.sideR} />
                  <path d={p.top} className={styles.top} />
                  {p.detail.map((d, i) => (
                    <path key={i} d={d} className={styles.detail} />
                  ))}
                  {p.boxes?.map((b, i) => (
                    <g key={i} className={styles.box}>
                      <path d={b.left} className={styles.sideL} />
                      <path d={b.right} className={styles.sideR} />
                      <path d={b.top} className={styles.boxTop} />
                    </g>
                  ))}
                  <path
                    d={`M${LABEL_END} ${anchors[k].y}H${anchors[k].x - 8}`}
                    className={styles.leader}
                  />
                  <circle cx={anchors[k].x - 8} cy={anchors[k].y} r={3} className={styles.leaderDot} />
                </g>
              ))}
            </svg>
            <ol className={styles.labels}>
              {layers.map((l, k) => (
                <li
                  key={l.code}
                  className={styles.label}
                  style={{ "--t": pct(anchors[k].y, VVB.h), "--w": pct(LABEL_END, VVB.w), "--k": k } as Vars}
                >
                  <span className={styles.labelName}>
                    <span className={styles.labelCode}>{l.code}</span> {l.name}
                  </span>
                  <span className={styles.labelDetail}>{l.detail}</span>
                </li>
              ))}
            </ol>
          </div>
          <figcaption className={styles.caption}>
            <span id="fig-03-caption" className="annot">
              {f.number} — {f.caption}
            </span>
            <span className="annot">Diagrama conceptual</span>
          </figcaption>
          <p id="fig-03-desc" className="sr-only">
            {f.description}
          </p>
        </figure>
      </div>
    </section>
  );
}
