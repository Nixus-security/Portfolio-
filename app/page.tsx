import { Hero } from "./sections/Hero";
import { AIExpertise } from "./sections/AIExpertise";
import { RustProject } from "./sections/RustProject";
import { MLProjects } from "./sections/MLProjects";
import { OtherProjects } from "./sections/OtherProjects";
import { Skills } from "./sections/Skills";
import { Parcours } from "./sections/Parcours";
import { Contact } from "./sections/Contact";
import { Interlude } from "@/components/scroll/Interlude";
import { StageLoader } from "@/components/scroll/StageLoader";
import { RevealObserver } from "@/components/scroll/RevealObserver";
import { SmoothScroll } from "@/components/scroll/SmoothScroll";
import { AutoTour } from "@/components/scroll/AutoTour";
import { profile } from "./data";

export default function Home() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:text-white"
      >
        Aller au contenu
      </a>
      <StageLoader />
      <RevealObserver />
      <SmoothScroll />
      <AutoTour />
      <main id="contenu" className="relative z-10">
        <Hero />
        <Interlude id="agents" />
        <AIExpertise />
        <Interlude id="gears" />
        <RustProject />
        <Interlude id="candles" />
        <MLProjects />
        <Interlude id="radar" />
        <OtherProjects />
        <Interlude id="stack" />
        <Skills />
        <Interlude id="stairs" />
        <Parcours />
        <Interlude id="plane" />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {profile.name}, Lyon</p>
          <p>Aucun cookie, aucun traceur.</p>
        </div>
      </footer>
    </>
  );
}
