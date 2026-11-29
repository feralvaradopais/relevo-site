"use client";

import { useEffect, useId, useRef, useState } from "react";
import { nav, primaryCta } from "@/lib/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import styles from "./SiteHeader.module.css";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className={styles.mobile}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.menuButton}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.menuLabel}>{open ? "Cerrar" : "Menú"}</span>
        <span className={styles.menuIcon} data-open={open} aria-hidden="true">
          <span />
          <span />
        </span>
      </button>

      <nav id={panelId} className={styles.panel} data-open={open} aria-label="Principal" hidden={!open}>
        <ul className={styles.panelLinks}>
          {nav.map((item) => (
            <li key={item.href}>
              <a className={styles.panelLink} href={item.href} onClick={close}>
                <span className="annot">Lám. {item.folio}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink href={primaryCta.href} block onClick={close}>
          {primaryCta.label}
        </ButtonLink>
      </nav>
    </div>
  );
}
