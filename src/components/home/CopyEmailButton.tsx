'use client';

import { useEffect, useState } from 'react';
import styles from './CopyEmailButton.module.css';

/**
 * A small icon button that copies my email address. The icon turns into a
 * checkmark for a moment to confirm. Handy for visitors who use webmail,
 * where mailto: links often open the wrong app.
 */
export default function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  // Switch back to the copy icon after a moment.
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // The clipboard can be blocked (for example in some in-app browsers).
      // The address is visible right next to the button, so nothing is lost.
    }
  };

  const label = copied ? 'Email address copied' : 'Copy email address';

  return (
    <button type="button" onClick={copy} className={styles.button} aria-label={label} title={label}>
      {copied ? <CheckIcon /> : <CopyIcon />}
      {/* Announces "copied" to screen reader users. */}
      <span className={styles.visuallyHidden} aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
