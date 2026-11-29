import type { ReactNode } from "react";
import { Arrow } from "./Arrow";
import styles from "./Button.module.css";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "quiet";
  arrow?: "right" | "down" | null;
  compact?: boolean;
  block?: boolean;
  className?: string;
  onClick?: () => void;
};

export function ButtonLink({ href, children, variant = "primary", arrow = "right", compact, block, className, onClick }: Props) {
  const cls = [styles.button, styles[variant], compact && styles.compact, block && styles.block, className]
    .filter(Boolean)
    .join(" ");
  return (
    <a href={href} className={cls} onClick={onClick}>
      <span>{children}</span>
      {arrow ? <span data-dir={arrow} style={{ display: "inline-flex" }}><Arrow direction={arrow} /></span> : null}
    </a>
  );
}
