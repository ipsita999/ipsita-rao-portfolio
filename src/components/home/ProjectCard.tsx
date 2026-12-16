import type { Project } from '@/content/site';
import { tileClass } from '@/components/ui/Tile';
import Label from '@/components/ui/Label';
import Screenshot from './Screenshot';
import styles from './ProjectCard.module.css';

type ProjectCardProps = {
  project: Project;
  /** Position in the list, shown as "01", "02"… */
  number: number;
  /** The featured card is larger and shows its screenshot. */
  featured: boolean;
  selected: boolean;
  onSelect: () => void;
};

/**
 * A clickable project card. It's a <button> because clicking it changes
 * what the page shows (it doesn't navigate), and aria-pressed tells screen
 * readers which card is currently selected.
 */
export default function ProjectCard({
  project,
  number,
  featured,
  selected,
  onSelect,
}: ProjectCardProps) {
  const classes = [styles.card, featured && styles.featured, selected && styles.selected]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={tileClass({ className: classes })}
      onClick={onSelect}
      aria-pressed={selected}
      aria-controls="project-details"
    >
      <span className={styles.strip} style={{ background: `var(--${project.color})` }} />

      {featured && project.image && (
        <Screenshot
          image={project.image}
          className={styles.image}
          sizes="(max-width: 760px) 100vw, 700px"
        />
      )}

      <Label className={styles.meta}>
        {String(number).padStart(2, '0')} · {project.kind} · {project.year}
      </Label>
      <span className={styles.title}>{project.title}</span>
      <span className={styles.summary}>{project.summary}</span>
    </button>
  );
}
