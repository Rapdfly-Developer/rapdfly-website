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
     photo ever shows through. Each card sticks just below the navbar, a
     little lower than the one before. When a card is taller than the screen
     allows, it sticks higher instead: it scrolls until its bottom is in view,
     then holds while the next card slides over it. So the deck works on any
     screen height and with any number of products. */
  const stack = document.querySelector<HTMLElement>('[data-stack]');
  if (stack) {
    const items = [...stack.querySelectorAll<HTMLElement>('.stack-item')];
    const cards = items.map(it => it.querySelector<HTMLElement>('[data-stack-card]')!);
    let tallest = 0;
    const stickAt = (i: number) => Math.min(96 + i * 14, innerHeight - tallest - 24);
    const fit = () => {
      cards.forEach(c => (c.style.height = ''));
      tallest = Math.max(...cards.map(c => c.offsetHeight));
      cards.forEach(c => (c.style.height = `${tallest}px`));
      items.forEach((item, i) => (item.style.top = `${stickAt(i)}px`));
    };

    stack.classList.add('is-stacked');
    fit();
    items.forEach((item, i) => {
      const next = items[i + 1];
      if (!next) return;
      const covered = { trigger: next, start: 'top bottom', end: () => `top ${stickAt(i + 1)}px`, scrub: true, invalidateOnRefresh: true };
      gsap.to(cards[i], { scale: 0.94, ease: 'none', scrollTrigger: covered });
      gsap.to(cards[i], { '--dim': 1, ease: 'power1.in', scrollTrigger: covered });
    });

    /* Keep the shared height and sticking points right when the window is resized */
    let t = 0;
    const onResize = () => { clearTimeout(t); t = window.setTimeout(() => { fit(); ScrollTrigger.refresh(); }, 200); };
    addEventListener('resize', onResize);
    return () => {
      removeEventListener('resize', onResize);
      stack.classList.remove('is-stacked');
      cards.forEach(c => (c.style.height = ''));
      items.forEach(it => (it.style.top = ''));
    };
  }
}));
