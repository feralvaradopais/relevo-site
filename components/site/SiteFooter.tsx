import { atlas, nav } from "@/lib/content";
import { Wordmark } from "@/components/brand/Wordmark";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <a href="#top" className={styles.brand} aria-label="Relevo Studio, volver al inicio">
            <Wordmark />
          </a>
          <nav aria-label="Índice">
            <ol className={styles.index}>
              <li>
                <a href="#problema">
                  <span className="annot">Lám. 02</span> Problema
                </a>
              </li>
              <li>
                <a href="#vision">
                  <span className="annot">Lám. 03</span> Visión
                </a>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <span className="annot">Lám. {item.folio}</span> {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#conversacion">
                  <span className="annot">Lám. 08</span> Conversemos
                </a>
              </li>
            </ol>
          </nav>
        </div>

        <div className={styles.colophon}>
          <p className={`annot ${styles.colTitle}`}>Colofón</p>
          <p>
            {atlas.title}, {atlas.edition.toLowerCase()}. Compuesto en Schibsted Grotesk e IBM Plex Mono, sobre una
            rejilla de 12 columnas. Las ilustraciones se generan con código a partir de una semilla: cada línea tiene una
            razón para estar. Diseñado y construido a mano, sin plantillas.
          </p>
          <p className={styles.hint}>
            Pulsa <kbd>G</kbd> para ver la rejilla.
          </p>
        </div>

        <p className={`annot ${styles.note}`}>Prototipo local · no publicado</p>
      </div>
    </footer>
  );
}
