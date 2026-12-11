import { aiExpertise } from "../data";

export function AIExpertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="min-w-0 lg:sticky lg:top-12 lg:self-start">
          <p className="text-sm font-semibold text-sage-strong">Ce que je vous apporte</p>
          <h2 id="expertise-title" className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            Une IA qui travaille chez vous, sans vous exposer
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-sage">
            J&apos;installe, j&apos;entraîne et je sécurise des IA locales et des agents. En stage comme pour un client, je vise
            des résultats fiables, des systèmes sûrs et un coût maîtrisé.
          </p>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {[
              { valeur: "0 €", texte: "par requête en local" },
              { valeur: "0", texte: "donnée envoyée à un tiers" },
              { valeur: "×120", texte: "au mieux, entraînement accéléré en Rust" },
            ].map((c) => (
              <div key={c.texte} className="min-w-0 border-t border-white/25 pt-3">
                <dt className="font-display text-3xl font-extrabold tracking-tight tabular-nums">{c.valeur}</dt>
                <dd className="mt-1 text-sm leading-snug text-sage">{c.texte}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ol className="min-w-0 divide-y divide-white/15 border-y border-white/15">
          {aiExpertise.map((item, i) => (
            <li key={item.title} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-6">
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
