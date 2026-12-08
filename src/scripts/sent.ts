/* Shared motion for forms and things that open:
   - foldAway(): a form's blocks lift, blur and fade one after another before
     the form turns into something else.
   - showSent(): a form card turns into a "sent" message, in one of two moods.
     "note" (contact): a chat bubble draws itself, types for a moment and the
     dots become a tick. "plane" (careers): the letter takes off as a red paper
     plane that loops across the page dropping confetti, and stickers land in
     the card. "Send another" glides the form back.
   - expand(): opens or closes a panel by gliding its height (FAQ answers, the
     service rows on phones). */
import { reduce } from './motion';

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const EASE = 'cubic-bezier(.22, 1, .36, 1)';

/** Glide an element from one height to whatever it measures now */
export function glide(el: HTMLElement, from: number, ms = 560) {
  if (reduce) return;
  const to = el.offsetHeight;
  if (Math.abs(to - from) < 2) return;
  const overflow = el.style.overflow;
  el.style.overflow = 'clip';
  el.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: ms, easing: EASE })
    .finished.finally(() => { el.style.overflow = overflow; });
}

/** Lift, blur and fade a list of blocks one after another; resolves when the last is gone */
export async function foldAway(els: HTMLElement[], gap = 55) {
  if (reduce || !els.length) return () => {};
  const anims = els.map((el, i) => el.animate(
    [{ opacity: 1, transform: 'none', filter: 'blur(0)' }, { opacity: 0, transform: 'translateY(-14px) scale(.985)', filter: 'blur(6px)' }],
    { duration: 280, delay: i * gap, easing: 'cubic-bezier(.4, 0, 1, 1)', fill: 'forwards' },
  ));
  await Promise.all(anims.map(a => a.finished.catch(() => {})));
  return () => anims.forEach(a => a.cancel());
}

/* ---------- "note": the contact form ---------- */
const noteMark = () => `<span class="sent-ico sn" aria-hidden="true"><svg viewBox="0 0 96 84">
<path class="sn-bubble" d="M20 8h56a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14H42L26 77V64h-6A14 14 0 0 1 6 50V22A14 14 0 0 1 20 8z" pathLength="100"/>
<g class="sn-dots"><circle cx="34" cy="36" r="4.5"/><circle cx="48" cy="36" r="4.5"/><circle cx="62" cy="36" r="4.5"/></g>
<path class="sn-tick" d="M35 37l9 9 18-19" pathLength="100"/></svg><span class="sn-pulse"></span></span>`;

/* ---------- "plane": the careers letter ---------- */
const PLANE = `<svg viewBox="0 0 64 44" aria-hidden="true"><path class="sp-wing" d="M2 6 L62 22 L22 24 Z"/><path class="sp-fold" d="M22 24 L62 22 L30 40 Z"/><path class="sp-keel" d="M22 24 L30 40 L27 27 Z"/></svg>`;
const CONFETTI = ['var(--r-500)', '#111114', '#ffb020', 'var(--ok-500)', '#d9d9de'];

function confettiAt(x: number, y: number, spread = 1) {
  const c = document.createElement('i');
  c.className = 'sp-bit';
  const w = 5 + Math.random() * 5, round = Math.random() < .3;
  c.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${round ? w : w * 1.7}px;background:${CONFETTI[(Math.random() * CONFETTI.length) | 0]};border-radius:${round ? '50%' : '2px'}`;
  document.body.append(c);
  const dx = (Math.random() - .5) * 70 * spread, dy = 50 + Math.random() * 90 * spread, r = (Math.random() - .5) * 900;
  c.animate([
    { transform: 'translate(-50%, -50%) rotate(0deg) scale(.4)', opacity: 1 },
    { transform: `translate(calc(-50% + ${dx * .6}px), calc(-50% + ${dy * .25}px)) rotate(${r * .4}deg) scale(1)`, opacity: 1, offset: .25 },
    { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${r}deg) scale(.9)`, opacity: 0 },
  ], { duration: 900 + Math.random() * 600, easing: 'cubic-bezier(.2, .6, .4, 1)' }).finished.then(() => c.remove());
}

/** A red paper plane takes off from a point, loops once and leaves the page, shedding confetti */
function flyPlane(x: number, y: number) {
  const vw = innerWidth;
  const lx = Math.min(vw - 160, x + 240), ly = Math.max(140, y - 200);
  const path = `M${x} ${y} C${x + 150} ${y + 20} ${lx + 100} ${ly + 110} ${lx + 100} ${ly} C${lx + 100} ${ly - 90} ${lx - 90} ${ly - 90} ${lx - 90} ${ly} C${lx - 90} ${ly + 70} ${lx + 50} ${ly + 80} ${lx + 140} ${ly - 30} C${lx + 220} ${ly - 130} ${vw - 30} ${-40} ${vw + 160} ${-180}`;
  const fly = document.createElement('span');
  fly.className = 'sp-plane';
  fly.style.offsetPath = `path('${path}')`;
  fly.innerHTML = PLANE;
  document.body.append(fly);
  const body = fly.firstElementChild as SVGElement;
  // A wobble on the launch pad, then off along the loop; scale sits on the inner svg
  body.animate([{ scale: '.2', rotate: '-30deg' }, { scale: '1.15', rotate: '8deg', offset: .6 }, { scale: '1', rotate: '0deg' }], { duration: 380, easing: 'ease-out' });
  const flight = fly.animate([{ offsetDistance: '0%' }, { offsetDistance: '100%' }], { duration: 1700, delay: 300, easing: 'cubic-bezier(.45, 0, .25, 1)', fill: 'both' });
  for (let i = 0; i < 16; i++) confettiAt(x, y, 1.3);
  let last = 0, alive = true;
  const shed = (t: number) => {
    if (!alive) return;
    if (t - last > 34) {
      last = t;
      const r = fly.getBoundingClientRect();
      if (r.bottom > 0 && r.left < vw) confettiAt(r.left + r.width / 2, r.top + r.height / 2, .7);
    }
    requestAnimationFrame(shed);
  };
  setTimeout(() => requestAnimationFrame(shed), 340);
  flight.finished.finally(() => { alive = false; fly.remove(); });
}

/** Stickers in the careers card can be nudged around for fun */
function draggable(el: HTMLElement) {
  let sx = 0, sy = 0, x = 0, y = 0, ox = 0, oy = 0;
  el.addEventListener('pointerdown', e => {
    el.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; ox = x; oy = y;
    el.classList.add('is-held');
  });
  el.addEventListener('pointermove', e => {
    if (!el.hasPointerCapture(e.pointerId)) return;
    x = ox + e.clientX - sx; y = oy + e.clientY - sy;
    el.style.translate = `${x}px ${y}px`;
  });
  const drop = () => el.classList.remove('is-held');
  el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
}

type SentOptions = {
  title: string; line: string; again?: string; onAgain?: () => void;
  /** "note" for business forms, "plane" for the careers letter */
  mood?: 'note' | 'plane';
  /** Where the plane takes off from, usually the send button */
  from?: HTMLElement | null;
  /** Little stickers that land in the card (plane only) */
  stickers?: string[];
};

export async function showSent(card: HTMLElement, o: SentOptions) {
  const mood = o.mood ?? 'note';
  const launch = o.from?.getBoundingClientRect();
  const blocks = [...card.children].filter(c => !c.classList.contains('sent') && getComputedStyle(c).display !== 'none') as HTMLElement[];

  if (mood === 'plane' && launch && !reduce) flyPlane(launch.left + launch.width / 2, launch.top + launch.height / 2);
  const restore = await foldAway(blocks, mood === 'plane' ? 35 : 55);

  const from = card.offsetHeight;
  let panel = card.querySelector<HTMLElement>(':scope > .sent');
  if (!panel) { panel = document.createElement('div'); panel.setAttribute('role', 'status'); card.append(panel); }
  panel.className = `sent sent--${mood}`;
  const stickers = mood === 'plane' && o.stickers?.length
    ? `<div class="sp-stickers">${o.stickers.map((s, i) => `<span class="sp-st sp-st--${i % 3}" style="--i:${i}">${i === 0 ? '<i class="ph ph-paper-plane-tilt"></i>' : ''}${esc(s)}</span>`).join('')}</div>`
    : '';
  panel.innerHTML = `${mood === 'note' ? noteMark() : stickers}<h3 class="sent-title">${esc(o.title)}</h3><p class="sent-line">${esc(o.line)}</p>${
    o.again ? `<button type="button" class="btn btn--ghost btn--sm sent-again">${esc(o.again)}<span class="btn-ico"><i class="ph ph-arrow-counter-clockwise"></i><i class="ph ph-arrow-counter-clockwise"></i></span></button>` : ''}`;
  panel.querySelectorAll<HTMLElement>('.sp-st').forEach(draggable);
  // The card keeps its size, so nothing around it moves; the message sits centred in it
  card.style.minHeight = `${from}px`;
  card.classList.add('is-sent');
  glide(card, from);
  panel.querySelector('.sent-again')?.addEventListener('click', async () => {
    const h = card.offsetHeight;
    if (!reduce) await panel!.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-8px)' }], { duration: 200, easing: 'ease-in', fill: 'forwards' }).finished;
    panel!.getAnimations().forEach(a => a.cancel());
    restore();
    card.classList.remove('is-sent');
    card.style.minHeight = '';
    o.onAgain?.();
    glide(card, h);
    if (!reduce) blocks.forEach((b, i) => b.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 50, easing: EASE, fill: 'backwards' }));
    card.querySelector<HTMLElement>('input:not([tabindex="-1"]), textarea')?.focus({ preventScroll: true });
  }, { once: true });
}


/** Open or close a panel by gliding its height; the content eases in as it opens */
export function expand(panel: HTMLElement, open: boolean, done?: () => void) {
  if (reduce) { panel.hidden = !open; done?.(); return; }
  const from = panel.hidden ? 0 : panel.offsetHeight;
  panel.getAnimations().forEach(a => a.cancel());
  panel.hidden = false;
  const to = open ? panel.scrollHeight : 0;
  panel.style.overflow = 'clip';
  const a = panel.animate(
    [{ height: `${from}px`, opacity: open ? 0 : 1 }, { height: `${to}px`, opacity: open ? 1 : 0 }],
    { duration: open ? 480 : 340, easing: EASE },
  );
  a.onfinish = () => { panel.style.overflow = ''; if (!open) panel.hidden = true; done?.(); };
}

/* Every <details> on the site opens and closes with a glide instead of a jump */
document.querySelectorAll<HTMLDetailsElement>('details').forEach(d => {
  const summary = d.querySelector<HTMLElement>(':scope > summary');
  if (!summary) return;
  summary.addEventListener('click', e => {
    if (reduce) return;
    e.preventDefault();
    const from = d.offsetHeight;
    d.getAnimations().forEach(a => a.cancel());
    const closing = d.open && !d.classList.contains('is-closing');
    d.style.overflow = 'clip';
    let to: number;
    if (closing) {
      d.classList.add('is-closing');
      to = summary.offsetHeight + (d.offsetHeight - d.clientHeight);
    } else {
      d.classList.remove('is-closing');
      d.open = true;
      to = d.offsetHeight;
      const body = [...d.children].filter(c => c !== summary) as HTMLElement[];
      body.forEach(b => b.animate([{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 60, easing: EASE, fill: 'backwards' }));
    }
    const a = d.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration: closing ? 340 : 460, easing: EASE });
    a.onfinish = () => {
      d.style.overflow = '';
      if (closing) { d.open = false; d.classList.remove('is-closing'); }
      dispatchEvent(new Event('rf:layout'));
    };
  });
});
