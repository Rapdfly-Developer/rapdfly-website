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

export async function sendEnquiry(payload: Enquiry) {
  // Local preview has no serverless function; simulate the success path.
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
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
