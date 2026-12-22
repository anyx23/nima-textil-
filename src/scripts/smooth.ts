import Lenis from 'lenis';

/** Défilement doux (Lenis). Chargé à la demande, desktop uniquement. */
export function startSmoothScroll() {
  const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -88 } });
  document.documentElement.classList.add('lenis');
  return lenis;
}
