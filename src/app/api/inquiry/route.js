import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/db';

// Public endpoint for the contact and price-request forms. Saves into the
// admin "Inquiries" inbox. Guarded by: same-site origin check, a hidden
// honeypot field, a per-IP rate limit and strict length/format checks.
export const dynamic = 'force-dynamic';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = globalThis.__inquiryHits || (globalThis.__inquiryHits = new Map());

const fail = (error, status = 400) => NextResponse.json({ ok: false, error }, { status });
const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '') || null;

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW_MS) hits.delete(k);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req) {
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return fail('Request blocked.', 403);

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object') return fail('Invalid request.');
  // Bots fill every field, people never see this one.
  if (body.website) return NextResponse.json({ ok: true });

  const ip = req.headers.get('cf-connecting-ip') || (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'local';
  if (limited(ip)) return fail('Too many requests. Please call or WhatsApp us instead.', 429);

  const name = text(body.name, 80);
  const phoneDigits = String(body.phone || '').replace(/\D/g, '');
  const email = text(body.email, 120);
  if (!name || name.length < 2) return fail('Please enter your name.');
  if (phoneDigits.length < 10 || phoneDigits.length > 13) return fail('Please enter a valid 10-digit mobile number.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter a valid email address.');

  await prisma.inquiry.create({
    data: {
      source: body.source === 'product' ? 'product' : 'contact',
      name,
      phone: text(body.phone, 20),
      email,
      location: text(body.location, 120),
      cropInterest: text(body.cropInterest, 80),
      product: text(body.product, 160),
      quantity: text(body.quantity, 40),
      season: text(body.season, 40),
      message: text(body.message, 2000),
    },
  });
  return NextResponse.json({ ok: true });
}
