import {
  siClaude,
  siModelcontextprotocol,
  siPython,
  siRust,
  siGo,
  siFastapi,
  siReact,
  siNextdotjs,
  siTypescript,
  siMysql,
  siOpencv,
  siWireshark,
  siGit,
  siLinux,
  siDocker,
} from "simple-icons";
import { CommandLineIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import { SectionTitle } from "./ui";
import { skills } from "../data";

type Tool = { name: string; path?: string; Fallback?: typeof CommandLineIcon };

const toolGroups: { label: string; tools: Tool[] }[] = [
  {
    label: "IA & agents",
    tools: [
      { name: "Claude Code", path: siClaude.path },
      { name: "Codex", Fallback: CommandLineIcon },
      { name: "MCP", path: siModelcontextprotocol.path },
      { name: "OpenCV", path: siOpencv.path },
    ],
  },
  {
    label: "Langages",
    tools: [
      { name: "Python", path: siPython.path },
      { name: "Rust", path: siRust.path },
      { name: "Go", path: siGo.path },
      { name: "TypeScript", path: siTypescript.path },
    ],
  },
  {
    label: "Web & data",
    tools: [
      { name: "React", path: siReact.path },
      { name: "Next.js", path: siNextdotjs.path },
      { name: "FastAPI", path: siFastapi.path },
      { name: "MySQL", path: siMysql.path },
    ],
  },
  {
    label: "Réseau & ops",
    tools: [
      { name: "Nmap", Fallback: GlobeAltIcon },
      { name: "Wireshark", path: siWireshark.path },
      { name: "Git", path: siGit.path },
      { name: "Linux", path: siLinux.path },
      { name: "Docker", path: siDocker.path },
    ],
  },
];

export function Skills() {
  return (
    <section id="competences" aria-labelledby="competences-title" className="border-t border-border bg-sage">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionTitle id="competences-title" label="Compétences">
          Ce que j&apos;utilise au quotidien.
        </SectionTitle>

        <div data-reveal className="mb-16 grid gap-4 md:grid-cols-2">
          {toolGroups.map((group) => (
            <section
              key={group.label}
              aria-label={group.label}
              className="min-w-0 rounded-card border border-sage-strong bg-surface p-5"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-label">{group.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.tools.map(({ name, path, Fallback }) => (
                  <li
                    key={name}
                    className="flex min-h-11 items-center gap-2 rounded-lg border border-sage-strong bg-background px-3 text-sm font-medium text-foreground"
                  >
                    {path ? (
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 fill-current text-accent">
                        <path d={path} />
                      </svg>
                    ) : Fallback ? (
                      <Fallback aria-hidden="true" className="size-5 shrink-0 text-accent" />
                    ) : null}
                    {name}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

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
