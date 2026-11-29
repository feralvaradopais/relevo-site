import type { CSSProperties } from "react";
import { method } from "@/lib/content";
import { SectionHead } from "@/components/site/SectionHead";
import styles from "./Method.module.css";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Field notebook: for every stage, what we do, what you get, what you decide. */
export function Method() {
  const m = method;
  return (
    <section id={m.id} className={`container ${styles.section}`} aria-labelledby={`${m.id}-title`}>
      <SectionHead id={m.id} folio={m.folio} kicker={m.kicker} title={m.title}>
        <p className={styles.lead}>{m.body}</p>
      </SectionHead>

      <div className={styles.book}>
        <ul className={styles.rowLabels} aria-hidden="true">
          <li />
          {m.rows.map((r) => (
            <li key={r} className="annot">
              {r}
            </li>
          ))}
        </ul>

        <ol className={styles.stages}>
          {m.stages.map((s, i) => (
            <li key={s.n} className={styles.stage} style={{ "--i": i } as Vars}>
              <h3 className={styles.stageHead}>
                <span className={styles.stageNum}>{s.n}</span>
                <span className={styles.stageName}>{s.name}</span>
              </h3>
              <dl className={styles.cells}>
                {s.cells.map((c, r) => (
                  <div key={r} className={styles.cell} data-row={r}>
                    <dt className={`annot ${styles.cellLabel}`}>{m.rows[r]}</dt>
                    <dd>{c}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
