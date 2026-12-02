import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import { Badge } from "@/components/ui/badge";
import { SectionTitle, TextLink } from "./ui";
import { otherProjects } from "../data";

export function OtherProjects() {
  return (
    <section id="projets" aria-labelledby="projets-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
      <SectionTitle id="projets-title" label="Autres projets">
        Réseau, LLM et projets d&apos;école.
      </SectionTitle>

      <ul className="divide-y divide-border border-y border-border">
        {otherProjects.map((p, i) => (
          <li key={p.title} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties} className="grid gap-3 py-6 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_auto] md:items-center md:gap-8">
            <h3 className="font-display text-lg font-bold text-foreground">{p.title}</h3>
            <div className="min-w-0">
              <p className="text-muted-foreground">{p.description}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Badge key={s}>{s}</Badge>
                ))}
              </div>
            </div>
            <TextLink href={p.github} external>
              GitHub <ArrowTopRightOnSquareIcon className="size-4" aria-hidden="true" />
              <span className="sr-only">, projet {p.title}</span>
            </TextLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
