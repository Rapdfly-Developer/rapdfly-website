/* Island navigation, theme toggle and mobile menu */
import { reduce, ScrollTrigger } from './motion';

/* Theme: light by default, a manual choice is remembered */
const root = document.documentElement;
/* Light by default, whatever the system setting; dark only when chosen */
const isDark = () => root.dataset.theme === 'dark';
const syncTheme = () => document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach(b => {
  const i = b.querySelector('i'); if (i) i.className = isDark() ? 'ph ph-sun' : 'ph ph-moon';
  b.setAttribute('aria-label', isDark() ? 'Switch to light theme' : 'Switch to dark theme');
});
document.querySelectorAll('[data-theme-toggle]').forEach(btn => btn.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  const apply = () => { root.dataset.theme = next; syncTheme(); };
  try { localStorage.setItem('rf-theme', next); } catch {}
  if (document.startViewTransition && !reduce) document.startViewTransition(apply); else apply();
}));
syncTheme();

const nav = document.querySelector<HTMLElement>('[data-nav]');
if (nav) {
  const ul = nav.querySelector<HTMLElement>('.nav-links')!;
  const pill = ul.querySelector<HTMLElement>('.nav-hover');
  const links = [...ul.querySelectorAll<HTMLAnchorElement>('a')];
  const pageLink = links.find(a => a.hasAttribute('data-page') && a.classList.contains('is-on')) || null;
  let active: HTMLAnchorElement | null = pageLink;

  /* The pill sits on the section being read; hovering borrows it for a moment */
  const place = (a: HTMLAnchorElement | null) => {
    if (!pill) return;
    if (!a) { pill.style.opacity = '0'; return; }
    pill.style.width = `${a.offsetWidth}px`;
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
    pill.style.opacity = '1';
  };
  /* Hover only counts once the mouse has really moved on this page. When a page
     opens, or the nav changes shape, links slide under a still cursor; the
     browser calls that a hover, and the pill would jump to the wrong link. */
  let armed = false;
  let holding = false;
  let last: { x: number; y: number } | null = null;
  addEventListener('pointermove', e => {
    if (armed) return;
    if (last && (Math.abs(e.clientX - last.x) > 2 || Math.abs(e.clientY - last.y) > 2)) {
      armed = true;
      // Already resting on a link? Now that the move is real, the pill can go there
      const over = e.pointerType === 'mouse' ? links.find(a => a.matches(':hover')) : undefined;
      if (over) place(over);
    }
    else if (!last) last = { x: e.clientX, y: e.clientY };
  }, { passive: true });
  /* Only a real mouse borrows the pill. A tap on a phone or tablet leaves the link
     "hovered" until the next tap, which used to keep the pill on the tapped link
     while the red dot moved on with the sections. */
  let hovering = false;
  links.forEach(a => a.addEventListener('pointerenter', e => { if (e.pointerType !== 'mouse') return; hovering = true; if (armed) place(a); }));
  ul.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse') return; hovering = false; place(active); });

  /* Wide at the top, an island after 80px; the ring around the logo is page progress */
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: self => {
      const island = self.scroll() > 80;
      // While a new page holds the last page's shape, leave the shape to arrive()
      if (!holding) {
        if (island !== nav.classList.contains('is-island')) { armed = false; last = null; }
        nav.classList.toggle('is-island', island);
      }
      nav.style.setProperty('--nav-p', self.progress.toFixed(4));
    },
  });
  /* Between pages the nav never snaps. The page being left notes the nav's shape
     and where its pill sat; the new page starts the nav exactly like that, then
     lets it glide to its own shape and pill over the usual transition. */
  const top = () => (window.scrollY || document.documentElement.scrollTop) > 80;
  const KEY = 'rf-nav';
  const save = () => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify({
        t: Date.now(), island: nav.classList.contains('is-island'),
        on: pill?.style.opacity === '1', w: pill?.style.width || '', x: pill?.style.transform || '',
      }));
    } catch {}
  };
  addEventListener('pageswap', save);
  addEventListener('pagehide', save);
  // Next frame, or a moment later if frames are held back (a background tab)
  const soon = (fn: () => void) => {
    let done = false; const go = () => { if (!done) { done = true; fn(); } };
    requestAnimationFrame(() => requestAnimationFrame(go)); setTimeout(go, 80);
  };
  let arrived = false;
  const arrive = () => {
    if (arrived) return; arrived = true;
    let prev: { t: number; island: boolean; on: boolean; w: string; x: string } | null = null;
    try { prev = JSON.parse(sessionStorage.getItem(KEY) || 'null'); sessionStorage.removeItem(KEY); } catch {}
    // Which link belongs to the section under the reading line right now, so the
    // pill can glide straight to it instead of waiting for the observer below
    const current = () => {
      const line = innerHeight * 0.45;
      const here = [...document.querySelectorAll<HTMLElement>('[data-stop]')].find(sec => {
        const r = sec.getBoundingClientRect(); return r.top <= line && r.bottom > line;
      });
      return (here && links.find(a => a.dataset.section === here.id)) || pageLink;
    };
    const settle = () => {
      active = current();
      links.forEach(a => a.classList.toggle('is-on', a === active));
      nav.classList.toggle('is-island', top()); place(active);
    };
    if (!prev || Date.now() - prev.t > 4000 || reduce) {
      settle();
      soon(() => root.classList.remove('nav-instant'));
      return;
    }
    // Start where the last page left off, with motion held
    holding = true;
    root.classList.add('nav-instant');
    nav.classList.toggle('is-island', prev.island);
    if (pill) {
      if (prev.on) { pill.style.width = prev.w; pill.style.transform = prev.x; pill.style.opacity = '1'; }
      else { place(current()); pill.style.opacity = '0'; }
    }
    void nav.offsetWidth;
    // Then glide to this page's own state
    soon(() => { holding = false; root.classList.remove('nav-instant'); settle(); });
  };
  if (!document.prerendering) arrive();
  addEventListener('pagereveal', arrive);
  addEventListener('pageshow', e => { if (e.persisted) { nav.classList.toggle('is-island', top()); place(active); } });
  nav.addEventListener('transitionend', e => { if (e.target === nav && e.propertyName === 'width') place(active); });

  /* A link becomes active while its section is under the reading line */
  const sections = [...document.querySelectorAll<HTMLElement>('[data-stop]')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    active = links.find(a => a.dataset.section === e.target.id) || pageLink;
    links.forEach(a => a.classList.toggle('is-on', a === active));
    if (!hovering) place(active);
  }), { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => io.observe(s));
  addEventListener('resize', () => place(active));
  // Fonts can land a moment late; move the pill without a glide when they do
  document.fonts?.ready.then(() => {
    if (!pill) return;
    pill.style.transition = 'none'; place(active);
    requestAnimationFrame(() => requestAnimationFrame(() => { pill.style.transition = ''; }));
  });
}

/* Mobile menu closes when a section link is chosen */
const menu = document.getElementById('menu');
document.querySelectorAll('[data-close-menu]').forEach(a => a.addEventListener('click', () => (menu as any)?.hidePopover?.()));
