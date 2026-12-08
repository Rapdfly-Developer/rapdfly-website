/* Sends an enquiry to the existing /api/contact function (Zoho SMTP).
   The API keeps its six spam layers; we always send the honeypot and fill time. */
export interface Enquiry {
  name: string; email: string; company?: string; phone?: string;
  engagementModel?: string; service?: string; message: string;
  /** Which form it came from, so the email reads right */
  kind?: 'enquiry' | 'demo' | 'careers';
  /** Labelled rows for the email; empty values are dropped */
  details?: [string, string][];
  website: string; elapsed: number;
}

/* A local-only helper (scripts/try-local.ts, never committed) can switch on
   try mode for testing. Without that file this finds nothing and does nothing. */
import.meta.glob('./try-local.ts', { eager: true });
const trying = () => (window as any).__rfTry === true;

export async function sendEnquiry(payload: Enquiry) {
  // Local preview has no serverless function, and try mode sends nothing: act out the success path.
  if (trying() || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    await new Promise(r => setTimeout(r, 900));
    return;
  }
  const res = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || 'Something went wrong.');
}

/** Marks invalid .field blocks inside scope and focuses the first one. */
export function validate(scope: HTMLElement): boolean {
  let first: HTMLElement | null = null;
  scope.querySelectorAll<HTMLElement>('.field').forEach(f => {
    const input = f.querySelector<HTMLInputElement>('.input, .select, .textarea');
    if (!input) return;
    const ok = input.checkValidity();
    f.toggleAttribute('data-invalid', !ok);
    if (!ok && !first) first = input;
  });
  (first as HTMLElement | null)?.focus();
  return !first;
}
