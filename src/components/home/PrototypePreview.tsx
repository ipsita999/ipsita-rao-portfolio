import styles from './PrototypePreview.module.css';

/**
 * A simple drawn stand-in for a project that has no screenshot yet.
 *
 * It sketches Whenever's idea: a week of days, each filled by how many
 * friends are free, with the best day highlighted. It's labeled
 * "Prototype in progress" so nobody mistakes it for the finished app.
 */

const DAYS = [
  { day: 'Mon', free: 0.35 },
  { day: 'Tue', free: 0.6 },
  { day: 'Wed', free: 0.25 },
  { day: 'Thu', free: 0.8 },
  { day: 'Fri', free: 1, best: true },
  { day: 'Sat', free: 0.7 },
  { day: 'Sun', free: 0.45 },
];

export default function PrototypePreview({ className = '' }: { className?: string }) {
  return (
    <figure className={`${styles.preview} ${className}`}>
      <div className={styles.week} aria-hidden="true">
        {DAYS.map(({ day, free, best }) => (
          <div key={day} className={styles.column}>
            <div className={`${styles.glass} ${best ? styles.best : ''}`}>
              <span className={styles.fill} style={{ height: `${free * 100}%` }} />
            </div>
            <span className={styles.day}>{day}</span>
          </div>
        ))}
      </div>
      <figcaption className={styles.caption}>Prototype in progress</figcaption>
    </figure>
  );
}
