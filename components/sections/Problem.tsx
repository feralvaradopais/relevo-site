import { problem } from "@/lib/content";
import { SectionHead } from "@/components/site/SectionHead";
import styles from "./Problem.module.css";

/** A typographic plate: the thesis set large, then the phrases everyone recognises. */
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

      <div className={styles.grid}>
        <div className={styles.phrases}>
          <p className={`annot ${styles.intro}`}>{p.phrasesIntro}</p>
          <ul>
            {p.phrases.map((ph, i) => (
              <li key={ph.tag} className={styles.phrase} style={{ "--i": i } as React.CSSProperties}>
                <q className={styles.quote}>{ph.quote}</q>
                <span className={`annot ${styles.tag}`}>
                  <span aria-hidden="true">→ </span>
                  {ph.tag}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
