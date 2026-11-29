import type { CSSProperties } from "react";
import { FORM_VB, forms, type FormCode } from "@/lib/atlas/forms";
import styles from "./GenerativeForm.module.css";

type Vars = CSSProperties & Record<`--${string}`, string | number>;

export function GenerativeForm({ code, className }: { code: FormCode; className?: string }) {
  return (
    <svg
      className={`${styles.form} ${className ?? ""}`}
      viewBox={`0 0 ${FORM_VB.w} ${FORM_VB.h}`}
      aria-hidden="true"
      focusable="false"
      data-form={code}
    >
      {forms[code].map((l, i) => (
        <path key={i} d={l.d} opacity={l.o} className={styles.line} style={{ "--i": i } as Vars} />
      ))}
    </svg>
  );
}
