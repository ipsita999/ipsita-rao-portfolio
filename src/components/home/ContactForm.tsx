'use client';

import { useState } from 'react';
import { profile } from '@/content/site';
import { CONTACT_LIMITS, validateContactMessage } from '@/lib/contact';
import styles from './ContactForm.module.css';

type Status =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'sent' }
  | { state: 'error'; message: string };

const FALLBACK_ERROR = `Sorry, your message didn't go through. Please email me at ${profile.email}.`;

/**
 * The message form. It posts to /api/contact, which emails me.
 *
 * It's a normal <form> with real labels and the browser's built-in checks
 * (required, type="email"), then the shared rules in lib/contact.ts run
 * before anything is sent.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));

    const check = validateContactMessage(values);
    if (!check.ok) {
      setStatus({ state: 'error', message: check.error });
      return;
    }

    setStatus({ state: 'sending' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Include the hidden spam-trap field so the server can check it.
        body: JSON.stringify({ ...check.data, company: values.company ?? '' }),
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        form.reset();
        setStatus({ state: 'sent' });
      } else if (response.status === 400 && typeof result.error === 'string') {
        // A validation message from the server, safe to show as-is.
        setStatus({ state: 'error', message: result.error });
      } else {
        setStatus({ state: 'error', message: FALLBACK_ERROR });
      }
    } catch {
      // Offline, or the request never reached the server.
      setStatus({ state: 'error', message: FALLBACK_ERROR });
    }
  };

  if (status.state === 'sent') {
    return (
      <div className={styles.sent} role="status">
        <p className={styles.sentTitle}>Thanks, your message is on its way.</p>
        <p className={styles.sentText}>I&apos;ll get back to you by email.</p>
        <button
          type="button"
          className={styles.textButton}
          onClick={() => setStatus({ state: 'idle' })}
        >
          Send another message
        </button>
      </div>
    );
  }

  const sending = status.state === 'sending';

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <label className={styles.field}>
          Name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={CONTACT_LIMITS.name}
            placeholder="Your name"
          />
        </label>
        <label className={styles.field}>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={CONTACT_LIMITS.email}
            placeholder="you@company.com"
          />
        </label>
      </div>

      <label className={styles.field}>
        Message
        <textarea
          name="message"
          rows={5}
          required
          maxLength={CONTACT_LIMITS.message}
          placeholder="Tell me about the role or project"
        />
      </label>

      {/* Spam trap: hidden from people (and screen readers), but bots fill it in. */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.footer}>
        <button type="submit" className={styles.submit} disabled={sending}>
          {sending ? 'Sending…' : 'Send message'}
        </button>
        {/* role="alert" reads errors out to screen reader users right away. */}
        {status.state === 'error' && (
          <p className={styles.error} role="alert">
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
