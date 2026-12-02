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
  siMediapipe,
  siWireshark,
  siGit,
  siLinux,
  siDocker,
} from "simple-icons";
import { CommandLineIcon, GlobeAltIcon, EyeIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { SectionTitle } from "./ui";
import { skills } from "../data";

type Tool = { name: string; path?: string; Fallback?: typeof CommandLineIcon };
type Layer = { n: string; name: string; note: string; tools: Tool[] };

// Du haut (ce que voit l'utilisateur) vers le bas (la machine), comme un modèle OSI.
const layers: Layer[] = [
  {
    n: "05",
    name: "Agents IA",
    note: "Claude Code certifié. Harnais sur mesure, sous-agents, serveurs MCP et économie de tokens.",
    tools: [
      { name: "Claude Code", path: siClaude.path },
      { name: "Codex", Fallback: CommandLineIcon },
      { name: "MCP", path: siModelcontextprotocol.path },
    ],
  },
  {
    n: "04",
    name: "Modèles",
    note: "Machine learning appliqué, vision par ordinateur, backtesting sur API de courtiers.",
    tools: [
      { name: "OpenCV", path: siOpencv.path },
      { name: "MediaPipe", path: siMediapipe.path },
      { name: "dlib", Fallback: EyeIcon },
    ],
  },
  {
    n: "03",
    name: "Langages",
    note: "Rust quand chaque milliseconde compte, Python pour prototyper vite.",
    tools: [
      { name: "Python", path: siPython.path },
      { name: "Rust", path: siRust.path },
      { name: "Go", path: siGo.path },
      { name: "TypeScript", path: siTypescript.path },
    ],
  },
  {
    n: "02",
    name: "Applications",
    note: "Interfaces web, API et bases de données autour des modèles.",
    tools: [
      { name: "React", path: siReact.path },
      { name: "Next.js", path: siNextdotjs.path },
      { name: "FastAPI", path: siFastapi.path },
      { name: "MySQL", path: siMysql.path },
    ],
  },
  {
    n: "01",
    name: "Systèmes et réseau",
    note: "Analyse de trafic, conteneurs, services systemd et versionnage.",
    tools: [
      { name: "Linux", path: siLinux.path },
      { name: "Docker", path: siDocker.path },
      { name: "Git", path: siGit.path },
      { name: "Wireshark", path: siWireshark.path },
      { name: "Nmap", Fallback: GlobeAltIcon },
    ],
  },
];

// Un point de contrôle par couche, aligné sur elle dans la grille.
const security = [
  "Injection de prompt, permissions des outils",
  "Fuite de données des modèles",
  "Gestion des secrets",
  "Authentification biométrique",
  "Scan et analyse de trafic",
];

const mono = "font-[family-name:var(--font-plex-mono)]";

function ToolChip({ tool, inverted }: { tool: Tool; inverted?: boolean }) {
  const { name, path, Fallback } = tool;
  return (
    <li
      className={`flex min-h-9 items-center gap-2 rounded-lg border px-3 text-sm md:min-h-11 font-medium ${
        inverted ? "border-sage/40 bg-sage text-foreground" : "border-sage-strong bg-background text-foreground"
      }`}
    >
      {path ? (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0 fill-current text-accent">
          <path d={path} />
        </svg>
      ) : Fallback ? (
        <Fallback aria-hidden="true" className="size-4 shrink-0 text-accent" />
      ) : null}
      {name}
    </li>
  );
}

export function Skills() {
  return (
    <section id="competences" aria-labelledby="competences-title" className="border-t border-border bg-sage">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <SectionTitle id="competences-title" label="Compétences">
          Toute la pile, de l&apos;agent jusqu&apos;au réseau.
        </SectionTitle>

        <div
          data-reveal
          className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:grid-rows-[auto_repeat(5,auto)] lg:gap-x-4 lg:gap-y-3"
        >
          <div
            aria-hidden="true"
            className={`${mono} hidden items-end gap-6 border border-transparent px-5 pb-1 text-xs uppercase tracking-[0.15em] text-label lg:grid lg:grid-cols-[3.5rem_minmax(0,15rem)_minmax(0,1fr)]`}
          >
            <span>Couche</span>
            <span>Rôle</span>
            <span className="text-right">Outils</span>
          </div>

          <ol
            className="grid min-w-0 gap-3 lg:col-start-1 lg:row-span-5 lg:row-start-2 lg:grid-rows-subgrid"
            aria-label="Compétences par couche, de la plus haute à la plus basse"
          >
            {layers.map((layer, i) => {
              const top = i === 0;
              return (
                <li
                  key={layer.n}
                  className={`grid min-w-0 grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-4 rounded-card border border-foreground p-5 shadow-[4px_4px_0_var(--color-accent)] md:grid-cols-[3.5rem_minmax(0,15rem)_minmax(0,1fr)] md:items-center md:gap-6 ${
                    top ? "bg-accent text-background" : "bg-surface text-foreground"
                  }`}
                >
                  <span aria-hidden="true" className={`${mono} pt-0.5 text-xl md:pt-0 md:text-2xl ${top ? "text-sage" : "text-label"}`}>
                    {layer.n}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-extrabold tracking-tight">
                      <span className="sr-only">Couche {layer.n} : </span>
                      {layer.name}
                    </h3>
                    <p className={`mt-1 text-sm ${top ? "text-sage" : "text-muted-foreground"}`}>{layer.note}</p>
                  </div>
                  <ul className="col-span-2 flex min-w-0 flex-wrap gap-2 md:col-span-1 md:justify-end" aria-label={`Outils : ${layer.name}`}>
                    {layer.tools.map((t) => (
                      <ToolChip key={t.name} tool={t} inverted={top} />
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>

          <div className="mt-4 grid min-w-0 rounded-card border border-foreground bg-foreground px-6 pb-2 text-background shadow-[4px_4px_0_var(--color-accent)] lg:col-start-2 lg:row-span-6 lg:row-start-1 lg:mt-0 lg:grid-rows-subgrid lg:pb-0">
            <div className="pt-5 pb-4 lg:pb-1">
              <h3 className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight">
                <ShieldCheckIcon aria-hidden="true" className="size-6 shrink-0 text-sage" />
                Sécurité
              </h3>
              <p className="mt-1 text-sm text-sage">Un contrôle à chaque couche.</p>
            </div>
            <ul className="grid lg:row-span-5 lg:grid-rows-subgrid">
              {security.map((s, i) => (
                <li key={s} className="flex items-center gap-3 border-t border-sage/25 py-3 text-sm font-medium">
                  <span className={`${mono} w-6 shrink-0 text-xs text-sage`}>
                    <span className="sr-only">Couche </span>
                    {layers[i].n}
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground">Langues</h3>
            <dl className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
              {skills.languages.map((l) => (
                <div key={l.name} className="min-w-0 rounded-card border border-sage-strong bg-surface p-3 sm:p-4">
                  <dt className="font-display text-sm font-extrabold text-foreground min-[400px]:text-base">{l.name}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{l.level}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-foreground">Savoir-être</h3>
            <p className="mt-4 text-muted-foreground">
              {skills.soft.join(", ")}. Des qualités travaillées dans la vente et l&apos;accueil, avant la cybersécurité.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
