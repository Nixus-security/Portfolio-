import { EnvelopeIcon } from "@heroicons/react/24/outline";
import { PrimaryButton, TextLink } from "./ui";
import { profile } from "../data";
import { servicesVisibles } from "../services/config";

const rows = [
  { label: "E-mail", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Téléphone", value: profile.phone, href: `tel:+33${profile.phone.replace(/\s/g, "").slice(1)}` },
  { label: "LinkedIn", value: "anthony-n-167767285", href: profile.linkedin, external: true },
  { label: "GitHub", value: "Nixus-security", href: profile.github, external: true },
  { label: "CV", value: "Télécharger le PDF", href: profile.cv, external: true },
  ...(servicesVisibles ? [{ label: "Services", value: "IA locale, offres et prix", href: "/services" }] : []),
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-label">Contact</p>
          <h2 id="contact-title" className="mt-3 font-display text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Un besoin en IA ou en sécurité ?
          </h2>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            5 semaines en juillet 2027, ou en plusieurs périodes d&apos;ici là. Partout en France, permis B.
          </p>
          <div className="mt-8">
            <PrimaryButton href={`mailto:${profile.email}`}>
              <EnvelopeIcon className="size-5" aria-hidden="true" /> Écrire un e-mail
            </PrimaryButton>
          </div>
        </div>

        <dl className="min-w-0 divide-y divide-border rounded-card border border-border bg-background">
          {rows.map((r) => (
            <div key={r.label} className="flex flex-wrap items-center justify-between gap-x-4 px-5 py-2">
              <dt className="text-sm font-semibold text-label">{r.label}</dt>
              <dd className="min-w-0 break-all">
                <TextLink href={r.href} external={r.external}>
                  {r.value}
                </TextLink>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
