const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Où en est le défilement d'un intermède (bloc haut, contenu collant d'un écran).
 * progress : 0 quand le bloc touche le haut de l'écran, 1 quand sa fin y arrive.
 * presence : 0 hors écran, 1 tant que le contenu collant occupe l'écran.
 */
export function measure(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const travel = Math.max(1, rect.height - vh);
  const progress = clamp01(-rect.top / travel);
  const enter = clamp01((vh - rect.top) / vh);
  const exit = clamp01(rect.bottom / vh);
  return { progress, presence: Math.min(enter, exit) };
}
