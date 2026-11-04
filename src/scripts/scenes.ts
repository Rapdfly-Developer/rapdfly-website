/* Scroll scenes for the home page. Every scene runs only for visitors who
   allow motion; the pinned ones only on screens wider than a phone. */
import { gsap, ScrollTrigger } from './motion';

const mm = gsap.matchMedia();
const MOTION = '(prefers-reduced-motion: no-preference)';
const WIDE = '(min-width: 861px) and (prefers-reduced-motion: no-preference)';

mm.add(MOTION, () => {
  /* Hero: copy drifts up and fades, the showcase sinks back as you leave */
  const hero = document.querySelector('.hero');
  if (hero) {
    const out = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('[data-hero-copy]', { yPercent: -14, opacity: 0.2, ease: 'none', scrollTrigger: out });
    gsap.to('[data-show]', { y: -70, scale: 0.95, ease: 'none', scrollTrigger: out });
  }

  /* Product photos drift slower than the page */
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(img => {
    gsap.fromTo(img, { yPercent: -6, scale: 1.14 }, {
      yPercent: 6, scale: 1.14, ease: 'none',
      scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  /* Process: the line fills while you read, steps light as it reaches them */
  const tl = document.querySelector<HTMLElement>('[data-timeline]');
  if (tl) {
    gsap.fromTo(tl.querySelector('.timeline-fill'), { scaleY: 0 }, {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: tl, start: 'top 60%', end: 'bottom 60%', scrub: true },
    });
    tl.querySelectorAll<HTMLElement>('.tl-step').forEach(step => ScrollTrigger.create({
      trigger: step, start: 'top 60%', end: 'max', toggleClass: { targets: step, className: 'is-lit' },
    }));
  }

  /* Footer: the wordmark's letters rise as the page ends */
  const chars = gsap.utils.toArray<HTMLElement>('[data-wordmark] .wm-ch');
  if (chars.length) gsap.from(chars, {
    yPercent: 105, ease: 'none', stagger: 0.06,
    scrollTrigger: { trigger: '[data-wordmark]', start: 'top bottom', end: 'bottom bottom', scrub: true },
  });
});

/* The deck measures card heights, so wait for the fonts to settle first */
document.fonts.ready.then(() => mm.add(WIDE, () => {
  /* Products: a sticky deck. All cards get the height of the tallest so the
     card on top covers the one beneath completely; as a card is covered it
     shrinks a little and a solid shade fades its content out, so no text or
     photo ever shows through. If a full card can't fit the screen, the deck
     is skipped and the cards simply rise into place one after another. */
  const stack = document.querySelector<HTMLElement>('[data-stack]');
  if (stack) {
    const items = [...stack.querySelectorAll<HTMLElement>('.stack-item')];
    const cards = items.map(it => it.querySelector<HTMLElement>('[data-stack-card]')!);
    cards.forEach(c => (c.style.height = ''));
    const tallest = Math.max(...cards.map(c => c.offsetHeight));
    const room = innerHeight - 96 - (items.length - 1) * 14 - 24;

    if (tallest <= room) {
      stack.classList.add('is-stacked');
      cards.forEach(c => (c.style.height = `${tallest}px`));
      items.forEach((item, i) => {
        const next = items[i + 1];
        if (!next) return;
        const covered = { trigger: next, start: 'top bottom', end: `top ${96 + (i + 1) * 14}px`, scrub: true };
        gsap.to(cards[i], { scale: 0.94, ease: 'none', scrollTrigger: covered });
        gsap.to(cards[i], { '--dim': 1, ease: 'power1.in', scrollTrigger: covered });
      });
    } else {
      cards.forEach(card => gsap.fromTo(card, { y: 90, scale: 0.94, opacity: 0.35 }, {
        y: 0, scale: 1, opacity: 1, ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 55%', scrub: true },
      }));
    }
    /* Keep the shared height right when the window is resized */
    const refit = () => {
      if (!stack.classList.contains('is-stacked')) return;
      cards.forEach(c => (c.style.height = ''));
      const h = Math.max(...cards.map(c => c.offsetHeight));
      cards.forEach(c => (c.style.height = `${h}px`));
      ScrollTrigger.refresh();
    };
    let t = 0;
    const onResize = () => { clearTimeout(t); t = window.setTimeout(refit, 200); };
    addEventListener('resize', onResize);
    return () => { removeEventListener('resize', onResize); stack.classList.remove('is-stacked'); cards.forEach(c => (c.style.height = '')); };
  }
}));
