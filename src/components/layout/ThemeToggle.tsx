'use client';

import { useEffect, useState } from 'react';
import { applyTheme, getCurrentTheme, type Theme } from '@/lib/theme';
import styles from './ThemeToggle.module.css';

/**
 * The moon/sun button that switches between light and dark mode.
 *
 * Both icons are always rendered and CSS shows the right one for the active
 * theme. That way the icon is correct on the very first paint, before
 * React has loaded.
 */
export default function ThemeToggle({ className = '' }: { className?: string }) {
  // Matches the server render; corrected from <html data-theme> after mount.
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    setTheme(getCurrentTheme());
  }, []);

  const nextTheme: Theme = theme === 'light' ? 'dark' : 'light';

  const toggle = () => {
    applyTheme(nextTheme);
    setTheme(nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`${styles.toggle} ${className}`}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
    >
      <span className={styles.moon} aria-hidden="true">
        ☾
      </span>
      <span className={styles.sun} aria-hidden="true">
        ☀
      </span>
    </button>
  );
}
