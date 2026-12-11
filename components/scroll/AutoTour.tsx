"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PlayIcon, StopIcon } from "@heroicons/react/24/solid";
import { getLenis } from "./lenis-store";

type Phase = "idle" | "playing" | "done";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/**
 * Visite guidée : un défilement lent et continu jusqu'en bas de la page, qui joue toutes les animations.
 * Toute action de l'utilisateur (molette, toucher, clavier, bouton Arrêter) rend la main immédiatement.
 */
export function AutoTour() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [canShow, setCanShow] = useState(false);
  const frame = useRef(0);
  const y = useRef(0);

  // Le bouton n'apparaît qu'une fois l'intro du hero terminée, tant qu'on est en haut de page.
  useEffect(() => {
    const check = () => {
      const unlocked = document.documentElement.style.overflow !== "hidden";
      setCanShow(unlocked && window.scrollY < window.innerHeight * 0.6);
    };
    check();
    const id = window.setInterval(check, 250);
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      window.clearInterval(id);
      window.removeEventListener("scroll", check);
    };
  }, []);

  const stop = useCallback((next: Phase = "idle") => {
    cancelAnimationFrame(frame.current);
    getLenis()?.start();
    setPhase(next);
  }, []);

  const start = useCallback(() => {
    y.current = window.scrollY;
    setPhase("playing");
    let last = performance.now();
    const interludes = Array.from(document.querySelectorAll<HTMLElement>(".interlude"));

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const vh = window.innerHeight;
      // Plus lent pendant les scènes 3D pour laisser jouer les animations, un peu plus rapide sur le texte.
      const inScene = interludes.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top < vh * 0.5 && r.bottom > vh * 0.5;
      });
      y.current += (inScene ? 0.17 : 0.28) * vh * dt;
      const max = document.documentElement.scrollHeight - vh;
      const target = Math.min(y.current, max);
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo({ top: target, behavior: "instant" });
      if (target >= max - 1) {
        stop("done");
        return;
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [stop]);

  // Pendant la visite, la moindre action de l'utilisateur l'interrompt.
  useEffect(() => {
    if (phase !== "playing") return;
    const interrupt = () => stop("idle");
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " ", "Escape"].includes(e.key)) interrupt();
    };
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
      window.removeEventListener("keydown", onKey);
    };
  }, [phase, stop]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  if (phase === "playing") {
    return (
      <button
        type="button"
        onClick={() => stop("idle")}
        className={`fixed right-4 bottom-4 z-50 inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-surface px-4 text-sm font-semibold text-foreground shadow-md transition-colors hover:bg-sage active:bg-sage-strong sm:right-6 sm:bottom-6 ${focusRing}`}
      >
        <StopIcon className="size-4" aria-hidden="true" /> Arrêter la visite
      </button>
    );
  }

  if (canShow) {
    return (
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        <button
          type="button"
          onClick={start}
          className={`pointer-events-auto inline-flex min-h-12 items-center gap-2 rounded-md bg-accent px-6 text-base font-semibold text-white shadow-lg transition-[background-color,transform,box-shadow] hover:-translate-y-px hover:bg-accent-hover hover:shadow-xl active:translate-y-0 active:bg-accent-active ${focusRing}`}
        >
          <PlayIcon className="size-5" aria-hidden="true" /> Commencez l&apos;expérience
        </button>
      </div>
    );
  }

  return null;
}
