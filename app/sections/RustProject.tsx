import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { Badge } from "@/components/ui/badge";
import { SectionTitle, TextLink } from "./ui";
import { rustProject } from "../data";

const fmt = (ms: number) => `${ms.toLocaleString("fr-FR")} ms`;

export function RustProject() {
  return (
    <section id="projet-rust" aria-labelledby="projet-rust-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <SectionTitle id="projet-rust-title" label="Projet phare">
        {rustProject.title}
      </SectionTitle>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div data-reveal className="min-w-0">
          <p className="text-lg leading-relaxed text-muted-foreground">{rustProject.intro}</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">{rustProject.extras}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Rust", "Python", "NumPy", "SIMD", "Multithreading", "three.js"].map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
          <TextLink href={rustProject.github} external className="mt-4">
            Voir le dépôt GitHub <ArrowTopRightOnSquareIcon className="size-4" aria-hidden="true" />
          </TextLink>
        </div>

        <figure data-reveal style={{ "--d": "150ms" } as React.CSSProperties} className="min-w-0 rounded-card bg-sage p-6 md:p-8">
          <figcaption className="text-sm font-semibold uppercase tracking-[0.15em] text-foreground">
            Temps d&apos;entraînement, Python contre Rust
          </figcaption>
          <ul className="mt-6 space-y-8">
            {rustProject.benchmarks.map((b) => (
              <li key={b.model}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-display text-lg font-bold text-foreground">{b.model}</p>
                  <p className="font-display text-2xl font-extrabold text-accent">{b.speedup}</p>
                </div>
                <div className="mt-3 space-y-2">
                  {[
                    { lang: "Python", ms: b.python, bar: "bg-muted-foreground" },
                    { lang: "Rust", ms: b.rust, bar: "bg-accent" },
                  ].map((row) => (
                    <div key={row.lang} className="grid grid-cols-[4rem_minmax(0,1fr)_4.5rem] items-center gap-3 text-sm">
                      <span className="text-muted-foreground">{row.lang}</span>
                      <span className="block h-3 rounded-full bg-sage-strong">
                        <span
                          className={`block h-3 rounded-full ${row.bar}`}
                          style={{ width: `${Math.max((row.ms / b.python) * 100, 1.5)}%` }}
                        />
                      </span>
                      <span className="text-right font-medium tabular-nums text-foreground">{fmt(row.ms)}</span>
                    </div>
                  ))}
                  <p className="text-sm text-muted-foreground">R² test identique : {b.r2}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-sage-strong pt-4 text-xs text-muted-foreground">{rustProject.note}</p>
        </figure>
      </div>

      <div data-reveal className="mt-12 border-t border-border pt-8">
        <h3 className="font-display text-xl font-bold text-foreground">Comment Rust va plus vite</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{rustProject.techniques.join(" ")}</p>
      </div>
    </section>
  );
}
