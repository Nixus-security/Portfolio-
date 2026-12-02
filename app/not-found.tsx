import { PrimaryButton } from "./sections/ui";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center px-6">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-label">Erreur 404</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-foreground">Cette page n&apos;existe pas.</h1>
      <p className="mt-4 text-muted-foreground">Le lien est peut-être ancien ou mal copié.</p>
      <div className="mt-8">
        <PrimaryButton href="/">Retour au portfolio</PrimaryButton>
      </div>
    </main>
  );
}
