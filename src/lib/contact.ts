/**
 * Rules for the contact form, shared by the browser and the server.
 *
 * The browser checks them first so people get instant feedback; the
 * server checks them again because anyone can send requests to the API
 * directly, skipping the form.
 */

export const CONTACT_LIMITS = {
  name: 100,
  email: 200,
  message: 5000,
} as const;

export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

/** Simple shape check: something@something.something, no spaces. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates and tidies raw form input.
 * Returns the cleaned message, or an error that's safe to show the visitor.
 */
export function validateContactMessage(
  input: unknown,
): { ok: true; data: ContactMessage } | { ok: false; error: string } {
  if (typeof input !== 'object' || input === null) {
    return { ok: false, error: 'Something went wrong. Please try again.' };
  }

  const raw = input as Record<string, unknown>;
  const name = String(raw.name ?? '').trim();
  const email = String(raw.email ?? '').trim();
  const message = String(raw.message ?? '').trim();

  if (!name || !email || !message) {
    return { ok: false, error: 'Please fill in your name, email and message.' };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (
    name.length > CONTACT_LIMITS.name ||
    email.length > CONTACT_LIMITS.email ||
    message.length > CONTACT_LIMITS.message
  ) {
    return { ok: false, error: 'Your message is too long. Please shorten it and try again.' };
  }

  return { ok: true, data: { name, email, message } };
}
