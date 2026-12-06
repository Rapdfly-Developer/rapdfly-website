/* Shared motion for forms and things that open:
   - showSent(): a form card turns into a "sent" message. The card glides to its
     new height, a ring and tick draw themselves, a few dots burst and the words
     rise in. "Send another" glides the form back.
   - expand(): opens or closes a panel by gliding its height (FAQ answers, the
     service rows on phones). */
import { reduce } from './motion';

const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const EASE = 'cubic-bezier(.22, 1, .36, 1)';

/** The animated tick: a ring that draws itself, a tick, and a small burst of dots */
export const sentMark = () =>
  `<span class="sent-ico" aria-hidden="true"><svg class="sent-mark" viewBox="0 0 64 64"><circle class="sent-ring" cx="32" cy="32" r="28"/><path class="sent-tick" d="M20 33.5l8 8 16-17"/></svg><span class="sent-burst">${
    Array.from({ length: 10 }, (_, i) => `<i style="--a:${i * 36}deg;--d:${(i % 3) * 40}ms"></i>`).join('')}</span></span>`;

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

export function showSent(card: HTMLElement, o: { title: string; line: string; again?: string; onAgain?: () => void }) {
  const from = card.offsetHeight;
  let panel = card.querySelector<HTMLElement>(':scope > .sent');
  if (!panel) { panel = document.createElement('div'); panel.className = 'sent'; panel.setAttribute('role', 'status'); card.append(panel); }
  panel.innerHTML = `${sentMark()}<h3 class="sent-title">${esc(o.title)}</h3><p class="sent-line">${esc(o.line)}</p>${
    o.again ? `<button type="button" class="btn btn--ghost btn--sm sent-again">${esc(o.again)}<span class="btn-ico"><i class="ph ph-arrow-counter-clockwise"></i><i class="ph ph-arrow-counter-clockwise"></i></span></button>` : ''}`;
  // The card keeps its size, so nothing around it moves; the message sits centred in it
  card.style.minHeight = `${from}px`;
  card.classList.add('is-sent');
  glide(card, from);
  panel.querySelector('.sent-again')?.addEventListener('click', () => {
    const h = card.offsetHeight;
    card.classList.remove('is-sent');
    card.style.minHeight = '';
    o.onAgain?.();
    glide(card, h);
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
