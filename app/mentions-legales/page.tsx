import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextLink } from "../sections/ui";
import { profile } from "../data";
import { SERVICES_PUBLIES, servicesVisibles } from "../services/config";

export const metadata: Metadata = {
  title: "Mentions légales | Anthony Nagul",
  description: "Éditeur, hébergeur et données personnelles du site d'Anthony Nagul, entrepreneur individuel.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: SERVICES_PUBLIES, follow: SERVICES_PUBLIES },
};

// Champ à remplir avant toute mise en ligne : surligné pour ne pas passer inaperçu.
function AFaire({ children }: { children: React.ReactNode }) {
  return <mark className="rounded bg-[#ffe08a] px-1 font-semibold text-foreground">[À compléter : {children}]</mark>;
}

const h2 = "mt-10 font-display text-2xl font-extrabold text-foreground";
const p = "mt-3 text-base leading-relaxed text-foreground";

export default function MentionsLegales() {
  if (!servicesVisibles) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
      {!SERVICES_PUBLIES && (
        <p className="rounded-card bg-foreground px-4 py-3 text-sm font-semibold text-background">
          Brouillon : à compléter, puis publier seulement après l&apos;immatriculation.
        </p>
      )}
      <p className="mt-8 text-sm font-semibold text-label">Informations légales</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-foreground">Mentions légales</h1>

      <h2 className={h2}>Éditeur du site</h2>
      <p className={p}>
        {profile.name}, entrepreneur individuel (EI), micro-entrepreneur.
        <br />
        Adresse : <AFaire>adresse de l&apos;entreprise ou de domiciliation</AFaire>
        <br />
        SIREN : 133 991 836, SIRET : 133 991 836 00015
        <br />
        Immatriculation : Registre national des entreprises (RNE), le 9 décembre 2026
        <br />
        Code APE : 62.01Z
        <br />
        TVA non applicable, art. 293 B du CGI.
        <br />
        E-mail : <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>, téléphone : {profile.phone}
      </p>
      <p className={p}>Directeur de la publication : {profile.name}.</p>

      <h2 className={h2}>Hébergeur</h2>
      <p className={p}>
        <AFaire>nom, adresse et téléphone de l&apos;hébergeur du site (vérifier sur son site officiel)</AFaire>
      </p>

      <h2 className={h2}>Clients et litiges</h2>
      <p className={p}>
        Assurance responsabilité civile professionnelle : <AFaire>assureur et zone couverte, si une assurance est souscrite</AFaire>
      </p>
      <p className={p}>
        Médiateur de la consommation : <AFaire>nom et site du médiateur, obligatoire seulement si vous vendez à des particuliers</AFaire>
      </p>

      <h2 className={h2}>Données personnelles</h2>
      <p className={p}>
        Ce site ne dépose aucun cookie et n&apos;utilise aucun outil de mesure d&apos;audience. Les e-mails que vous m&apos;envoyez
        servent seulement à vous répondre et à préparer un devis. Vous pouvez demander leur suppression à tout moment en
        écrivant à {profile.email}.
      </p>
      <p className={p}>
        Durée de conservation : <AFaire>durée de conservation des échanges et des devis</AFaire>
      </p>

      <p className="mt-12">
        <TextLink href="/services">Retour aux services</TextLink>
      </p>
    </main>
  );
}
