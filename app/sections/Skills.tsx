import { SectionTitle } from "./ui";
import { skills } from "../data";

export function Skills() {
  return (
    <section id="competences" aria-labelledby="competences-title" className="border-t border-border bg-sage">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionTitle id="competences-title" label="Compétences">
          Ce que j&apos;utilise au quotidien.
        </SectionTitle>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <ul data-reveal className="grid gap-x-10 sm:grid-cols-2">
            {skills.tech.map((s) => (
              <li key={s.name} className="flex items-baseline justify-between gap-4 border-b border-sage-strong py-3">
                <span className="flex min-w-0 items-baseline gap-3 font-medium text-foreground">
                  <span className="size-1.5 shrink-0 translate-y-[-2px] rounded-full bg-accent" aria-hidden="true" />
                  {s.name}
                </span>
                <span className="shrink-0 text-sm text-muted-foreground">{s.level}</span>
              </li>
            ))}
          </ul>

          <div data-reveal style={{ "--d": "150ms" } as React.CSSProperties} className="space-y-10">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground">Langues</h3>
              <dl className="mt-4 space-y-3">
                {skills.languages.map((l) => (
                  <div key={l.name} className="flex justify-between gap-4 border-b border-sage-strong pb-3">
                    <dt className="font-semibold text-foreground">{l.name}</dt>
                    <dd className="text-muted-foreground">{l.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground">Savoir-être</h3>
              <p className="mt-4 text-muted-foreground">
                {skills.soft.join(", ")}. Des qualités travaillées dans la vente et l&apos;accueil avant la cybersécurité.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
