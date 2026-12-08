/* Shared motion for forms and things that open:
   - foldAway(): a form's blocks lift, blur and fade one after another before
     the form turns into something else.
   - showSent(): a form card turns into a "sent" message, in one of two moods.
     "chat" (contact): the message field lifts off the form and flies up into a
     red sent bubble, ticks to delivered, and Rapdfly types a short reply.
     "letter" (careers): the letter collapses into a glowing note that flies to
     the founders' laptop and lands at the top of their inbox, with confetti. "Send another" glides the form back.
   - expand(): opens or closes a panel by gliding its height (FAQ answers, the
     service rows on phones). */
import { reduce, scrollToTarget } from './motion';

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

/** The send button shrinks into a spinning ring while the message goes out;
    ok() turns the ring into a tick, back() puts the button back as it was */
export function morph(btn: HTMLButtonElement) {
  if (reduce) return { ok: async () => {}, back: () => {} };
  const w = btn.offsetWidth, h = btn.offsetHeight;
  const ring = document.createElement('span');
  ring.className = 'mb-ring';
  ring.setAttribute('aria-hidden', 'true');
  ring.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" pathLength="100"/><path d="M7.5 12.4l3 3 6-6.6" pathLength="100"/></svg>';
  btn.append(ring);
  btn.classList.add('is-morph');
  const shrink = btn.animate([{ width: `${w}px` }, { width: `${h}px` }], { duration: 420, easing: EASE, fill: 'forwards' });
  return {
    ok: async () => { btn.classList.add('is-ok'); await new Promise(r => setTimeout(r, 560)); },
    back: () => { shrink.cancel(); btn.classList.remove('is-morph', 'is-ok'); ring.remove(); },
  };
}

/* ---------- "chat": the contact form ---------- */
const clip = (t: string, n = 170) => { const s = t.trim().replace(/\s+/g, ' '); return s.length <= n ? s : `${s.slice(0, s.lastIndexOf(' ', n - 1) > 60 ? s.lastIndexOf(' ', n - 1) : n - 1)}…`; };
const chat = (mine: string, reply: string) => `<div class="sc" aria-hidden="true">
<p class="sc-me">${esc(clip(mine))}</p>
<span class="sc-meta">Delivered<svg viewBox="0 0 22 12"><path d="M1 6.5l3.5 3.5L11 2.5" pathLength="100"/><path d="M8 9.5l.5.5L15 2.5" pathLength="100"/></svg></span>
<div class="sc-them"><img class="sc-av" src="/logo.svg" alt="" width="34" height="34"><div class="sc-stack"><span class="sc-typing"><i></i><i></i><i></i></span><p class="sc-reply">${esc(reply)}</p></div></div>
</div>`;

/** The message field lifts off the form and flies into the sent bubble, turning red on the way */
function lift(src: HTMLElement, text: string) {
  const r = src.getBoundingClientRect(), cs = getComputedStyle(src);
  const g = document.createElement('div');
  g.className = 'sc-ghost';
  g.setAttribute('aria-hidden', 'true');
  g.textContent = text;
  const from = {
    left: `${r.left + scrollX}px`, top: `${r.top + scrollY}px`, width: `${r.width}px`, height: `${r.height}px`,
    padding: cs.padding, borderRadius: cs.borderRadius, backgroundColor: cs.backgroundColor, color: cs.color,
    fontSize: cs.fontSize, lineHeight: cs.lineHeight, borderColor: cs.borderTopColor,
  };
  Object.assign(g.style, from, { fontFamily: cs.fontFamily, borderWidth: cs.borderTopWidth });
  document.body.append(g);
  g.animate([{ transform: 'none', boxShadow: '0 0 0 rgb(0 0 0 / 0)' }, { transform: 'translateY(-6px)', boxShadow: '0 22px 40px -18px rgb(0 0 0 / .3)' }],
    { duration: 320, easing: EASE, fill: 'forwards' });
  return {
    /** Fly into the bubble, then hand over to it */
    to: async (bubble: HTMLElement) => {
      const t = bubble.getBoundingClientRect(), bs = getComputedStyle(bubble);
      const end = {
        left: `${t.left + scrollX}px`, top: `${t.top + scrollY}px`, width: `${t.width}px`, height: `${t.height}px`,
        padding: bs.padding, borderRadius: bs.borderRadius, backgroundColor: bs.backgroundColor, color: bs.color,
        fontSize: bs.fontSize, lineHeight: bs.lineHeight, borderColor: bs.backgroundColor,
      };
      g.getAnimations().forEach(a => { a.commitStyles(); a.cancel(); });
      await g.animate([{ ...from, transform: 'translateY(-6px)' }, { ...end, transform: 'none', boxShadow: '0 10px 24px -12px rgb(225 29 37 / .6)' }],
        { duration: 680, easing: 'cubic-bezier(.65, 0, .25, 1)', fill: 'forwards' }).finished;
      bubble.classList.add('is-in');
      g.remove();
    },
    drop: () => g.remove(),
  };
}

/* ---------- "letter": the careers application ---------- */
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

/** The letter's paragraph, which collapses into the note that gets sent */
export type Letter = { text: HTMLElement; pieces: HTMLElement[] };
/** Who it's from and what for, shown as the new message in the founders' inbox */
export type Arrival = { name: string; role: string };

/** Lay a copy of every word of the paragraph over it (their answers as red pills),
    so the real paragraph can step aside and the words can move on their own */
function lay(l: Letter) {
  const box = l.text, cs = getComputedStyle(box), bits: HTMLElement[] = [];
  const at = (r: DOMRect, text: string, cls: string) => {
    const c = document.createElement('span');
    c.className = cls;
    c.textContent = text;
    Object.assign(c.style, { left: `${r.left + scrollX}px`, top: `${r.top + scrollY}px`, fontSize: cs.fontSize, fontFamily: cs.fontFamily });
    document.body.append(c);
    bits.push(c);
  };
  const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement?.closest('.blank') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    for (const m of (n.textContent || '').matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(n, m.index!); range.setEnd(n, m.index! + m[0].length);
      const r = range.getBoundingClientRect();
      if (r.width) at(r, m[0], 'lp-word');
    }
  }
  l.pieces.forEach(el => {
    const r = el.getBoundingClientRect();
    const v = el instanceof HTMLSelectElement ? el.selectedOptions[0]?.textContent || '' : (el as HTMLInputElement).value;
    if (v.trim() && r.width) at(r, v.trim(), 'lp-word lp-pill');
  });
  box.style.visibility = 'hidden';
  return bits;
}

/* Confetti fired from a point at an angle, rising then falling */
function cannon(x: number, y: number, angle: number, n: number) {
  for (let i = 0; i < n; i++) {
    const c = document.createElement('i');
    c.className = 'sp-bit';
    const w = 6 + Math.random() * 6, round = Math.random() < .25;
    c.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${round ? w : w * 1.8}px;background:${CONFETTI[(Math.random() * CONFETTI.length) | 0]};border-radius:${round ? '50%' : '2px'}`;
    document.body.append(c);
    const a = (angle + (Math.random() - .5) * 34) * Math.PI / 180, v = innerHeight * (.45 + Math.random() * .45);
    const dx = Math.cos(a) * v, dy = -Math.sin(a) * v, spin = (Math.random() - .5) * 1400;
    c.animate([
      { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1, easing: 'cubic-bezier(.15, .7, .35, 1)' },
      { transform: `translate(calc(-50% + ${dx * .75}px), calc(-50% + ${dy}px)) rotate(${spin * .5}deg)`, opacity: 1, offset: .45, easing: 'cubic-bezier(.5, 0, .9, .6)' },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy * .2 + innerHeight * .35}px)) rotate(${spin}deg)`, opacity: 0 },
    ], { duration: 1700 + Math.random() * 900, delay: Math.random() * 140 }).finished.then(() => c.remove());
  }
}

/* The scene is drawn on a fixed 420 x 400 stage and scaled to fit, so the story
   plays the same on a phone, a tablet and a desktop */
const W = 420;
const ROUTE = 'M78 82 C 190 -10, 400 70, 236 214';
const initials = (n: string) => n.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() ?? '').join('');
const scene = (a: Arrival) => `<div class="fx" aria-hidden="true"><div class="fx-in">
<svg class="fx-trail" viewBox="0 0 420 400"><path d="${ROUTE}" pathLength="100"/></svg>
<span class="fx-note"><i></i><i></i><i></i></span>
<span class="fx-label fx-label--you">You</span>
<div class="fx-laptop">
  <div class="fx-screen">
    <div class="fx-bar"><img src="/logo.svg" alt="" width="18" height="18"><b>Inbox</b><span>Founders</span></div>
    <div class="fx-list">
      <div class="fx-row fx-new"><span class="fx-dot"></span><span class="fx-av">${esc(initials(a.name))}</span><span class="fx-txt"><b>${esc(a.name)}</b><small>${esc(a.role)}</small></span><span class="fx-pill">New</span></div>
      <div class="fx-row"><span class="fx-av"></span><span class="fx-lines"><i></i><i></i></span></div>
      <div class="fx-row"><span class="fx-av"></span><span class="fx-lines"><i></i><i></i></span></div>
      <div class="fx-row"><span class="fx-av"></span><span class="fx-lines"><i></i><i></i></span></div>
    </div>
    <span class="fx-flash"></span>
  </div>
  <div class="fx-base"></div>
</div>
<span class="fx-label fx-label--us">Our founders</span>
</div></div>`;

const wait = (ms: number) => new Promise(r => setTimeout(r, ms));

/** The story, in four beats: the letter collapses into a glowing note; the founders'
    laptop is waiting; the note flies over along a drawn route, shedding sparks; it
    lands at the top of their inbox with a ping, the laptop glows and confetti flies */
async function play(fx: HTMLElement, bits: HTMLElement[]) {
  const fit = () => fx.style.setProperty('--k', String(Math.min(1.3, fx.clientWidth / W)));
  fit(); addEventListener('resize', fit);
  const note = fx.querySelector<HTMLElement>('.fx-note')!;
  if (reduce) { fx.classList.add('is-in', 'is-landed', 'is-done'); return; }
  fx.classList.add('is-in');

  // 1. Every word of the letter is pulled into one point, the note
  const n = note.getBoundingClientRect(), nx = n.left + n.width / 2 + scrollX, ny = n.top + n.height / 2 + scrollY;
  await Promise.all(bits.map((b, i) => {
    const r = b.getBoundingClientRect(), bx = r.left + r.width / 2 + scrollX, by = r.top + r.height / 2 + scrollY;
    const pill = b.classList.contains('lp-pill');
    return b.animate([
      { transform: 'none', opacity: 1 },
      { transform: `translate(${(nx - bx) * .35}px, ${(ny - by) * .35 - 24}px) rotate(${(Math.random() - .5) * 30}deg) scale(.9)`, opacity: 1, offset: .4 },
      { transform: `translate(${nx - bx}px, ${ny - by}px) scale(.1)`, opacity: .2 },
    ], { duration: 700, delay: (pill ? 260 : 0) + Math.min(i * 9, 260), easing: 'cubic-bezier(.6, 0, .3, 1)', fill: 'forwards' }).finished.then(() => b.remove());
  }));
  fx.classList.add('is-note');
  await wait(420);

  // 2. Off it goes along the route, the trail drawing behind it and sparks falling off
  fx.classList.add('is-flying');
  const flight = note.animate([
    { offsetDistance: '0%', scale: '1', rotate: '0deg' },
    { offsetDistance: '55%', scale: '1.15', rotate: '-8deg', offset: .5 },
    { offsetDistance: '100%', scale: '.35', rotate: '0deg' },
  ], { duration: 950, easing: 'cubic-bezier(.55, 0, .25, 1)', fill: 'forwards' });
  let alive = true;
  const shed = () => {
    if (!alive) return;
    const r = note.getBoundingClientRect();
    const s = document.createElement('i');
    s.className = 'sp-bit fx-spark';
    s.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px`;
    document.body.append(s);
    s.animate([{ transform: 'translate(-50%, -50%) scale(1)', opacity: 1 }, { transform: `translate(calc(-50% + ${(Math.random() - .5) * 30}px), calc(-50% + ${10 + Math.random() * 30}px)) scale(0)`, opacity: 0 }],
      { duration: 500 + Math.random() * 300, easing: 'ease-out' }).finished.then(() => s.remove());
    setTimeout(shed, 28);
  };
  shed();
  await flight.finished;
  alive = false;

  // 3. It lands: a flash on the screen, the new message slides in at the top, the laptop glows
  fx.classList.add('is-landed');
  const row = fx.querySelector<HTMLElement>('.fx-new')!.getBoundingClientRect();
  for (let i = 0; i < 18; i++) confettiAt(row.left + row.width * Math.random(), row.top + row.height / 2, 1.2);
  await wait(380);
  cannon(-10, innerHeight + 10, 62, 44);
  cannon(innerWidth + 10, innerHeight + 10, 118, 44);
  await wait(300);
  fx.classList.add('is-done');
}

type SentOptions = {
  title: string; line: string; again?: string; onAgain?: () => void;
  /** "chat" for business forms, "letter" for a job application */
  mood?: 'chat' | 'letter';
  /** Chat only: what they wrote, shown back to them as the sent bubble */
  message?: string;
  /** Chat only: the field they typed it into, which flies up into the bubble */
  source?: HTMLElement | null;
  /** Letter only: the paragraph that collapses into the note */
  letter?: Letter;
  /** Letter only: how the new message reads in the founders' inbox */
  arrival?: Arrival;
};

export async function showSent(card: HTMLElement, o: SentOptions) {
  const mood = o.mood ?? 'chat';
  const keep = mood === 'letter' && o.letter && !reduce ? o.letter.text : null;
  const blocks = [...card.children].filter(c => !c.classList.contains('sent') && getComputedStyle(c).display !== 'none') as HTMLElement[];
  const flying = mood === 'chat' && o.source && !reduce ? lift(o.source, clip(o.message || o.title)) : null;
  let bits: HTMLElement[] = [];
  let restore: () => void;
  if (keep) {
    // The paragraph stays as loose words while everything else in the card folds away
    bits = lay(o.letter!);
    const back = await foldAway(blocks.filter(b => !b.contains(keep)), 30);
    restore = () => { back(); keep.style.visibility = ''; bits.forEach(b => b.remove()); };
  } else restore = await foldAway(blocks, 55);

  const from = card.offsetHeight;
  let panel = card.querySelector<HTMLElement>(':scope > .sent');
  if (!panel) { panel = document.createElement('div'); panel.setAttribute('role', 'status'); card.append(panel); }
  panel.className = `sent sent--${mood}${flying ? ' is-flown' : ''}`;
  const head = mood === 'chat'
    ? `${chat(o.message || o.title, o.line)}<h3 class="sr-only">${esc(o.title)}</h3><p class="sr-only">${esc(o.line)}</p>`
    : `${o.arrival ? scene(o.arrival) : ''}<h3 class="sent-title">${esc(o.title)}</h3><p class="sent-line">${esc(o.line)}</p>`;
  panel.innerHTML = `${head}${
    o.again ? `<button type="button" class="btn btn--ghost btn--sm sent-again">${esc(o.again)}<span class="btn-ico"><i class="ph ph-arrow-counter-clockwise"></i><i class="ph ph-arrow-counter-clockwise"></i></span></button>` : ''}`;
  // The card glides to the size of its message at every screen width, and if its
  // top has gone out of view (a long form on a phone), the page brings it back
  card.classList.add('is-sent');
  const fx = panel.querySelector<HTMLElement>('.fx');
  if (fx) fx.style.setProperty('--k', String(Math.min(1.3, fx.clientWidth / W)));
  glide(card, from, 700);
  if (card.getBoundingClientRect().top < 90) scrollToTarget(card, -100);
  if (flying) {
    const bubble = panel.querySelector<HTMLElement>('.sc-me');
    if (bubble) flying.to(bubble); else flying.drop();
  }
  if (fx) requestAnimationFrame(() => play(fx, bits));
  else if (mood === 'letter') { bits.forEach(b => b.remove()); panel.classList.add('is-done'); }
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
