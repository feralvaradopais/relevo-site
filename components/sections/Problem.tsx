import { problem } from "@/lib/content";
import { SectionHead } from "@/components/site/SectionHead";
import { Correction } from "./Correction";
import styles from "./Problem.module.css";

/**
 * Lám. 02 — the thesis set large, then the phrases everyone recognises,
 * corrected like a proof: each one struck through, with what is really going
 * on written in the margin. Rendered corrected; Correction only adds the
 * marking-up when motion is allowed.
 */
export function Problem() {
  const p = problem;
  return (
    <section id={p.id} className={`container ${styles.section}`} aria-labelledby={`${p.id}-title`}>
      <SectionHead
        id={p.id}
        folio={p.folio}
        kicker={p.kicker}
        size="display"
        title={
          <>
            <span className={styles.thesisA}>{p.title[0]}</span> <span className={styles.thesisB}>{p.title[1]}</span>
          </>
        }
      />

      <div className={styles.proof}>
        <Correction />
        <p className={`annot ${styles.colHead}`} aria-hidden="true">
          <span>{p.heard}</span>
          <span className={styles.colReal}>{p.real}</span>
        </p>
        <p className="sr-only">{p.heard}</p>
        <ol className={styles.pairs}>
          {p.pairs.map((pair, i) => (
            <li key={pair.quote} className={styles.pair} data-pair="">
              <span className={`annot ${styles.num}`} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className={styles.heard}>
                <q className={styles.quote}>
                  <span className={styles.strike}>{pair.quote}</span>
                </q>
              </p>
              <p className={styles.real}>
                <span className="sr-only">{p.real}: </span>
                <span className={styles.mark} aria-hidden="true" />
                {pair.real}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
