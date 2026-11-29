"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CatalogDemo.module.css";

/*
 * Catalog Intelligence — interactive prototype with synthetic data.
 * A scripted simulation: no model, no network. Findings are predefined so the
 * demo is honest about what it is; nothing changes without the user's approval.
 */

type Field = "name" | "category" | "size";
type Row = { sku: string; name: string; category: string; size: string };
type Finding = {
  id: string;
  sku: string;
  field: Field;
  kind: string;
  observed: string;
  proposal: string;
  value: string;
};

const ROWS: Row[] = [
  { sku: "SKU-1042", name: "Café de altura molido 500 g", category: "Despensa › Café", size: "1 kg" },
  { sku: "SKU-1043", name: "Aceite de oliva extra virgen 750 ml", category: "", size: "750 ml" },
  { sku: "SKU-1044", name: "galletas AVENA 12u", category: "Despensa › Galletas", size: "12 u" },
  { sku: "SKU-1045", name: "Té verde, 20 sobres", category: "Despensa › Infusiones", size: "20 sobres" },
  { sku: "SKU-1046", name: "Arroz integral 1 kg", category: "Despensa › Granos", size: "1 kg" },
  { sku: "SKU-1051", name: "ARROZ INTEGRAL 1KG", category: "Despensa › Granos", size: "1 kg" },
];

const FINDINGS: Finding[] = [
  {
    id: "f1",
    sku: "SKU-1042",
    field: "size",
    kind: "Contradicción",
    observed: "El nombre dice 500 g; el peso, 1 kg.",
    proposal: "Corregir el peso a 500 g.",
    value: "500 g",
  },
  {
    id: "f2",
    sku: "SKU-1043",
    field: "category",
    kind: "Atributo faltante",
    observed: "Sin categoría: no aparece en los filtros.",
    proposal: "Asignar «Despensa › Aceites».",
    value: "Despensa › Aceites",
  },
  {
    id: "f3",
    sku: "SKU-1044",
    field: "name",
    kind: "Formato inconsistente",
    observed: "Mayúsculas mezcladas y unidad abreviada.",
    proposal: "Normalizar a «Galletas de avena, 12 unidades».",
    value: "Galletas de avena, 12 unidades",
  },
  {
    id: "f4",
    sku: "SKU-1051",
    field: "name",
    kind: "Posible duplicado",
    observed: "Igual a SKU-1046, escrito distinto.",
    proposal: "Marcarlo para fusionar con SKU-1046.",
    value: "Duplicado de SKU-1046",
  },
];

type Phase = "idle" | "scanning" | "review";
type Decision = "pending" | "approved" | "dismissed";

export function CatalogDemo() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [scan, setScan] = useState(-1);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [announce, setAnnounce] = useState("");
  const firstProposal = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(timer.current), []);

  const start = () => {
    setDecisions({});
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      finish();
      return;
    }
    setPhase("scanning");
    setAnnounce("Revisando el catálogo…");
    let i = 0;
    setScan(0);
    timer.current = window.setInterval(() => {
      i += 1;
      if (i >= ROWS.length) {
        window.clearInterval(timer.current);
        finish();
      } else setScan(i);
    }, 260);
  };

  const finish = () => {
    setScan(-1);
    setPhase("review");
    setAnnounce(`Revisión terminada: ${FINDINGS.length} propuestas esperan tu decisión.`);
    window.setTimeout(() => firstProposal.current?.focus({ preventScroll: true }), 60);
  };

  const decide = (f: Finding, d: Decision) => {
    setDecisions((prev) => ({ ...prev, [f.id]: d }));
    setAnnounce(d === "approved" ? `Aprobado: ${f.proposal}` : `Descartado. ${f.sku} se mantiene sin cambios.`);
    // The decided buttons disappear: keep keyboard focus moving forward.
    window.setTimeout(() => {
      const next = root.current?.querySelector<HTMLButtonElement>("[data-approve]") ?? root.current?.querySelector<HTMLButtonElement>("[data-reset]");
      next?.focus({ preventScroll: true });
    }, 30);
  };

  const reset = () => {
    window.clearInterval(timer.current);
    setPhase("idle");
    setScan(-1);
    setDecisions({});
    setAnnounce("Demo reiniciada.");
  };

  const reviewed = Object.values(decisions).filter((d) => d !== "pending").length;
  const findingFor = (sku: string) => FINDINGS.find((f) => f.sku === sku);

  const cellValue = (row: Row, field: Field) => {
    const f = findingFor(row.sku);
    if (f && f.field === field && decisions[f.id] === "approved") return { text: f.value, changed: true };
    return { text: row[field], changed: false };
  };

  return (
    <div ref={root} className={styles.demo} data-phase={phase}>
      <div className={styles.bar}>
        <span className={`annot ${styles.barTitle}`}>catalogo_tienda.csv</span>
        <span className={`annot ${styles.barMeta}`}>{ROWS.length} productos · datos sintéticos</span>
      </div>

      <div className={styles.body}>
        <table className={styles.table}>
          <caption className="sr-only">Catálogo de ejemplo con datos sintéticos</caption>
          <thead>
            <tr>
              <th scope="col">SKU</th>
              <th scope="col">Producto</th>
              <th scope="col">Categoría</th>
              <th scope="col">Contenido</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => {
              const f = findingFor(row.sku);
              const flagged = phase === "review" && f;
              const state = f ? decisions[f.id] ?? "pending" : undefined;
              return (
                <tr
                  key={row.sku}
                  data-scan={scan === i || undefined}
                  data-flag={flagged ? state : undefined}
                >
                  <td className={styles.sku}>{row.sku}</td>
                  {(["name", "category", "size"] as Field[]).map((field) => {
                    const v = cellValue(row, field);
                    const hit = flagged && f?.field === field;
                    return (
                      <td key={field} data-hit={hit || undefined} data-changed={v.changed || undefined}>
                        {v.text || <span className={styles.empty}>sin dato</span>}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className={styles.panel}>
          {phase === "idle" && (
            <div className={styles.intro}>
              <p>Seis productos. Cuatro errores que cuestan ventas.</p>
              <button type="button" className={styles.run} onClick={start}>
                Revisar catálogo
              </button>
            </div>
          )}

          {phase === "scanning" && <p className={`annot ${styles.scanning}`}>Revisando fila {scan + 1} de {ROWS.length}…</p>}

          {phase === "review" && (
            <>
              <p className={`annot ${styles.summary}`}>
                {reviewed} de {FINDINGS.length} propuestas revisadas
              </p>
              <ol className={styles.findings}>
                {FINDINGS.map((f, i) => {
                  const d = decisions[f.id] ?? "pending";
                  return (
                    <li key={f.id} className={styles.finding} data-state={d}>
                      <p className={`annot ${styles.kind}`}>
                        {f.kind} · {f.sku}
                      </p>
                      <p className={styles.observed}>{f.observed}</p>
                      <p className={styles.proposal}>
                        <span className={styles.proposalLabel}>Propuesta:</span> {f.proposal}
                      </p>
                      {d === "pending" ? (
                        <div className={styles.actions}>
                          <button
                            type="button"
                            ref={i === 0 ? firstProposal : undefined}
                            className={styles.approve}
                            data-approve
                            onClick={() => decide(f, "approved")}
                          >
                            Aprobar<span className="sr-only">: {f.proposal}</span>
                          </button>
                          <button type="button" className={styles.dismiss} onClick={() => decide(f, "dismissed")}>
                            Descartar<span className="sr-only"> la propuesta para {f.sku}</span>
                          </button>
                        </div>
                      ) : (
                        <p className={`annot ${styles.outcome}`}>
                          {d === "approved" ? "✓ Aprobado por ti" : "Descartado · se mantiene"}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ol>
              <div className={styles.footer}>
                <p className={styles.footnote}>
                  {reviewed === FINDINGS.length
                    ? "Listo. En un sistema real, cada decisión queda registrada."
                    : "Nada se modifica sin tu aprobación."}
                </p>
                <button type="button" className={styles.reset} data-reset onClick={reset}>
                  Reiniciar demo
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  );
}
