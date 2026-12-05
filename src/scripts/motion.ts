/* Shared motion setup: Lenis smooth scrolling driven by the GSAP ticker, so
   ScrollTrigger and the scroll position never disagree. Imported once. */
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

export const lenis: Lenis | null = reduce ? null : new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const velocity = () => (lenis ? lenis.velocity : 0);

export function scrollToTarget(target: HTMLElement, offset = 0) {
  if (lenis) lenis.scrollTo(target, { offset });
  else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
}

/* Dialogs freeze the page behind them */
export function lockScroll(on: boolean) {
  if (lenis) (on ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = on ? 'hidden' : '';
}

/* In-page anchors glide instead of jumping */
document.addEventListener('click', e => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
  if (!a || a.target === '_blank') return;
  const url = new URL(a.href, location.href);
  if (url.pathname !== location.pathname || !url.hash) return;
  const el = document.querySelector<HTMLElement>(url.hash);
  if (!el) return;
  e.preventDefault();
  scrollToTarget(el, url.hash === '#top' ? 0 : -24);
  history.replaceState(null, '', url.hash);
});

/* Re-measure scroll scenes when layout changes (tabs, fonts, images) */
addEventListener('rf:layout', () => ScrollTrigger.refresh());
addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());

export { gsap, ScrollTrigger };
