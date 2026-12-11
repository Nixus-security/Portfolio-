"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

// 52 semaines moins 5 semaines de congés payés.
const SEMAINES = 47;
const PROJET = 1500;

const champs = [
  { key: "heures", label: "Heures par semaine sur la tâche, par personne", min: 0, max: 60, step: 0.5, suffix: "h" },
  { key: "personnes", label: "Personnes qui font cette tâche", min: 1, max: 200, step: 1, suffix: "" },
  { key: "cout", label: "Coût horaire chargé", min: 0, max: 300, step: 1, suffix: "€" },
  { key: "part", label: "Part de la tâche confiée à l'IA", min: 0, max: 100, step: 5, suffix: "%" },
] as const;

type Valeurs = Record<(typeof champs)[number]["key"], number>;

const nombre = (n: number) => Math.round(n).toLocaleString("fr-FR");

export function GainCalculator() {
  const id = useId();
  const [v, setV] = useState<Valeurs>({ heures: 5, personnes: 2, cout: 30, part: 50 });

  const heuresAn = v.heures * v.personnes * (v.part / 100) * SEMAINES;
  const eurosAn = heuresAn * v.cout;
  const semainesRetour = eurosAn > 0 ? Math.ceil(PROJET / (eurosAn / SEMAINES)) : null;

  return (
    <div className="grid min-w-0 gap-6 rounded-card border border-border bg-background p-5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
      <form className="grid min-w-0 gap-4" onSubmit={(e) => e.preventDefault()}>
        {champs.map((c) => (
          <div key={c.key} className="min-w-0">
            <label htmlFor={`${id}-${c.key}`} className="text-sm font-semibold text-foreground">
              {c.label}
            </label>
            <div className="mt-1 flex items-center gap-2">
              <input
                id={`${id}-${c.key}`}
                type="number"
                inputMode="decimal"
                min={c.min}
                max={c.max}
                step={c.step}
                value={v[c.key]}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  if (Number.isFinite(n)) setV((old) => ({ ...old, [c.key]: Math.min(c.max, Math.max(c.min, n)) }));
                }}
                className="min-h-11 w-full min-w-0 rounded-md border border-sage-strong bg-surface px-3 text-base tabular-nums text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              />
              {c.suffix && <span className="w-6 shrink-0 text-sm font-semibold text-muted-foreground">{c.suffix}</span>}
            </div>
          </div>
        ))}
      </form>

      <div aria-live="polite" className="flex min-w-0 flex-col justify-center gap-6 border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
        <Resultat valeur={`${nombre(heuresAn)} h`} texte="rendues à votre équipe chaque année" />
        <Resultat valeur={`${nombre(eurosAn)} €`} texte="de temps de travail libéré par an" accent />
        <Resultat
          valeur={semainesRetour ? `${semainesRetour} semaine${semainesRetour > 1 ? "s" : ""}` : "Non calculable"}
          texte={`pour rembourser un projet à ${nombre(PROJET)} €`}
        />
        <p className="text-sm leading-relaxed text-muted-foreground">
          Calcul : heures × personnes × part confiée × {SEMAINES} semaines travaillées. C&apos;est une estimation à partir de
          vos chiffres, pas un résultat client. Le diagnostic mesure la part réelle sur votre tâche.
        </p>
      </div>
    </div>
  );
}

function Resultat({ valeur, texte, accent }: { valeur: string; texte: string; accent?: boolean }) {
  return (
    <p className="min-w-0">
      <span key={valeur} className={cn("num-pop block font-display tabular-nums text-4xl font-extrabold tracking-tight md:text-5xl", accent ? "text-accent" : "text-foreground")}>
        {valeur}
      </span>
      <span className="mt-1 block text-base text-muted-foreground">{texte}</span>
    </p>
  );
}
