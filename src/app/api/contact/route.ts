/**
 * POST /api/contact
 *
 * Receives the contact form and emails it to me through Resend
 * (https://resend.com). Runs on the server, so the API key never reaches
 * the browser.
 *
 * Environment variables (set in Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY    API key from the Resend dashboard (required)
 *   CONTACT_TO_EMAIL  Where messages are delivered (required)
 *   CONTACT_FROM      Optional sender, e.g. "Portfolio <hello@yourdomain.com>".
 *                     Defaults to Resend's test sender, which can only deliver
 *                     to the email address you signed up to Resend with.
 */

import { validateContactMessage } from '@/lib/contact';

const RESEND_URL = 'https://api.resend.com/emails';
const DEFAULT_FROM = 'Portfolio contact form <onboarding@resend.dev>';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Something went wrong. Please try again.' }, 400);
  }

  // Spam trap: the form has a hidden "company" field that people never see
  // or fill in. Bots fill in every field, so if it has a value, pretend the
  // message was sent and quietly drop it.
  if (typeof body === 'object' && body !== null && (body as Record<string, unknown>).company) {
    return json({ ok: true });
  }

  const result = validateContactMessage(body);
  if (!result.ok) {
    return json({ error: result.error }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    // Not set up yet. The form tells the visitor to email directly instead.
    console.error('Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.');
    return json({ error: 'not-configured' }, 503);
  }

  const { name, email, message } = result.data;

  const response = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? DEFAULT_FROM,
      to,
      // Hitting "Reply" in my inbox goes straight to the person who wrote in.
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\nFrom ${name} (${email})`,
    }),
  });

  if (!response.ok) {
    // Log the details for me in Vercel's logs; show the visitor something simple.
    console.error('Contact form: Resend error', response.status, await response.text());
    return json({ error: 'send-failed' }, 502);
  }

  return json({ ok: true });
}

function json(data: unknown, status = 200) {
  return Response.json(data, { status });
}
