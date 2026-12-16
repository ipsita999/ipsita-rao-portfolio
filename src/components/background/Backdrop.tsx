import Stripes from './Stripes';
import styles from './Backdrop.module.css';

/**
 * Decorative layers behind the content. All of it is hidden from screen
 * readers (aria-hidden) and ignores the mouse (pointer-events: none).
 *
 * - Neon glow and fireflies: only visible in dark mode (see --neon-display).
 * - Wash: soft color gradients that tint the grid.
 * - Stripes: the bands that follow the cursor.
 */
export default function Backdrop() {
  return (
    <>
      <div className={`${styles.layer} ${styles.neonGlow}`} aria-hidden="true" />
      <div className={`${styles.layer} ${styles.fireflies}`} aria-hidden="true">
        {FIREFLIES.map((fly, i) => (
          <span
            key={i}
            className={styles.firefly}
            style={{
              left: fly.x,
              top: fly.y,
              width: fly.size,
              height: fly.size,
              background: `var(--${fly.color})`,
              boxShadow: `0 0 ${fly.size * 3}px ${fly.size}px var(--${fly.color})`,
              animationDelay: `${fly.delay}s`,
              animationDuration: `${fly.duration}s`,
            }}
          />
        ))}
      </div>
      <div className={`${styles.layer} ${styles.wash}`} aria-hidden="true" />
      <Stripes />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Fireflies                                                           */
/* ------------------------------------------------------------------ */

type Firefly = {
  x: number;
  y: number;
  size: number;
  color: 'accent1' | 'accent2' | 'accent3' | 'accent4';
  delay: number;
  duration: number;
};

/**
 * Small pseudo-random number generator with a fixed seed. Using a seed
 * (instead of Math.random) means the server and the browser produce the
 * same fireflies, so React doesn't see a mismatch when it hydrates.
 */
function seededRandom(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const FIREFLIES: Firefly[] = (() => {
  const random = seededRandom(7);
  const colors = ['accent1', 'accent2', 'accent3', 'accent4'] as const;
  return Array.from({ length: 34 }, (_, i) => ({
    x: Math.round(random() * 1420),
    y: Math.round(random() * 2300),
    size: Math.round((2.2 + random() * 2.8) * 10) / 10,
    color: colors[i % colors.length],
    delay: Math.round(random() * 80) / 10,
    duration: Math.round((7 + random() * 6) * 10) / 10,
  }));
})();
