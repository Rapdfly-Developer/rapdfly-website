/* Draws the demo request ticket as a PNG and downloads it. Plain canvas, no
   libraries: a product photo on the left, the request in the middle, a
   tear-off stub with the reference on the right, and the "Received" stamp. */

export type Ticket = {
  ref: string; product: string; title: string; length: string;
  name: string; company: string; format: string; when: string;
  answers: [string, string][];
  accent: string;
  image: HTMLImageElement | null;
  fontDisplay: string; fontText: string;
};

const W = 1200, H = 630, SCALE = 2;
const INK = '#18181b', MUTED = '#71717a', LINE = '#e4e4e7', PAGE = '#f3f3f5', OK = '#1a7f4b';
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number | number[]) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Cut text to fit a width, ending with an ellipsis */
function fit(ctx: CanvasRenderingContext2D, text: string, max: number) {
  if (ctx.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > max) t = t.slice(0, -1);
  return `${t.trimEnd()}…`;
}

function draw(t: Ticket, withImage: boolean) {
  const canvas = document.createElement('canvas');
  canvas.width = W * SCALE; canvas.height = H * SCALE;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(SCALE, SCALE);
  const display = (size: number, weight = 750) => {
    ctx.font = `${weight} ${size}px ${t.fontDisplay}`;
    if ('fontStretch' in ctx) (ctx as any).fontStretch = 'semi-condensed';
  };
  const text = (size: number, weight = 500, family = t.fontText) => {
    ctx.font = `${weight} ${size}px ${family}`;
    if ('fontStretch' in ctx) (ctx as any).fontStretch = 'normal';
  };

  // Page and card
  ctx.fillStyle = PAGE; ctx.fillRect(0, 0, W, H);
  const cx = 40, cy = 40, cw = W - 80, ch = H - 80;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.10)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
  rounded(ctx, cx, cy, cw, ch, 32); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.restore();

  // Photo panel
  const px = cx, pw = 340;
  ctx.save();
  rounded(ctx, px, cy, pw, ch, [32, 0, 0, 32]); ctx.clip();
  const img = t.image;
  if (withImage && img && img.complete && img.naturalWidth) {
    const s = Math.max(pw / img.naturalWidth, ch / img.naturalHeight);
    const iw = img.naturalWidth * s, ih = img.naturalHeight * s;
    ctx.drawImage(img, px + (pw - iw) / 2, cy + (ch - ih) / 2, iw, ih);
  } else {
    // No photo: the product colour, soft rings and the product's initials
    ctx.fillStyle = t.accent; ctx.fillRect(px, cy, pw, ch);
    const g = ctx.createLinearGradient(px, cy, px + pw, cy + ch);
    g.addColorStop(0, 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(0,0,0,.22)');
    ctx.fillStyle = g; ctx.fillRect(px, cy, pw, ch);
    ctx.strokeStyle = 'rgba(255,255,255,.16)'; ctx.lineWidth = 2;
    for (let r = 60; r < 520; r += 46) { ctx.beginPath(); ctx.arc(px + pw + 10, cy - 20, r, 0, Math.PI * 2); ctx.stroke(); }
    const initials = t.product.replace(/^RF\s+/i, '').match(/[A-Za-z0-9]+/g)?.map(w => w[0]).join('').toUpperCase().slice(0, 3) || 'RF';
    display(150, 800); ctx.fillStyle = '#fff'; ctx.fillText(initials, px + 36, cy + ch - 44);
    text(18, 650); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillText('Demo ticket', px + 38, cy + 58);
  }
  ctx.restore();
  ctx.fillStyle = t.accent; ctx.fillRect(px + pw, cy, 6, ch);

  // Main column
  const mx = px + pw + 48, stubX = cx + cw - 190, mw = stubX - mx - 40;
  text(20, 800); ctx.fillStyle = INK; ctx.textBaseline = 'alphabetic';
  ctx.fillText('Rapdfly', mx, cy + 64);
  const brandW = ctx.measureText('Rapdfly').width;
  text(20, 500); ctx.fillStyle = MUTED; ctx.fillText('  ·  Demo request', mx + brandW, cy + 64);

  // Status pill
  text(15, 700);
  const status = 'Request received', sw = ctx.measureText(status).width + 44;
  rounded(ctx, mx + mw - sw, cy + 42, sw, 32, 16); ctx.fillStyle = 'rgba(26,127,75,.12)'; ctx.fill();
  ctx.beginPath(); ctx.arc(mx + mw - sw + 18, cy + 58, 4.5, 0, Math.PI * 2); ctx.fillStyle = OK; ctx.fill();
  ctx.fillText(status, mx + mw - sw + 30, cy + 63);

  display(60); ctx.fillStyle = INK;
  ctx.fillText(fit(ctx, t.product, mw), mx, cy + 148);
  text(20, 500); ctx.fillStyle = MUTED;
  ctx.fillText(fit(ctx, `${t.title} · ${t.length}`, mw), mx, cy + 184);

  // Fields
  const cols = [mx, mx + mw / 2 + 10], colW = mw / 2 - 10;
  const fields: [string, string][] = [['Guest', t.name], ['Company', t.company || 'Not given'], ['Format', t.format || 'Not given'], ['When', t.when]];
  fields.forEach(([k, v], i) => {
    const x = cols[i % 2], y = cy + 240 + Math.floor(i / 2) * 78;
    text(14, 650); ctx.fillStyle = MUTED; ctx.fillText(k, x, y);
    text(22, 650); ctx.fillStyle = INK; ctx.fillText(fit(ctx, v, colW), x, y + 30);
  });

  // Answers, as short lines under a rule
  let ay = cy + 418;
  if (t.answers.length) {
    ctx.fillStyle = LINE; ctx.fillRect(mx, ay - 26, mw, 1);
    t.answers.slice(0, 3).forEach(([k, v]) => {
      text(15, 650); ctx.fillStyle = MUTED; ctx.fillText(fit(ctx, k, 120), mx, ay);
      text(17, 600); ctx.fillStyle = INK; ctx.fillText(fit(ctx, v, mw - 136 - 240), mx + 136, ay); // stops short of the stamp
      ay += 30;
    });
  }
  text(14, 500); ctx.fillStyle = MUTED;
  const when = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  ctx.fillText(`Requested ${when}  ·  rapdfly.com`, mx, cy + ch - 34);

  // Tear line with notches, then the stub
  ctx.save();
  ctx.setLineDash([8, 8]); ctx.strokeStyle = '#d4d4d8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(stubX, cy + 30); ctx.lineTo(stubX, cy + ch - 30); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = PAGE;
  ctx.beginPath(); ctx.arc(stubX, cy, 18, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(stubX, cy + ch, 18, 0, Math.PI * 2); ctx.fill();
  ctx.save();
  ctx.translate(stubX + 95, cy + ch / 2); ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  text(14, 650); ctx.fillStyle = MUTED; ctx.fillText('Reference', 0, -24);
  text(28, 700, MONO); ctx.fillStyle = INK; ctx.fillText(t.ref, 0, 12);
  text(14, 600); ctx.fillStyle = MUTED; ctx.fillText(t.length, 0, 44);
  ctx.restore();

  // The stamp
  ctx.save();
  ctx.translate(mx + mw - 120, cy + ch - 120); ctx.rotate(-14 * Math.PI / 180);
  text(34, 800);
  const stampW = ctx.measureText('Received').width + 44;
  ctx.globalAlpha = .9; ctx.strokeStyle = t.accent; ctx.fillStyle = t.accent; ctx.lineWidth = 4;
  rounded(ctx, -stampW / 2, -30, stampW, 60, 12); ctx.stroke();
  ctx.textAlign = 'center'; ctx.fillText('Received', 0, 12);
  ctx.restore();

  return canvas;
}

const toBlob = (c: HTMLCanvasElement) => new Promise<Blob>((ok, no) => c.toBlob(b => (b ? ok(b) : no(new Error('No image'))), 'image/png'));

export async function downloadTicket(t: Ticket) {
  await document.fonts?.ready;
  let blob: Blob;
  try { blob = await toBlob(draw(t, true)); } catch { blob = await toBlob(draw(t, false)); }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `Rapdfly demo ticket ${t.ref}.png`;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
