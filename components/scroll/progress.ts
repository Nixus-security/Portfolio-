const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

type Metrics = { top: number; height: number; stick: number; v: number };

const cache = new WeakMap<HTMLElement, Metrics>();
let version = 0;

// Les positions ne sont relues que si la mise en page change : aucune lecture de layout à chaque image.
if (typeof window !== "undefined") {
  const bump = () => {
    version++;
  };
  window.addEventListener("resize", bump, { passive: true });
  window.addEventListener("orientationchange", bump, { passive: true });
  window.addEventListener("load", bump);
  if ("ResizeObserver" in window) new ResizeObserver(bump).observe(document.documentElement);
}

function metrics(el: HTMLElement): Metrics {
  const cached = cache.get(el);
  if (cached && cached.v === version) return cached;
  const rect = el.getBoundingClientRect();
  const sticky = el.firstElementChild as HTMLElement | null;
  const m: Metrics = {
    top: rect.top + window.scrollY,
    height: rect.height,
    // Hauteur du bloc collant (svh) : stable même quand la barre d'adresse du téléphone se replie.
    stick: sticky?.clientHeight || window.innerHeight,
    v: version,
  };
  cache.set(el, m);
  return m;
}

/**
 * Où en est le défilement d'un intermède (bloc haut, contenu collant d'un écran).
 * progress : 0 quand le bloc touche le haut de l'écran, 1 quand sa fin y arrive.
 * presence : 0 hors écran, 1 tant que le contenu collant occupe l'écran.
 */
export function measure(el: HTMLElement) {
  const m = metrics(el);
  // Pas window.innerHeight : il change quand la barre d'adresse du téléphone se replie, et le modèle saute.
  const vh = m.stick;
  const rectTop = m.top - window.scrollY;
  const progress = clamp01(-rectTop / Math.max(1, m.height - m.stick));
  const enter = clamp01((vh - rectTop) / vh);
  const exit = clamp01((rectTop + m.height) / vh);
  return { progress, presence: Math.min(enter, exit) };
}

// Une seule boucle d'animation partagée par tous les intermèdes.
const subs = new Set<() => void>();
let raf = 0;

const loop = () => {
  subs.forEach((fn) => fn());
  raf = requestAnimationFrame(loop);
};

export function subscribe(fn: () => void) {
  subs.add(fn);
  if (subs.size === 1) raf = requestAnimationFrame(loop);
  return () => {
    subs.delete(fn);
    if (subs.size === 0) cancelAnimationFrame(raf);
  };
}
