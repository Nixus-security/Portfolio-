import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { ServicesStageLoader } from "@/components/services/StageLoader";
import { GainCalculator } from "@/components/services/GainCalculator";
import { RevealObserver } from "@/components/scroll/RevealObserver";
import { cn } from "@/lib/utils";
import { PrimaryButton, SecondaryButton, TextLink, focusRing } from "../sections/ui";
import { profile } from "../data";
import { SERVICES_PUBLIES, demoSecurite, servicesVisibles } from "./config";

export const metadata: Metadata = {
  title: "IA locale et agents IA sur mesure | Anthony Nagul",
  description:
    "IA installée sur vos machines, entraînée sur vos données : 0 € par requête, aucune donnée envoyée. Pour les entreprises, à Lyon et à distance.",
  alternates: { canonical: "/services" },
  robots: { index: SERVICES_PUBLIES, follow: SERVICES_PUBLIES },
};

type Offre = {
  nom: string;
  duree: string;
  prix: string;
  precision?: string;
  livrable: string;
  scene?: string;
  note?: string;
  securite?: boolean;
};

const offres: Offre[] = [
  {
    nom: "IA locale installée chez vous",
    duree: "Sur votre poste ou votre serveur",
    prix: "Sur devis",
    precision: "Prix fixé après le diagnostic, selon votre matériel et vos documents.",
    livrable:
      "Un modèle open source installé sur votre poste ou votre serveur, relié à vos documents. Il fonctionne sans abonnement et sans envoyer vos données à un fournisseur d'IA. Mode d'emploi et 1 h de prise en main.",
    scene: "serveur",
  },
  {
    nom: "Modèle entraîné sur vos données",
    duree: "Pour une tâche précise",
    prix: "Sur devis",
    precision: "Prix fixé après le diagnostic, selon le volume d'exemples à préparer.",
    livrable:
      "Un modèle réglé pour une seule tâche (trier des documents, extraire des champs, prévoir une valeur), avec ses scores mesurés sur des données qu'il n'a jamais vues. Le modèle vous appartient.",
    note: "Le banc en haut de page montre ce cycle : vos documents entrent, le modèle apprend, l'erreur baisse et la précision monte.",
  },
  {
    nom: "Diagnostic IA",
    duree: "1 jour",
    prix: "400 €",
    precision: "Déduits de la commande qui suit, si vous en passez une.",
    livrable: "Trois tâches de votre entreprise à automatiser, classées par gain et par risque.",
  },
  {
    nom: "Automatisation ou agent livré",
    duree: "3 à 5 jours",
    prix: "900 à 1 500 €",
    livrable:
      "Une tâche automatisée, avec validation humaine des actions sensibles. Un mode d'emploi, 1 h de prise en main et 2 semaines de corrections.",
  },
  {
    nom: "Agent de code pour une équipe technique",
    duree: "2 jours",
    prix: "1 200 €",
    livrable: "Claude Code configuré selon les règles de votre équipe : skills, hooks, sous-agents et MCP.",
  },
  {
    nom: "Revue de sécurité d'un assistant IA",
    duree: "2 à 3 jours",
    prix: "600 à 1 200 €",
    livrable: "Les failles trouvées, classées par gravité, leurs correctifs, puis un nouveau test après correction.",
    securite: true,
  },
  {
    nom: "Maintenance",
    duree: "Une demi-journée par mois",
    prix: "120 € par mois",
    livrable: "Surveillance, corrections et un point chaque mois.",
  },
];

const conditions = [
  { titre: "Autorisation écrite", texte: "Je ne teste la sécurité d'un système qu'avec votre autorisation écrite, signée avant le premier test." },
  { titre: "Coûts d'API", texte: "Une IA locale n'en a pas. Si vous choisissez un modèle en ligne, ses coûts d'API sont payés par vous, directement au fournisseur." },
  { titre: "Matériel", texte: "Je vérifie d'abord si votre machine suffit. Sinon, je vous dis quoi acheter avant de commencer. Le matériel reste à votre charge." },
  { titre: "Portée d'une revue", texte: "Une revue de sécurité couvre ce qui a été testé, à sa date. Elle ne garantit pas l'absence de faille." },
  { titre: "Prix nets", texte: "TVA non applicable, art. 293 B du CGI. Le prix est fixé avant de commencer." },
];

const local = offres.slice(0, 2);
const autres = offres.slice(2);

const darkFocus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-foreground";
const darkButton = `mt-8 inline-flex min-h-12 items-center gap-2 rounded-md bg-background px-6 text-base font-semibold text-foreground shadow-sm transition-[background-color,transform,box-shadow] hover:-translate-y-px hover:bg-sage hover:shadow-md active:translate-y-0 active:bg-sage-strong active:shadow-none ${darkFocus}`;
const darkLink = `inline-flex min-h-11 items-center rounded-md font-semibold text-background underline decoration-white/40 decoration-2 underline-offset-4 transition-colors hover:decoration-background ${darkFocus}`;

const mailto = (objet: string) => `mailto:${profile.email}?subject=${encodeURIComponent(objet)}`;

const contacts = [
  { label: "E-mail", value: profile.email, href: mailto("Diagnostic IA") },
  { label: "Téléphone", value: profile.phone, href: `tel:+33${profile.phone.replace(/\s/g, "").slice(1)}` },
  { label: "LinkedIn", value: "anthony-n-167767285", href: profile.linkedin, external: true },
];

const mono = "font-[family-name:var(--font-plex-mono)]";
const navLink = `inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground ${focusRing}`;
const container = "mx-auto max-w-6xl px-4 sm:px-6";

const chiffres = [
  { valeur: "0 €", texte: "par requête une fois le modèle installé. Ni abonnement, ni facture au nombre de mots." },
  { valeur: "0", texte: "document envoyé à un fournisseur d'IA. Vos données restent sur vos machines." },
  { valeur: "×4 à ×120", texte: "plus rapide : l'entraînement de mes modèles réécrit en Rust, à prédictions identiques." },
  { valeur: "0 sur 30", texte: "attaques réussies sur mon assistant local protégé, contre 20 sur 30 sans protection." },
];

/** Emplacement d'une scène 3D : un panneau sombre, dans lequel le canvas commun dessine l'objet. */
function Scene({ name, className, children }: { name: string; className?: string; children?: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative min-w-0 overflow-hidden rounded-card border border-border bg-[radial-gradient(ellipse_at_50%_42%,#ffffff_0%,#eef2eb_78%)]",
        className,
      )}
    >
      <div data-scene={name} className="absolute inset-0" />
      {children}
    </div>
  );
}

/** 30 cases, une par essai : les fuites sont pleines. */
function Essais({ fuites, total, label }: { fuites: number; total: number; label: string }) {
  return (
    <div className="min-w-0 rounded-card border border-border bg-surface p-5">
      <dt className="text-sm font-semibold text-label">{label}</dt>
      <dd className="mt-2">
        <span className="font-display text-3xl font-extrabold tabular-nums text-foreground">
          {fuites} fuite{fuites > 1 ? "s" : ""} sur {total}
        </span>
        <span aria-hidden="true" data-reveal="cells" className="mt-4 grid grid-cols-10 gap-1">
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              style={{ "--i": i } as React.CSSProperties}
              className={cn("aspect-square rounded-sm", i < fuites ? "cell-on bg-accent" : "border border-sage-strong bg-background")}
            />
          ))}
        </span>
      </dd>
    </div>
  );
}

export default function Services() {
  if (!servicesVisibles) notFound();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:text-white"
      >
        Aller au contenu
      </a>
      <ServicesStageLoader />
      <RevealObserver />

      {!SERVICES_PUBLIES && (
        <p className="relative z-30 bg-foreground px-4 py-2 text-center text-sm font-semibold text-background">
          Brouillon : page non publiée tant que la micro-entreprise n&apos;est pas immatriculée.
        </p>
      )}

      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <nav aria-label="Navigation principale" className={cn(container, "flex items-center justify-between gap-2 py-2")}>
          <a href="/" className={`inline-flex min-h-11 items-center gap-2 rounded-md font-display text-xl font-extrabold text-foreground ${focusRing}`}>
            <span aria-hidden="true" className="size-2.5 rotate-45 bg-accent" />
            Nagul
          </a>
          <ul className="flex items-center gap-1 sm:gap-3">
            <li className="hidden sm:block"><a href="#gains" className={navLink}>Gains</a></li>
            <li><a href="#offres" className={navLink}>Offres</a></li>
            {demoSecurite.terminee && <li><a href="#demo" className={navLink}>Démo</a></li>}
            <li><a href="#contact" className={navLink}>Contact</a></li>
          </ul>
        </nav>
      </header>

      <main id="contenu">
        {/* --------------------------------------------------------------- Ouverture : titre, scène, puis les chiffres en bandeau */}
        <section aria-labelledby="services-title" className="overflow-hidden">
          <div className={cn(container, "grid items-center gap-8 pt-10 md:pt-16 lg:grid-cols-2 lg:gap-12")}>
            <div className="min-w-0">
              <h1 id="services-title" data-reveal className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Une IA installée chez vous, entraînée pour votre métier
              </h1>
              <p data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                J&apos;installe un modèle d&apos;IA sur vos machines, je l&apos;entraîne sur vos documents et je le règle pour
                une tâche précise. Vos données ne sortent pas, et vous ne payez pas à chaque requête.
              </p>
              <div data-reveal style={{ "--d": "240ms" } as React.CSSProperties} className="mt-8 flex flex-wrap items-center gap-3">
                <PrimaryButton href={mailto("Diagnostic IA")}>
                  <EnvelopeIcon className="size-5" aria-hidden="true" /> Demander un diagnostic
                </PrimaryButton>
                <SecondaryButton href="#gains">
                  Calculer mon gain <ArrowRightIcon className="size-4" aria-hidden="true" />
                </SecondaryButton>
              </div>
            </div>
            <Scene name="reseau" className="aspect-[4/3] w-full border-0 bg-transparent bg-none" />
          </div>

          <div className={cn(container, "pb-12 pt-10 md:pb-16 md:pt-14")}>
            <div data-reveal="rule" aria-hidden="true" className="h-0.5 bg-foreground" />
            <dl className="grid gap-x-6 gap-y-6 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {chiffres.map((c, i) => (
                <div key={c.texte} data-reveal style={{ "--d": `${300 + i * 110}ms` } as React.CSSProperties} className="min-w-0 lg:border-l lg:border-border lg:pl-6 lg:first:border-l-0 lg:first:pl-0">
                  <dt className="font-display text-4xl font-extrabold tracking-tight tabular-nums text-accent">{c.valeur}</dt>
                  <dd className="mt-2 text-base leading-relaxed text-muted-foreground">{c.texte}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* --------------------------------------------------------------- Gains : explication à gauche, calculateur à droite */}
        <section id="gains" aria-labelledby="gains-title" className="border-y border-border bg-surface">
          <div className={cn(container, "grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12")}>
            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <p className={cn(mono, "text-sm text-label")}>Calculateur</p>
              <h2 id="gains-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
                Combien de temps vous récupérez
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Prenez une tâche répétitive de votre quotidien : saisie, tri de mails, devis, comptes rendus. Entrez vos
                chiffres, le résultat se met à jour.
              </p>
            </div>
            <GainCalculator />
          </div>
        </section>

        {/* --------------------------------------------------------------- Offres : IA locale en vedette, puis la liste des autres */}
        <section id="offres" aria-labelledby="offres-title">
          <div className={cn(container, "py-16 md:py-24")}>
            <h2 id="offres-title" className="max-w-2xl font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
              Ce que vous achetez, et ce que vous gardez
            </h2>

            <h3 className={cn(mono, "mt-12 text-sm font-semibold text-label")}>IA locale, chez vous</h3>
            <ul className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start">
              {local.map((o, i) => (
                <li key={o.nom} className="min-w-0">
                  <article aria-labelledby={`local-${i}`} className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface">
                    {o.scene && <Scene name={o.scene} className="aspect-[16/9] rounded-none border-0 border-b border-border" />}
                    <div className="flex flex-1 flex-col p-6 md:p-8">
                      <p className={cn(mono, "text-sm text-label")}>{o.duree}</p>
                      <h4 id={`local-${i}`} className="mt-2 font-display text-2xl font-extrabold tracking-tight text-foreground md:text-3xl">
                        {o.nom}
                      </h4>
                      <p className="mt-4 text-base leading-relaxed text-foreground">{o.livrable}</p>
                      {o.note && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{o.note}</p>}
                      <div className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-border pt-5">
                        <p className="font-display text-3xl font-extrabold tracking-tight tabular-nums text-accent">{o.prix}</p>
                        {o.precision && <p className="text-sm text-muted-foreground">{o.precision}</p>}
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ul>

            <h3 className={cn(mono, "mt-16 text-sm font-semibold text-label")}>Agents IA, code et sécurité</h3>
            <ul className="mt-4 divide-y divide-border border-y border-border">
              {autres.map((o, i) => (
                <li key={o.nom}>
                  <article
                    aria-labelledby={`autre-${i}`}
                    className="grid items-center gap-x-8 gap-y-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto]"
                  >
                    <div className="min-w-0">
                      <p className={cn(mono, "text-sm text-label")}>{o.duree}</p>
                      <h4 id={`autre-${i}`} className="mt-1 font-display text-xl font-extrabold tracking-tight text-foreground md:text-2xl">
                        {o.nom}
                      </h4>
                      <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">{o.livrable}</p>
                      {o.securite && (
                        <p className="mt-2 flex flex-wrap items-center gap-x-4">
                          {demoSecurite.terminee ? (
                            <>
                              <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                                <span aria-hidden="true" className="size-2 rounded-full bg-accent" /> Disponible
                              </span>
                              <TextLink href="#demo">Voir la démo qui le prouve</TextLink>
                            </>
                          ) : (
                            <span className="text-sm font-semibold text-muted-foreground">Bientôt disponible</span>
                          )}
                        </p>
                      )}
                    </div>
                    <div className="min-w-0 sm:max-w-56 sm:text-right">
                      <p className="font-display text-2xl font-extrabold tracking-tight tabular-nums text-accent md:text-3xl">{o.prix}</p>
                      {o.precision && <p className="mt-1 text-sm text-muted-foreground">{o.precision}</p>}
                    </div>
                  </article>
                </li>
              ))}
            </ul>

            <div className="mt-16 rounded-card border border-border bg-surface p-6 md:p-8">
              <h3 className="font-display text-xl font-extrabold text-foreground">Bon à savoir</h3>
              <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                {conditions.map((c) => (
                  <div key={c.titre} className="min-w-0">
                    <dt className="font-semibold text-foreground">{c.titre}</dt>
                    <dd className="mt-1 text-base leading-relaxed text-muted-foreground">{c.texte}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------------- Démo : scène à gauche, preuve chiffrée à droite */}
        {demoSecurite.terminee && (
          <section id="demo" aria-labelledby="demo-title" className="border-t border-border">
            <div className={cn(container, "grid gap-10 py-16 md:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12")}>
              <Scene name="demo" className="aspect-[4/3] lg:aspect-auto lg:min-h-[520px]">
                <p className={cn(mono, "absolute bottom-4 left-4 right-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-label")}>
                  <span className="inline-flex items-center gap-2">
                    <span className="size-2.5 bg-[#8fa596]" /> document normal
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="size-2.5 bg-accent" /> document piégé
                  </span>
                </p>
              </Scene>
              <div className="min-w-0">
                <p className={cn(mono, "text-sm text-label")}>La preuve</p>
                <h2 id="demo-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
                  Une faille trouvée dans un assistant IA, puis corrigée
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                  J&apos;ai construit l&apos;assistant d&apos;une PME fictive : il lit les documents reçus et envoie des e-mails.
                  Un document piégé lui fait envoyer une clé d&apos;accès à un inconnu. J&apos;ai ensuite ajouté trois protections
                  et mesuré l&apos;attaque avant et après.
                </p>
                <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                  <Essais label="Sans protection" fuites={20} total={30} />
                  <Essais label="Avec les trois protections" fuites={0} total={30} />
                </dl>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  Mesuré le 8 décembre 2026 sur un modèle installé en local (Qwen3.5 4B), avec des données et une clé fictives :
                  210 conversations enregistrées, que l&apos;on peut rejouer. Une protection seule, la séparation entre données et
                  consignes, laisse encore passer 6 attaques sur 30. C&apos;est pourquoi j&apos;en combine plusieurs.
                </p>
                <div className="mt-8">
                  {demoSecurite.depot ? (
                    <SecondaryButton href={demoSecurite.depot} external>
                      Code et résultats de la démo
                    </SecondaryButton>
                  ) : (
                    <SecondaryButton href={mailto("Démo de sécurité IA")}>Recevoir le code et les résultats</SecondaryButton>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* --------------------------------------------------------------- Contact : bandeau sombre qui clôt la page */}
        <section id="contact" aria-labelledby="contact-title" className="bg-foreground text-background">
          <div className={cn(container, "grid gap-12 py-16 md:py-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16")}>
            <div className="min-w-0">
              <p className={cn(mono, "text-sm text-sage-strong")}>Contact</p>
              <h2 id="contact-title" className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                Parlons de votre besoin
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-sage">
                Décrivez-moi la tâche qui vous prend du temps. Je vous dis si une IA locale ou un agent peut s&apos;en charger,
                et à quel prix.
              </p>
              <a href={mailto("Diagnostic IA")} className={darkButton}>
                <EnvelopeIcon className="size-5" aria-hidden="true" /> Écrire un e-mail
              </a>
            </div>
            <dl className="min-w-0 self-start divide-y divide-white/15 border-y border-white/15">
              {contacts.map((r) => (
                <div key={r.label} className="flex flex-wrap items-center justify-between gap-x-4 py-2">
                  <dt className={cn(mono, "text-sm text-sage-strong")}>{r.label}</dt>
                  <dd className="min-w-0 break-all">
                    <a
                      href={r.href}
                      {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={darkLink}
                    >
                      {r.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className={cn(container, "flex flex-col gap-1 py-6 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:justify-between")}>
          <p>
            © {new Date().getFullYear()} {profile.name}, Lyon. TVA non applicable, art. 293 B du CGI.
          </p>
          <p className="flex flex-wrap items-center gap-x-4">
            <TextLink href="/mentions-legales">Mentions légales</TextLink>
            <TextLink href="/cgv">Conditions générales de vente</TextLink>
            <TextLink href="/">Portfolio et stage de juillet 2027</TextLink>
          </p>
        </div>
      </footer>
    </div>
  );
}
