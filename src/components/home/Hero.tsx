import { background, facts, mostRecently, profile, projects } from '@/content/site';
import { tileClass } from '@/components/ui/Tile';
import Label from '@/components/ui/Label';
import styles from './Hero.module.css';

/** Seconds between each tile's entrance, so they appear one after another. */
const STAGGER = 0.08;

/**
 * The opening bento grid: intro on the left, facts on the right, and a
 * bottom row with background, most recent role and the featured project.
 */
export default function Hero() {
  const featured = projects[0];

  return (
    <section id="top" className={styles.grid} aria-label="Introduction">
      {/* Intro */}
      <div className={`${tileClass({ className: styles.intro })} rise`}>
        <Label variant="eyebrow">
          {profile.role} · {profile.location}
        </Label>
        <h1 className={styles.name}>
          {profile.name}
          <span className={styles.dot}>.</span>
        </h1>
        <p className={styles.introText}>{profile.intro}</p>
        <div className={`${styles.actions} rise`} style={{ animationDelay: '0.2s' }}>
          <a href="#work" className={styles.primaryButton}>
            See my work
          </a>
          <a href={`mailto:${profile.email}`} className={styles.secondaryButton}>
            Get in touch
          </a>
        </div>
      </div>

      {/* Open to, Stack, Tools */}
      {facts.map((fact, i) => (
        <div
          key={fact.label}
          className={`${tileClass({ className: styles.fact })} rise`}
          style={{ animationDelay: `${0.1 + i * STAGGER}s` }}
        >
          <Label dot={fact.color}>{fact.label}</Label>
          <p className={styles.factValue}>{fact.value}</p>
          {fact.details?.map((line) => (
            <p key={line} className={styles.factDetail}>
              {line}
            </p>
          ))}
        </div>
      ))}

      {/* Background. "About" in the nav scrolls here. */}
      <div
        id="about"
        className={`${tileClass({ className: styles.small })} rise`}
        style={{ animationDelay: '0.35s' }}
      >
        <Label dot={background.color}>{background.label}</Label>
        <p className={styles.backgroundText}>{background.text}</p>
      </div>

      {/* Most recent role */}
      <div
        className={`${tileClass({ className: styles.small })} rise`}
        style={{ animationDelay: '0.42s' }}
      >
        <Label>{mostRecently.label}</Label>
        <p className={styles.recentTitle}>{mostRecently.organization}</p>
        <p className={styles.recentText}>{mostRecently.summary}</p>
      </div>

      {/* Featured project: jumps to the projects section */}
      <a
        href="#work"
        className={`${tileClass({ highlight: true, className: `${styles.small} ${styles.featured}` })} rise`}
        style={{ animationDelay: '0.5s' }}
      >
        <Label className={styles.featuredLabel}>Featured project</Label>
        <span className={styles.featuredTitle}>{featured.title}</span>
        <span className={styles.featuredMeta}>
          {featured.kind} · {featured.year}
          <span aria-hidden="true">→</span>
        </span>
      </a>
    </section>
  );
}
