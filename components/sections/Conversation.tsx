"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { conversation as c } from "@/lib/content";
import styles from "./Conversation.module.css";

/*
 * Discovery: one sentence, two questions, a cautious hypothesis,
 * then an email draft the visitor sends themself. Nothing leaves the browser on its own.
 */

type Step = 1 | 2 | 3;

const capabilityHint: Record<string, string> = {
  "el área comercial": "suele haber una oportunidad en conectar los canales por donde llegan pedidos y consultas con tu catálogo y tu ERP",
  operaciones: "probablemente convenga empezar por un flujo de aprobaciones o de documentos, con reglas claras y revisión humana",
  "la gestión de personas": "una Custom App sencilla para solicitudes, turnos o altas podría quitar mucho ida y vuelta",
  "finanzas y administración": "una automatización con revisión humana de las diferencias suele ser un buen primer paso",
  "otra área": "lo primero sería seguir un caso real de principio a fin para ver dónde se pierde el tiempo",
};

function hypothesis(area: string, team: string, tools: string[]) {
  const parts: string[] = [];
  parts.push(`Por lo que cuentas, en ${area} ${capabilityHint[area] ?? capabilityHint["otra área"]}.`);
  const informal = tools.some((t) => t === "WhatsApp" || t === "Correo");
  const sheets = tools.includes("Excel o Sheets");
  if (informal && sheets) {
    parts.push("La información entra por canales informales y termina en hojas de cálculo: antes de automatizar, vale la pena conectar esos puntos.");
  } else if (sheets) {
    parts.push("Si el proceso vive en hojas de cálculo, una herramienta propia o una integración podría darle orden sin cambiar cómo trabaja tu equipo.");
  }
  if (tools.includes("ERP")) parts.push("Como ya usan un ERP, la idea sería integrarse con él, no reemplazarlo.");
  if (tools.includes("Papel")) parts.push("Si parte del registro sigue en papel, digitalizarlo probablemente sea el primer paso.");
  if (team === c.teams[0]) parts.push("Con un equipo pequeño, conviene empezar por algo acotado que se note en el día a día.");
  if (team === c.teams[2]) parts.push("Con más de 20 personas, los permisos y la coordinación pesan tanto como la automatización.");
  return parts;
}

function mailto(area: string, pain: string, team: string, tools: string[]) {
  const body = [
    `En ${area}, lo que más nos quita tiempo es ${pain.trim().replace(/\.$/, "")}.`,
    team ? `Somos ${team.toLowerCase()}.` : "",
    tools.length ? `Hoy trabajamos con: ${tools.join(", ")}.` : "",
    "",
    "La primera hipótesis que me propuso su sitio:",
    ...hypothesis(area, team, tools),
  ]
    .filter((l, i, all) => l !== "" || all[i - 1] !== "")
    .join("\n");
  return `mailto:${c.email}?subject=${encodeURIComponent(c.mailSubject)}&body=${encodeURIComponent(body)}`;
}

export function Conversation() {
  const [step, setStep] = useState<Step>(1);
  const [area, setArea] = useState<string>(c.areas[0]);
  const [pain, setPain] = useState("");
  const [team, setTeam] = useState<string>("");
  const [tools, setTools] = useState<string[]>([]);
  const [error, setError] = useState("");
  const live = useRef<HTMLDivElement>(null);
  const uid = useId();

  const focusStep = () => window.setTimeout(() => live.current?.focus({ preventScroll: false }), 30);

  const submitSentence = (e: FormEvent) => {
    e.preventDefault();
    if (pain.trim().length < 4) {
      setError("Cuéntanos al menos unas palabras sobre lo que les quita tiempo.");
      document.getElementById(`${uid}-pain`)?.focus();
      return;
    }
    setError("");
    setStep(2);
    focusStep();
  };

  const submitContext = (e: FormEvent) => {
    e.preventDefault();
    setStep(3);
    focusStep();
  };

  const restart = () => {
    setStep(1);
    setPain("");
    setTeam("");
    setTools([]);
    focusStep();
  };

  const toggleTool = (t: string) => setTools((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  return (
    <div className={styles.flow}>
      <ol className={styles.progress} aria-label="Pasos">
        {["Tu frase", "Contexto", "Hipótesis"].map((label, i) => (
          <li key={label} data-state={step > i + 1 ? "done" : step === i + 1 ? "current" : "todo"}>
            <span className="annot">{String(i + 1).padStart(2, "0")}</span> {label}
          </li>
        ))}
      </ol>

      <div
        ref={live}
        tabIndex={-1}
        className={styles.stage}
        role="group"
        aria-label={`Paso ${Math.min(step, 3)} de 3`}
      >
        {step === 1 && (
          <form onSubmit={submitSentence} noValidate className={styles.sentenceForm}>
            <p className={styles.sentence}>
              <span className={styles.keep}>
                En{" "}
                <label className="sr-only" htmlFor={`${uid}-area`}>
                  Área de la empresa
                </label>
                <select id={`${uid}-area`} value={area} onChange={(e) => setArea(e.target.value)} className={styles.select}>
                  {c.areas.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
                ,
              </span>{" "}
              lo que más nos quita tiempo es…
            </p>
            <div className={styles.blankRow}>
              <label className="sr-only" htmlFor={`${uid}-pain`}>
                Lo que más les quita tiempo
              </label>
              <textarea
                id={`${uid}-pain`}
                className={styles.blank}
                value={pain}
                rows={2}
                onChange={(e) => setPain(e.target.value)}
                placeholder="pasar a mano los pedidos que llegan por WhatsApp"
                autoComplete="off"
                aria-invalid={Boolean(error) || undefined}
                aria-describedby={error ? `${uid}-err` : undefined}
              />
            </div>
            {error && (
              <p id={`${uid}-err`} className={styles.error}>
                {error}
              </p>
            )}
            <button type="submit" className={styles.primary}>
              Continuar
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={submitContext} className={styles.contextForm}>
            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>¿Cuántas personas participan en ese proceso?</legend>
              <div className={styles.options}>
                {c.teams.map((t) => (
                  <label key={t} className={styles.option}>
                    <input type="radio" name="team" value={t} checked={team === t} onChange={() => setTeam(t)} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className={styles.fieldset}>
              <legend className={styles.legend}>¿Con qué herramientas lo hacen hoy?</legend>
              <div className={styles.options}>
                {c.tools.map((t) => (
                  <label key={t} className={styles.option}>
                    <input type="checkbox" checked={tools.includes(t)} onChange={() => toggleTool(t)} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className={styles.row}>
              <button type="submit" className={styles.primary}>
                Ver una primera hipótesis
              </button>
              <button type="button" className={styles.secondary} onClick={() => setStep(1)}>
                Volver
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className={styles.result}>
            <p className={`annot ${styles.resultLabel}`}>Primera hipótesis</p>
            <blockquote className={styles.echo}>
              <p>
                «En {area}, lo que más nos quita tiempo es {pain.trim().replace(/\.$/, "")}.»
              </p>
            </blockquote>
            <div className={styles.hypothesis}>
              {hypothesis(area, team, tools).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className={styles.caveat}>
              Es una primera hipótesis, no un diagnóstico. Para confirmarla habría que mirar juntos un caso real.
            </p>

            <div className={styles.row}>
              <a className={styles.primary} href={mailto(area, pain, team, tools)}>
                {c.mailCta}
              </a>
              <button type="button" className={styles.secondary} onClick={restart}>
                Empezar de nuevo
              </button>
            </div>
            <p className={`annot ${styles.prototype}`}>{c.mailNote}</p>
          </div>
        )}
      </div>
    </div>
  );
}
