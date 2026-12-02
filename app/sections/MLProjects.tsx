import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { Badge } from "@/components/ui/badge";
import { SectionTitle, TextLink } from "./ui";
import { aiProjects } from "../data";

export function MLProjects() {
  return (
    <section id="projets-ia" aria-labelledby="projets-ia-title" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionTitle id="projets-ia-title" label="Autres projets ML / IA">
          Du modèle à l&apos;outil qui tourne sur un serveur.
        </SectionTitle>

        <div className="space-y-16">
          {aiProjects.map((p, i) => (
            <article
              data-reveal
              key={p.title}
              className={`grid gap-8 border-t border-border pt-10 lg:gap-16 ${
                i % 2 ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]" : "lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]"
              }`}
            >
              <div className={`min-w-0 ${i % 2 ? "lg:order-2" : ""}`}>
                <p className="text-sm font-semibold text-label">{p.subtitle}</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-foreground md:text-3xl">{p.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
                <TextLink href={p.github} external className="mt-4">
                  Voir le dépôt GitHub <ArrowTopRightOnSquareIcon className="size-4" aria-hidden="true" />
                </TextLink>
              </div>

              <div className={`min-w-0 rounded-card bg-sage p-6 md:p-8 ${i % 2 ? "lg:order-1" : ""}`}>
                <p className="text-base leading-relaxed text-foreground md:text-lg">{p.description}</p>
                <ul className="mt-6 space-y-3 border-t border-sage-strong pt-6">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm text-muted-foreground md:text-base">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
