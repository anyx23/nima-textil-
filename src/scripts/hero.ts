// Effets du bandeau d'accueil, chargés à la demande (GSAP).
// - Mot animé : lettres qui sortent / entrent (inspiré de RotatingText de React Bits).
// - Boutons aimantés sur desktop (inspiré de Magnet de React Bits).
import { gsap } from 'gsap';

function split(el: HTMLElement, word: string) {
  el.textContent = '';
  for (const c of word) {
    const s = document.createElement('span');
    s.className = 'ch';
    s.textContent = c;
    el.appendChild(s);
  }
  return el.querySelectorAll<HTMLElement>('.ch');
}

export function initRotator(el: HTMLElement) {
  const words = (el.dataset.words ?? '').split('|').filter(Boolean);
  if (words.length < 2) return;
  let i = 0;
  split(el, words[0]);

  const next = () => {
    const out = el.querySelectorAll<HTMLElement>('.ch');
    gsap.to(out, {
      yPercent: -110,
      opacity: 0,
      duration: 0.35,
      ease: 'power2.in',
      stagger: 0.02,
      onComplete: () => {
        i = (i + 1) % words.length;
        const chars = split(el, words[i]);
        gsap.fromTo(
          chars,
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.6)', stagger: 0.03 },
        );
      },
    });
  };

  let timer = window.setInterval(next, 2200);
  // Pause quand l'onglet est caché pour ne pas empiler les animations.
  document.addEventListener('visibilitychange', () => {
    clearInterval(timer);
    if (!document.hidden) timer = window.setInterval(next, 2200);
  });
}

export function initMagnets(root: ParentNode = document) {
  if (!matchMedia('(pointer: fine)').matches) return;
  root.querySelectorAll<HTMLElement>('[data-magnet]').forEach((el) => {
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.25);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener('pointerleave', () => {
      xTo(0);
      yTo(0);
    });
  });
}
