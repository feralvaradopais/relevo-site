import { Isotipo } from "./Isotipo";
import styles from "./Wordmark.module.css";

/**
 * Interim lockup: isotipo 02 + "relevo studio" set in Schibsted Grotesk (open, OFL).
 * The Söhne Halbfett/Buch lockup is an internal study pending optical QA and
 * licensing; it is intentionally not reproduced here.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`${styles.wordmark} ${className ?? ""}`}>
      <Isotipo className={styles.mark} />
      <span className={styles.text} aria-hidden="true">
        <span className={styles.relevo}>relevo</span>
        <span className={styles.studio}>studio</span>
      </span>
      <span className="sr-only">Relevo Studio</span>
    </span>
  );
}
