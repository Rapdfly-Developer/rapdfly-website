/* Entrances and small interactions: word rise, rise, reveal, count-up,
   spotlight, magnetic buttons and the scroll-reactive marquee. */
import { reduce, finePointer, velocity } from './motion';

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* Word rise: split headlines into masked words */
document.querySelectorAll<HTMLElement>('[data-split]').forEach(el => {
  let n = 0;
  const walk = (node: Node) => [...node.childNodes].forEach(c => {
    if (c.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      (c.textContent || '').split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.append(' '); return; }
        const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
        const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--wi', String(n++));
        w.append(s); frag.append(w);
      });
      c.replaceWith(frag);
    } else if (c.nodeType === Node.ELEMENT_NODE && (c as Element).tagName !== 'BR') walk(c);
  });
  el.setAttribute('aria-label', (el.textContent || '').replace(/\s+/g, ' ').trim());
  walk(el);
});

/* Count: numbers run up once when seen */
function countUp(el: HTMLElement) {
  const raw = el.dataset.count || '0';
  const to = parseFloat(raw), dec = (raw.split('.')[1] || '').length;
  const fmt = (v: number) => v.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  if (reduce) { el.textContent = fmt(to); return; }
  const start = performance.now(), dur = 1400;
  const step = (t: number) => {
    const p = clamp((t - start) / dur), e = 1 - Math.pow(1 - p, 4);
    el.textContent = fmt(to * e);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Once an entrance has played, drop its transition so scroll scenes can move it freely */
const settle = (el: HTMLElement) => {
  if (el.hasAttribute('data-split')) {
    // Words rise one after another; unmask once the last one has landed
    const words = el.querySelectorAll('.w').length;
    setTimeout(() => el.classList.add('is-settled'), 1000 + words * 45);
    return;
  }
  if (!el.hasAttribute('data-lift')) return;
  const delay = parseFloat(getComputedStyle(el).transitionDelay) * 1000 || 0;
  setTimeout(() => el.classList.add('is-settled'), 800 + delay);
};
const show = (el: HTMLElement) => {
  el.classList.add('is-in');
  if (el.hasAttribute('data-count')) countUp(el);
  settle(el);
};

const revealables = document.querySelectorAll<HTMLElement>('[data-lift],[data-door],[data-split],[data-count]');
const owner = new Map<Element, HTMLElement>();
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  show(owner.get(en.target) || (en.target as HTMLElement));
  io.unobserve(en.target);
}), { rootMargin: '0px 0px -6% 0px', threshold: 0 });

const root = document.documentElement;
const arriving = root.classList.contains('vt-arrive');
revealables.forEach(el => {
  // A fully clipped [data-door] never intersects, so watch its parent instead
  const target = el.hasAttribute('data-door') ? el.parentElement! : el;
  const r = target.getBoundingClientRect();
  if (r.top < innerHeight && r.bottom > 0 && !target.closest('[hidden]')) {
    // Moving between pages: on-screen content is already shown, so settle it now
    if (arriving) { el.classList.add('is-in', 'is-settled'); if (el.hasAttribute('data-count')) countUp(el); return; }
    setTimeout(() => show(el), 60); return;
  }
  owner.set(target, el);
  io.observe(target);
});

// Off-screen content keeps its entrance: hide it again once the first frame is out
if (arriving) requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('vt-arrive')));

/* A prepared page opening at a section (motion.ts): what is on screen there is
   simply shown, the same as any other arrival, instead of making its entrance */
addEventListener('rf:arrived', () => {
  root.classList.add('vt-arrive');
  revealables.forEach(el => {
    if (el.classList.contains('is-in')) return;
    const target = el.hasAttribute('data-door') ? el.parentElement! : el;
    const r = target.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0 && !target.closest('[hidden]')) {
      el.classList.add('is-in', 'is-settled');
      if (el.hasAttribute('data-count')) countUp(el);
      io.unobserve(target);
    }
  });
  let done = false;
  const lift = () => { if (!done) { done = true; root.classList.remove('vt-arrive'); } };
  requestAnimationFrame(() => requestAnimationFrame(lift)); setTimeout(lift, 120);
});

/** Replay entrances inside a container, e.g. when a tab panel opens */
export function replay(scope: HTMLElement) {
  const els = scope.querySelectorAll<HTMLElement>('[data-lift],[data-door],[data-split]');
  els.forEach(el => el.classList.remove('is-in', 'is-settled'));
  requestAnimationFrame(() => requestAnimationFrame(() => els.forEach(show)));
}

/* Spotlight: a soft light follows the pointer across .spot surfaces */
if (finePointer) document.addEventListener('pointermove', e => {
  const el = (e.target as HTMLElement).closest?.<HTMLElement>('.spot');
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

/* Magnetic: primary CTAs lean toward the pointer */
if (finePointer && !reduce) document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach(el => {
  el.style.transition = 'transform 500ms var(--ease-out)';
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
  });
  el.addEventListener('pointerleave', () => { el.style.transform = ''; });
});

/* Drift: the marquee never stops. It speeds up with scroll velocity and
   settles back; with reduced motion it keeps a slow, steady glide instead. */
document.querySelectorAll<HTMLElement>('.marquee-track').forEach(track => {
  const anim = track.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: reduce ? 90000 : 42000, iterations: Infinity, direction: track.hasAttribute('data-reverse') ? 'reverse' : 'normal' });
  if (reduce) return;
  let rate = 1;
  const tick = () => {
    rate += (1 + clamp(Math.abs(velocity()) * 0.35, 0, 6) - rate) * 0.08;
    anim.playbackRate = rate;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
