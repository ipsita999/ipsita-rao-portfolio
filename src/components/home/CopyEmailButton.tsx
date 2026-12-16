'use client';

import { useEffect, useState } from 'react';

type CopyEmailButtonProps = {
  email: string;
  className?: string;
};

/**
 * Copies the email address to the clipboard and briefly says "Copied".
 * Handy for visitors who use webmail, where a mailto: link opens the wrong app.
 */
export default function CopyEmailButton({ email, className = '' }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  // Switch the label back after a moment.
  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      // The clipboard can be blocked (for example in some in-app browsers).
      setStatus('failed');
    }
  };

  const label = { idle: 'Copy email', copied: 'Copied', failed: 'Copy failed' }[status];

  return (
    <button type="button" onClick={copy} className={className}>
      {/* aria-live announces "Copied" to screen reader users. */}
      <span aria-live="polite">{label}</span>
    </button>
  );
}
