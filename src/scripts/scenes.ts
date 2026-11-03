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

mm.add(WIDE, () => {
  /* Products: each card pins under the nav and sinks back as the next arrives */
  const items = gsap.utils.toArray<HTMLElement>('[data-stack] .stack-item');
  items.forEach((item, i) => {
    const next = items[i + 1];
    if (!next) return;
    gsap.to(item.querySelector('[data-stack-card]'), {
      scale: 0.92, opacity: 0.55, ease: 'none',
      scrollTrigger: { trigger: next, start: 'top bottom', end: () => `top ${parseFloat(getComputedStyle(next).top) + 8}px`, scrub: true },
    });
  });

  /* Case studies: vertical scroll moves the row sideways; cards lean with speed */
  const pan = document.querySelector<HTMLElement>('[data-pan]');
  const track = pan?.querySelector<HTMLElement>('[data-pan-track]');
  const bar = pan?.querySelector<HTMLElement>('[data-pan-bar]');
  if (pan && track) {
    const cards = track.children;
    const lean = gsap.quickTo(cards, 'skewX', { duration: 0.5, ease: 'power3' });
    let rest = 0;
    const distance = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: {
        trigger: pan, start: 'top top', end: () => `+=${distance()}`,
        pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: self => {
          if (bar) bar.style.transform = `scaleX(${self.progress})`;
          lean(gsap.utils.clamp(-5, 5, self.getVelocity() / -350));
          clearTimeout(rest);
          rest = window.setTimeout(() => lean(0), 120);
        },
      },
    });
  }
});
