import type Lenis from "lenis";

// Instance Lenis partagée (null sur tactile ou si l'utilisateur réduit les animations).
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = () => instance;
