'use client';

import { useEffect, useRef } from 'react';
import styles from './Stripes.module.css';

/**
 * The flannel-style bands that follow the cursor.
 *
 * Eight vertical bands follow the mouse left and right, and eight
 * horizontal bands follow it up and down. Each band has its own delay, so
 * they trail behind the cursor at different speeds and overlap.
 *
 * Performance note: the cursor position is written straight to two CSS
 * variables (--x and --y) instead of React state. Moving the mouse then
 * never re-renders any components; the browser just animates the bands.
 */

type Band = {
  /** Thickness in px. */
  size: number;
  /** Offset from the cursor in px, so the bands spread out around it. */
  offset: number;
  /** Seconds it takes the band to catch up with the cursor. */
  lag: number;
  /** Light-mode opacity. Dark mode multiplies it by --stripe-strength. */
  opacity: number;
  /** Theme color variable to use. */
  color: 'accent1' | 'accent2' | 'accent3' | 'accent4' | 'text';
};

// Thickness, color and strength are shared by both directions.
const BAND_STYLE = [
  { size: 54, opacity: 0.11, color: 'accent3' },
  { size: 30, opacity: 0.17, color: 'accent1' },
  { size: 4, opacity: 0.3, color: 'accent1' },
  { size: 8, opacity: 0.34, color: 'accent2' },
  { size: 16, opacity: 0.19, color: 'accent4' },
  { size: 22, opacity: 0.07, color: 'text' },
  { size: 2, opacity: 0.36, color: 'accent2' },
  { size: 10, opacity: 0.18, color: 'accent3' },
] as const;

const VERTICAL_OFFSETS = [-177, -93, -42, -4, 26, 73, 121, 145];
const VERTICAL_LAGS = [0.55, 0.14, 0.3, 0.22, 0.48, 0.75, 0.62, 0.85];
const HORIZONTAL_OFFSETS = [-147, -77, -34, -4, 19, 56, 97, 115];
const HORIZONTAL_LAGS = [0.65, 0.24, 0.4, 0.32, 0.58, 0.85, 0.72, 0.95];

/** Horizontal bands are a little fainter than vertical ones. */
const HORIZONTAL_FADE = 0.7;

const VERTICAL: Band[] = BAND_STYLE.map((band, i) => ({
  ...band,
  offset: VERTICAL_OFFSETS[i],
  lag: VERTICAL_LAGS[i],
}));

const HORIZONTAL: Band[] = BAND_STYLE.map((band, i) => ({
  ...band,
  opacity: band.opacity * HORIZONTAL_FADE,
  offset: HORIZONTAL_OFFSETS[i],
  lag: HORIZONTAL_LAGS[i],
}));

/** Where the bands sit before the visitor moves the mouse. */
const START = { x: 980, y: 320 };

export default function Stripes() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;

    const handleMove = (event: PointerEvent) => {
      // Touch screens have no hovering cursor, so the bands stay put there.
      if (event.pointerType === 'touch') return;
      const bounds = layer.getBoundingClientRect();
      layer.style.setProperty('--x', `${event.clientX - bounds.left}px`);
      layer.style.setProperty('--y', `${event.clientY - bounds.top}px`);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      ref={ref}
      className={styles.stripes}
      aria-hidden="true"
      style={{ '--x': `${START.x}px`, '--y': `${START.y}px` } as React.CSSProperties}
    >
      {VERTICAL.map((band, i) => (
        <span key={`v${i}`} className={styles.vertical} style={bandStyle(band)} />
      ))}
      {HORIZONTAL.map((band, i) => (
        <span key={`h${i}`} className={styles.horizontal} style={bandStyle(band)} />
      ))}
    </div>
  );
}

/** Passes one band's settings to CSS as custom properties. */
function bandStyle(band: Band) {
  return {
    '--size': `${band.size}px`,
    '--offset': `${band.offset}px`,
    '--lag': `${band.lag}s`,
    '--opacity': band.opacity,
    '--color': `var(--${band.color})`,
  } as React.CSSProperties;
}
