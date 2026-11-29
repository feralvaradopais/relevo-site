import { conversation } from "@/lib/content";
import { SectionHead } from "@/components/site/SectionHead";
import { Conversation } from "./Conversation";
import styles from "./Conversation.module.css";

export function ConversationSection() {
  const c = conversation;
  return (
    <section id={c.id} className={`container ${styles.section}`} aria-labelledby={`${c.id}-title`}>
      <div className={styles.grid}>
        <div className={styles.intro}>
          <SectionHead id={c.id} folio={c.folio} kicker={c.kicker} title={c.title}>
            <p className={styles.lead}>{c.body}</p>
          </SectionHead>
          <p className={styles.direct}>
            <span className="annot">¿Prefieres escribir directo?</span>
            <a className={styles.mail} href={`mailto:${c.email}`}>
              {c.email}
            </a>
          </p>
        </div>
        <Conversation />
      </div>
    </section>
  );
}
