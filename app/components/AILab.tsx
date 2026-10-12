import { aiProjects } from "../data";
import AnimatedContent from "./reactbits/AnimatedContent";
import ShinyText from "./reactbits/ShinyText";
import SpotlightCard from "./reactbits/SpotlightCard";

export function AILab() {
  return (
    <section id="ia" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <AnimatedContent distance={40}>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-faint">
          IA & Machine Learning
        </span>
        <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
          <ShinyText
            text="Des modèles qui apprennent."
            speed={3}
            color="#9b5de5"
            shineColor="#ffffff"
            className="font-display text-4xl font-semibold sm:text-5xl"
          />
        </h2>
      </AnimatedContent>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {aiProjects.map((p, i) => (
          <AnimatedContent key={p.title} distance={40} delay={i * 0.08}>
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="group block h-full">
              <SpotlightCard
                className="flex h-full flex-col !p-6 transition-colors group-hover:border-gold/40"
                spotlightColor="rgba(155, 93, 229, 0.18)"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
                    {p.subtitle}
                  </span>
                  <span className="font-mono text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold text-cream">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-line bg-ink px-2.5 py-1 font-mono text-[0.68rem] text-cream/80"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </a>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}
