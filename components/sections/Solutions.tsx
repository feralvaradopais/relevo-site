import { solutions } from "@/lib/content";
import { SectionHead } from "@/components/site/SectionHead";
import { GenerativeForm } from "@/components/atlas/GenerativeForm";
import type { FormCode } from "@/lib/atlas/forms";
import styles from "./Solutions.module.css";

/**
 * Capabilities × domains as one cross-reference matrix: how we build (columns,
 * with their Series A forms) against which problem we solve (rows). Real table
 * semantics; on small screens each domain becomes its own list.
 */
export function Solutions() {
  const s = solutions;
  return (
    <section id={s.id} className={`container ${styles.section}`} aria-labelledby={`${s.id}-title`}>
      <SectionHead id={s.id} folio={s.folio} kicker={s.kicker} title={s.title}>
        <p className={styles.lead}>{s.body}</p>
      </SectionHead>

      <div className={styles.matrixWrap}>
        <table className={styles.matrix}>
          <caption className="sr-only">
            Capacidades de Relevo cruzadas con áreas de negocio. Cada celda es un ejemplo de problema que se puede abordar.
          </caption>
          <thead>
            <tr>
              <td className={styles.corner}>
                <span className="annot">Área</span>
                <span className={styles.cornerRule} aria-hidden="true" />
                <span className="annot">Capacidad</span>
              </td>
              {s.capabilities.map((c, ci) => (
                <th key={c.code} scope="col" className={styles.cap} data-col={ci}>
                  <GenerativeForm code={c.code as FormCode} className={styles.capForm} />
                  <span className={`annot ${styles.capCode}`}>{c.code}</span>
                  <span className={styles.capName}>{c.name}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.domains.map((d, di) => (
              <tr key={d.name} data-row={di}>
                <th scope="row" className={styles.domain}>
                  <span className={`annot ${styles.domainCode}`}>D0{di + 1}</span>
                  <span className={styles.domainName}>{d.name}</span>
                </th>
                {d.cells.map((cell, ci) => (
                  <td key={ci} className={styles.cell} data-col={ci}>
                    <span className={styles.cellCap}>{s.capabilities[ci].name}: </span>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className={styles.note}>
        <span className="annot">Nota</span> {s.note}
      </p>
    </section>
  );
}
