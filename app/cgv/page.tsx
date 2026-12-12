import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TextLink } from "../sections/ui";
import { profile } from "../data";
import { ADRESSE_PRO, SERVICES_PUBLIES, servicesVisibles } from "../services/config";

export const metadata: Metadata = {
  title: "Conditions générales de vente | Anthony Nagul",
  description: "Devis, prix, paiement, livraison, propriété des livrables et responsabilité pour les prestations IA d'Anthony Nagul EI.",
  alternates: { canonical: "/cgv" },
  robots: { index: SERVICES_PUBLIES, follow: SERVICES_PUBLIES },
};

const articles: { titre: string; textes: React.ReactNode[] }[] = [
  {
    titre: "1. Champ d'application",
    textes: [
      "Ces conditions s'appliquent à toutes les prestations vendues par Anthony Nagul EI. Elles sont réservées aux professionnels : entreprises, associations et collectivités. Elles prévalent sur les conditions d'achat du client, sauf accord écrit contraire.",
    ],
  },
  {
    titre: "2. Devis et commande",
    textes: [
      "Chaque prestation fait l'objet d'un devis gratuit, valable 30 jours, qui décrit le livrable, le prix et le délai estimé. La commande est ferme après la signature du devis et le versement de l'acompte.",
      "Le prix du diagnostic IA est déduit de la commande qui le suit, dans les conditions indiquées sur le devis.",
    ],
  },
  {
    titre: "3. Prix",
    textes: [
      "Les prix sont en euros et fixés avant le début des travaux. TVA non applicable, art. 293 B du CGI.",
      "Restent à la charge du client, sauf mention contraire sur le devis : le matériel nécessaire, les coûts d'API d'un modèle en ligne s'il en choisit un (payés directement au fournisseur) et les frais de déplacement hors de la métropole de Lyon.",
    ],
  },
  {
    titre: "4. Paiement",
    textes: [
      "Un acompte de 30 % est versé à la commande. Le solde est facturé à la livraison et payable par virement sous 30 jours à compter de la date de la facture. La maintenance est facturée chaque mois et peut être arrêtée par l'une ou l'autre partie avec un préavis d'un mois.",
      "En cas de retard de paiement, des pénalités sont dues au taux de trois fois le taux d'intérêt légal, ainsi qu'une indemnité forfaitaire de 40 € pour frais de recouvrement (art. L441-10 du Code de commerce). Aucun escompte n'est accordé pour paiement anticipé. En cas d'impayé, les travaux en cours peuvent être suspendus.",
    ],
  },
  {
    titre: "5. Déroulement de la prestation",
    textes: [
      "Le client fournit les accès, les documents et un interlocuteur disponible. Les délais sont indicatifs : un retard dans ces éléments décale d'autant la livraison.",
      "Les actions sensibles d'un agent (envoi, paiement, suppression, modification de données) sont soumises à la validation d'une personne désignée par le client.",
    ],
  },
  {
    titre: "6. Livraison et acceptation",
    textes: [
      "Le livrable est remis avec son mode d'emploi. Le client dispose de 8 jours pour signaler par écrit un défaut de conformité au devis. Sans retour dans ce délai, le livrable est réputé accepté. Les corrections incluses sont celles prévues au devis.",
    ],
  },
  {
    titre: "7. Propriété des livrables",
    textes: [
      "Après paiement complet, le client devient propriétaire des livrables créés pour lui (code, configurations, modèle entraîné sur ses données) et peut les utiliser et les modifier librement.",
      "Les composants open source restent soumis à leur licence. Les outils et méthodes que je possédais avant la mission restent ma propriété : le client reçoit un droit d'utilisation, non exclusif, pour les besoins du livrable. Je ne cite le client comme référence qu'avec son accord écrit.",
    ],
  },
  {
    titre: "8. Revue de sécurité",
    textes: [
      "Aucun test de sécurité n'est réalisé sans une autorisation écrite du client, signée avant le premier test, qui fixe le périmètre, les dates et les actions interdites. Le client garantit qu'il a le droit d'autoriser ces tests sur les systèmes concernés.",
      "Une revue couvre ce qui a été testé, à sa date. Elle ne garantit pas l'absence de faille.",
    ],
  },
  {
    titre: "9. Confidentialité et données personnelles",
    textes: [
      "Les informations reçues pendant la mission restent confidentielles, pendant la mission et 5 ans après.",
      "Lorsque la prestation implique de traiter des données personnelles pour le compte du client, j'agis en sous-traitant au sens du RGPD. Un accord de traitement des données (article 28 du RGPD) est alors signé avec le devis. À la fin de la mission, les données sont rendues ou supprimées, au choix du client.",
    ],
  },
  {
    titre: "10. Responsabilité",
    textes: [
      "Je suis tenu à une obligation de moyens. Un modèle d'IA peut se tromper : le client reste responsable des décisions prises à partir de ses résultats et de la sauvegarde de ses données.",
      "Ma responsabilité est limitée aux dommages directs et au montant payé pour la prestation concernée. Elle ne couvre pas les dommages indirects, comme une perte de chiffre d'affaires. Cette limite ne s'applique pas en cas de faute lourde ou intentionnelle.",
    ],
  },
  {
    titre: "11. Résiliation et force majeure",
    textes: [
      "En cas de manquement grave d'une partie, non corrigé 15 jours après une mise en demeure écrite, l'autre partie peut mettre fin au contrat. Le travail déjà réalisé reste dû.",
      "Aucune partie n'est responsable d'un retard ou d'une inexécution dus à un cas de force majeure.",
    ],
  },
  {
    titre: "12. Droit applicable et litiges",
    textes: [
      "Ces conditions sont soumises au droit français. En cas de litige, les parties cherchent d'abord une solution amiable. À défaut, le tribunal compétent est désigné selon les règles de droit commun.",
    ],
  },
];

const h2 = "mt-10 font-display text-2xl font-extrabold text-foreground";
const p = "mt-3 text-base leading-relaxed text-foreground";

export default function CGV() {
  if (!servicesVisibles) notFound();

  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
      <p className="text-sm font-semibold text-label">Version du 12 décembre 2026</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-foreground">Conditions générales de vente</h1>
      <p className={p}>
        {profile.name}, entrepreneur individuel (EI), {ADRESSE_PRO || "[adresse à compléter]"}. SIRET 133 991 836 00015. E-mail :{" "}
        <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>.
      </p>

      {articles.map((a) => (
        <section key={a.titre}>
          <h2 className={h2}>{a.titre}</h2>
          {a.textes.map((t, i) => (
            <p key={i} className={p}>
              {t}
            </p>
          ))}
        </section>
      ))}

      <p className="mt-12 flex flex-wrap gap-x-6">
        <TextLink href="/services">Retour aux services</TextLink>
        <TextLink href="/mentions-legales">Mentions légales</TextLink>
      </p>
    </main>
  );
}
