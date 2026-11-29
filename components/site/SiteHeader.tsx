import { nav, primaryCta } from "@/lib/content";
import { Wordmark } from "@/components/brand/Wordmark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MobileMenu } from "./MobileMenu";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand} aria-label="Relevo Studio, inicio">
          <Wordmark />
        </a>

        <nav className={styles.desktopNav} aria-label="Principal">
          <ul className={styles.links}>
            {nav.map((item) => (
              <li key={item.href}>
                <a className={styles.link} href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href={primaryCta.href} compact arrow={null}>
            {primaryCta.label}
          </ButtonLink>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
