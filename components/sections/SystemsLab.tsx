import { lab } from "@/lib/content";
import { SectionHead } from "@/components/site/SectionHead";
import { CatalogDemo } from "./CatalogDemo";
import styles from "./SystemsLab.module.css";

function Maturity({ level, label }: { level: number; label: string }) {
  return (
    <span className={styles.maturity} aria-label={`Estado: ${label}`}>
      <span className={styles.ticks} aria-hidden="true">
        {lab.maturity.map((m, i) => (
          <span key={m} data-on={i <= level || undefined} />
        ))}
      </span>
      <span className="annot">{label}</span>
    </span>
  );
}

export function SystemsLab() {
  const l = lab;
  return (
    <section id={l.id} className={`container ${styles.section}`} aria-labelledby={`${l.id}-title`}>
      <SectionHead id={l.id} folio={l.folio} kicker={l.kicker} title={l.title}>
        <p className={styles.lead}>{l.body}</p>
      </SectionHead>

      <div className={styles.scale}>
        <p className={`annot ${styles.scaleTitle}`}>Escala de madurez</p>
        <ol className={styles.scaleList}>
          {l.maturity.map((m, i) => (
            <li key={m}>
              <span className={`annot ${styles.scaleNum}`}>{i + 1}</span>
              {m}
            </li>
          ))}
        </ol>
      </div>

      <article className={styles.entry} aria-labelledby="demo-catalog-title">
        <header className={styles.entryHead}>
          <div>
            <p className={`annot ${styles.entryCode}`}>Lab · 01</p>
            <h3 id="demo-catalog-title" className={styles.entryName}>
              {l.demo.name}
            </h3>
            <p className={styles.entrySummary}>{l.demo.summary}</p>
          </div>
          <div className={styles.entryMeta}>
            <Maturity level={l.demo.maturity} label={l.maturity[l.demo.maturity]} />
            <p className={styles.disclaimer}>{l.demo.disclaimer}</p>
          </div>
        </header>
        <CatalogDemo />
      </article>

      <ul className={styles.upcoming}>
        {l.upcoming.map((u, i) => (
          <li key={u.name} className={styles.upcomingItem}>
            <p className={`annot ${styles.entryCode}`}>Lab · 0{i + 2}</p>
            <h3 className={styles.upcomingName}>{u.name}</h3>
            <Maturity level={u.maturity} label={`${l.maturity[u.maturity]} · aún sin demo`} />
          </li>
        ))}
      </ul>
    </section>
  );
}
