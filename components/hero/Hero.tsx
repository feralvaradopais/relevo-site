import { hero, primaryCta } from "@/lib/content";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroFigure } from "./HeroFigure";
import styles from "./Hero.module.css";

/**
 * Lám. 01. On desktop the narrative column shares the figure's height: the
 * studio line sits on the figure's top edge, the headline floats in the
 * middle, and the actions rest on its baseline. Alignment, not more rules.
 */
export function Hero() {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.narrative}>
        <p className={styles.studio}>{hero.eyebrow}</p>
        <h1 id="hero-title" className={styles.title}>
          {hero.titleLines.map((line) => (
            <span key={line} className={styles.line}>
              {line}{" "}
            </span>
          ))}
        </h1>
        <div className={styles.actions}>
          <ButtonLink href={primaryCta.href} block>
            {primaryCta.label}
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} variant="quiet" arrow="down">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>

      <div className={styles.visual}>
        <HeroFigure />
      </div>
    </section>
  );
}
