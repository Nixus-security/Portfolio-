"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { setLenis } from "./lenis-store";

// Défilement lissé (Lenis) pour souris et trackpad uniquement ; tactile et « réduire les animations » gardent le scroll natif.
export function SmoothScroll() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, anchors: true });
    setLenis(lenis);
    const root = document.documentElement;
    let frame = 0;
    const raf = (time: number) => {
      // L'écran d'intro du hero bloque le scroll (overflow: hidden) : Lenis attend qu'il se lève.
      if (root.style.overflow === "hidden") lenis.stop();
      else lenis.start();
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      setLenis(null);
      lenis.destroy();
    };
  }, []);
  return null;
}
