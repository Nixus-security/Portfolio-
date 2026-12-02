"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { scenes } from "./scenes";
import { measure, subscribe } from "./progress";

// Positions des sujets autour de l'objet central (en % de l'écran), en partant du haut à gauche.
const SLOTS = [
  "left-[6%] top-[42%]",
  "right-[6%] top-[30%]",
  "left-[10%] bottom-[22%]",
  "right-[8%] bottom-[30%]",
  "left-[30%] bottom-[10%]",
  "right-[26%] bottom-[12%]",
];

export function Interlude({ id }: { id: string }) {
  const def = scenes.find((s) => s.id === id)!;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = -1;
    return subscribe(() => {
      const { progress, presence } = measure(el);
      if (presence <= 0 && last === 0) return;
      if (Math.abs(progress - last) > 0.001) {
        el.style.setProperty("--p", progress.toFixed(4));
        last = progress;
      }
    });
  }, []);

  const step = 0.6 / def.topics.length;

  return (
    <section
      ref={ref}
      id={`scene-${def.id}`}
      aria-label={def.label}
      className="interlude relative h-[200svh] md:h-[220svh]"
      style={{ "--p": 0 } as CSSProperties}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="mx-auto flex h-full max-w-6xl flex-col px-4 pt-16 sm:px-6 md:pt-20 interlude-pad">
          <div className="interlude-head max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-label">
              {def.index} · {def.label}
            </p>
            <p className="interlude-title mt-3 font-display text-[1.65rem] leading-tight font-extrabold tracking-tight text-foreground min-[400px]:text-3xl md:text-4xl lg:text-5xl">{def.title}</p>
          </div>
        </div>

        <ul className="interlude-topics absolute inset-0 hidden md:block" aria-label={`Sujets : ${def.label}`}>
          {def.topics.map((t, i) => (
            <li
              key={t}
              className={`interlude-topic absolute ${SLOTS[i % SLOTS.length]}`}
              style={{ "--at": (0.12 + i * step).toFixed(3) } as CSSProperties}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-foreground bg-surface px-4 py-2 text-sm font-medium text-foreground shadow-[3px_3px_0_var(--color-accent)]">
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                {t}
              </span>
            </li>
          ))}
        </ul>

        <ul className="interlude-topics absolute inset-x-4 bottom-8 flex flex-wrap gap-2 md:hidden" aria-label={`Sujets : ${def.label}`}>
          {def.topics.map((t, i) => (
            <li key={t} className="interlude-topic" style={{ "--at": (0.12 + i * step).toFixed(3) } as CSSProperties}>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-foreground bg-surface px-3 py-1.5 text-xs font-medium text-foreground shadow-[2px_2px_0_var(--color-accent)]">
                <span className="size-1 rounded-full bg-accent" aria-hidden="true" />
                {t}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
