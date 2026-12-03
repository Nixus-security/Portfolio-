import { aiExpertise } from "../data";

export function AIExpertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div data-reveal className="min-w-0 lg:sticky lg:top-12 lg:self-start">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage-strong">Ce que je vous apporte</p>
          <h2 id="expertise-title" className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Une IA qui travaille pour vous, sans vous exposer.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-sage">
            J&apos;utilise les harnais d&apos;agents au quotidien. En stage, je les mets au service de trois objectifs : des
            résultats fiables, des systèmes sûrs et un coût maîtrisé.
          </p>
        </div>

        <ol className="min-w-0 divide-y divide-white/15 border-y border-white/15">
          {aiExpertise.map((item, i) => (
            <li key={item.title} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-6">
              <span className="font-display text-2xl font-light text-sage-strong" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-sage">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
