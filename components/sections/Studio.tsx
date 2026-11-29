import { studio } from "@/lib/content";
import { SectionHead } from "@/components/site/SectionHead";
import { IsotipoGroup } from "@/components/brand/Isotipo";
import styles from "./Studio.module.css";

/** The one dark editorial plate: a short letter from the studio, unsigned by name. */
export function Studio() {
  const s = studio;
  return (
    <section id={s.id} className={styles.section} aria-labelledby={`${s.id}-title`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.headCol}>
          <SectionHead id={s.id} folio={s.folio} kicker={s.kicker} title={s.title} tone="forest" />
          <svg className={styles.mark} viewBox="0 0 257.5 164" aria-hidden="true" focusable="false">
            <IsotipoGroup x={0} y={0} width={257.5} tone="mono" />
          </svg>
        </div>
        <div className={styles.letter}>
          {s.letter.map((p, i) => (
            <p key={i} className={i === 0 ? styles.first : undefined}>
              {p}
            </p>
          ))}
          <p className={styles.signature}>{s.signature}</p>
        </div>
        <ol className={styles.principles} aria-label="Principios">
          {s.principles.map((p) => (
            <li key={p.n}>
              <span className={`annot ${styles.pNum}`}>{p.n}</span>
              <span className={styles.pName}>{p.name}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
