import type { AccentColor } from '@/content/site';
import styles from './Label.module.css';

type LabelProps = {
  children: React.ReactNode;
  /** Adds a small colored square before the text. */
  dot?: AccentColor;
  /**
   * "small" is the muted 10px label inside tiles.
   * "eyebrow" is the colored 11px label above headings.
   */
  variant?: 'small' | 'eyebrow';
  className?: string;
};

/** Small uppercase monospace text, like "OPEN TO" or "SELECTED WORK". */
export default function Label({ children, dot, variant = 'small', className = '' }: LabelProps) {
  const text = (
    <span className={`${styles.label} ${styles[variant]} ${className}`}>{children}</span>
  );

  if (!dot) return text;

  return (
    <div className={styles.withDot}>
      <span className={styles.dot} style={{ background: `var(--${dot})` }} />
      {text}
    </div>
  );
}
