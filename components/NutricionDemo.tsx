"use client";

import { useState } from "react";
import { useT } from "@/lib/LanguageContext";

type Objetivo = "perder" | "mantener" | "ganar";
type Sesion = "descanso" | "casa" | "gym";

export default function NutricionDemo() {
  const t = useT();
  const d = t.nutricion.demo;
  const [peso, setPeso] = useState(74);
  const [objetivo, setObjetivo] = useState<Objetivo>("mantener");
  const [sesion, setSesion] = useState<Sesion>("gym");

  // Exact Mifflin-St Jeor + ISSN logic from app/nutricion/lib/datos/repositorio_nutricion.dart
  const tmb = 10 * peso + 6.25 * 172 - 5 * 26 - 40;
  const mantenimiento = Math.round(tmb * 1.55);
  const baseKcal =
    objetivo === "perder"
      ? Math.min(4200, Math.max(1400, mantenimiento - 420))
      : objetivo === "ganar"
        ? Math.min(5000, Math.max(1800, mantenimiento + 300))
        : Math.min(4500, Math.max(1500, mantenimiento));

  const extraKcal = sesion === "gym" ? 220 : sesion === "casa" ? 100 : 0;
  const kcal = baseKcal + extraKcal;

  const protMult = objetivo === "perder" ? 2.1 : objetivo === "ganar" ? 1.9 : 1.8;
  const protG = Math.round(peso * protMult);
  const grasasG = Math.min(130, Math.max(45, Math.round(peso * 0.85)));
  const carbsG = Math.round(Math.min(2800, Math.max(240, baseKcal - protG * 4 - grasasG * 9)) / 4) + Math.round(extraKcal / 4);

  const summary =
    sesion === "gym"
      ? d.summaryGym(extraKcal, Math.round(extraKcal / 4))
      : sesion === "casa"
        ? d.summaryCasa(extraKcal, Math.round(extraKcal / 4))
        : d.summaryRest;

  return (
    <section className="tool-card">
      <div className="tool-head">
        <h2>{d.title}</h2>
        <span>{d.subtitle}</span>
      </div>

      <div className="prog-row" style={{ gridTemplateColumns: "1fr 1.3fr 1.3fr" }}>
        <div className="prog-field">
          <label>{d.weightLabel}</label>
          <div className="stepper">
            <button type="button" aria-label="−" onClick={() => setPeso((p) => Math.max(45, p - 1))}>
              −
            </button>
            <output>{peso} kg</output>
            <button type="button" aria-label="+" onClick={() => setPeso((p) => Math.min(140, p + 1))}>
              +
            </button>
          </div>
        </div>

        <div className="prog-field">
          <label>{d.goalLabel}</label>
          <div className="seg-row">
            {(["perder", "mantener", "ganar"] as const).map((g) => (
              <button
                key={g}
                type="button"
                className={`seg-btn${objetivo === g ? " active" : ""}`}
                onClick={() => setObjetivo(g)}
              >
                {d.goals[g]}
              </button>
            ))}
          </div>
        </div>

        <div className="prog-field">
          <label>{d.sessionLabel}</label>
          <div className="seg-row">
            {(["descanso", "casa", "gym"] as const).map((s) => (
              <button
                key={s}
                type="button"
                className={`seg-btn${sesion === s ? " active" : ""}`}
                onClick={() => setSesion(s)}
              >
                {d.sessions[s]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="prog-result" aria-live="polite">
        <div className="tool-note" style={{ margin: "0 0 6px" }}>
          {d.resultLabel}
        </div>
        <div className="macro-grid">
          <div className="macro-box">
            <small>{d.kcal}</small>
            <b>{kcal} kcal</b>
          </div>
          <div className="macro-box">
            <small>{d.prot}</small>
            <b>{protG} g</b>
          </div>
          <div className="macro-box">
            <small>{d.carbs}</small>
            <b>{carbsG} g</b>
          </div>
          <div className="macro-box">
            <small>{d.fats}</small>
            <b>{grasasG} g</b>
          </div>
        </div>
        <p>{summary}</p>
      </div>
      <p className="tool-note">{d.note}</p>
    </section>
  );
}
