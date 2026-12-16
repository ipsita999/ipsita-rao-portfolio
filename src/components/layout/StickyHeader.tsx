'use client';

import { useEffect, useState } from 'react';
import styles from './Header.module.css';

/**
 * The <header> element, kept stuck to the top of the screen.
 *
 * At the very top of the page the header is see-through, matching the
 * design. Once the visitor scrolls, it gets a frosted background so the
 * nav stays readable over the content passing underneath.
 *
 * This is the only part of the header that needs JavaScript, so it's split
 * out as a small client component and the rest stays server-rendered.
 */
export default function StickyHeader({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className={styles.header} data-scrolled={scrolled}>
      {children}
    </header>
  );
}
