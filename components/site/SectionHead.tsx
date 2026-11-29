import type { ReactNode } from "react";
import styles from "./SectionHead.module.css";

type Props = {
  id: string;
  folio: string;
  kicker: string;
  title: ReactNode;
  /** Visually larger title for typographic moments. */
  size?: "h2" | "display";
  tone?: "paper" | "forest";
  children?: ReactNode;
};

/**
 * Running head of an Atlas plate: folio, kicker and the publication title on a
 * hairline, then the section heading. Every section is a numbered plate.
 */
export function SectionHead({ id, folio, kicker, title, size = "h2", tone = "paper", children }: Props) {
  return (
    <header className={styles.head} data-tone={tone}>
      <p className={`annot ${styles.running}`}>
        <span>
          <span className={styles.folio}>Lám. {folio}</span>
          <span aria-hidden="true"> — </span>
          {kicker}
        </span>
      </p>
      <h2 id={`${id}-title`} className={styles.title} data-size={size}>
        {title}
      </h2>
      {children}
    </header>
  );
}
