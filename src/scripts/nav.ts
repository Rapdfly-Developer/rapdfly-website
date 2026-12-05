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
  links.forEach(a => a.addEventListener('pointerenter', () => place(a)));
  ul.addEventListener('pointerleave', () => place(active));

  /* Wide at the top, an island after 80px; the ring around the logo is page progress */
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: self => {
      nav.classList.toggle('is-island', self.scroll() > 80);
      nav.style.setProperty('--nav-p', self.progress.toFixed(4));
    },
  });
  // Settle the shape and the pill for this page at once, then allow motion again
  const top = () => (window.scrollY || document.documentElement.scrollTop) > 80;
  nav.classList.toggle('is-island', top());
  place(active);
  setTimeout(() => root.classList.remove('nav-instant'), 200);
  addEventListener('pagereveal', () => { nav.classList.toggle('is-island', top()); place(active); });
  nav.addEventListener('transitionend', e => { if (e.target === nav && e.propertyName === 'width') place(active); });

  /* A link becomes active while its section is under the reading line */
  const sections = [...document.querySelectorAll<HTMLElement>('[data-stop]')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    active = links.find(a => a.dataset.section === e.target.id) || pageLink;
    links.forEach(a => a.classList.toggle('is-on', a === active));
    if (!ul.matches(':hover')) place(active);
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
