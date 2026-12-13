// Sends a form submission to the admin "Inquiries" inbox.
// Returns { ok: true } or { ok: false, error }.
export async function submitInquiry(payload) {
  try {
    const res = await fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) return { ok: false, error: data.error || 'Could not send. Please try again or call us.' };
    return { ok: true };
  } catch {
    return { ok: false, error: 'No internet connection. Please try again or call us.' };
  }
}
