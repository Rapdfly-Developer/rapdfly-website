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

/* From another page, a link to a home section (/#dpp) opens the home page the
   browser has already prepared in the background (see Base.astro), then
   settles at the section. Without a prepared page it is an ordinary load that
   lands on the section the same way. */
const GOTO = 'rf-goto';
document.addEventListener('click', e => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || url.pathname !== '/' || location.pathname === '/' || url.hash.length < 2 || url.search) return;
  try { sessionStorage.setItem(GOTO, JSON.stringify({ id: decodeURIComponent(url.hash.slice(1)), t: Date.now() })); } catch { return; }
  e.preventDefault();
  location.href = '/';
});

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

/* Arriving at a section from another page: stay on it while fonts and images
   settle, until the visitor scrolls themself, so it never drifts or jumps */
function holdAt(target: HTMLElement) {
  let touched = false;
  const stop = () => { touched = true; };
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(t => addEventListener(t, stop, { once: true, passive: true }));
  const snap = () => {
    if (touched) return;
    target.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior });
    lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
  };
  snap();
  document.fonts?.ready.then(snap);
  if (document.readyState === 'complete') requestAnimationFrame(snap);
  else addEventListener('load', () => requestAnimationFrame(snap));
}
const hashTarget = (window as any).__rfHashTarget as HTMLElement | undefined;
if (hashTarget) holdAt(hashTarget);

/* A prepared home page opening for a section link: go to the section before
   the first frame is drawn, then tell the page it has arrived */
addEventListener('pagereveal', () => {
  let g: { id: string; t: number } | null = null;
  try { g = JSON.parse(sessionStorage.getItem(GOTO) || 'null'); sessionStorage.removeItem(GOTO); } catch {}
  if (!g || Date.now() - g.t > 10000) return;
  const el = document.getElementById(g.id);
  if (!el) return;
  history.replaceState(history.state, '', `#${g.id}`);
  holdAt(el);
  ScrollTrigger.update();
  dispatchEvent(new CustomEvent('rf:arrived'));
});

/* Re-measure scroll scenes when layout changes (tabs, fonts, images) */
addEventListener('rf:layout', () => ScrollTrigger.refresh());
addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());

export { gsap, ScrollTrigger };
