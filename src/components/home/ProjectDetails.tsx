import type { Project } from '@/content/site';
import { tileClass } from '@/components/ui/Tile';
import Label from '@/components/ui/Label';
import TextLink from '@/components/ui/TextLink';
import PrototypePreview from './PrototypePreview';
import Screenshot from './Screenshot';
import styles from './ProjectDetails.module.css';

/**
 * The highlight panel describing the selected project.
 *
 * The parent passes a ref so it can scroll this panel into view on phones.
 * (React 19 lets components accept ref as a normal prop.)
 * aria-live="polite" makes screen readers announce the new project when
 * the selection changes.
 */
type ProjectDetailsProps = {
  project: Project;
  ref?: React.Ref<HTMLElement>;
};

export default function ProjectDetails({ project, ref }: ProjectDetailsProps) {
  return (
    <section
      ref={ref}
      id="project-details"
      className={tileClass({ highlight: true, className: `${styles.panel} reveal` })}
      aria-live="polite"
      aria-label={`${project.title} details`}
    >
      {/* Left column: overview */}
      <div>
        <Label className={styles.kind}>
          {project.kind} · {project.year}
        </Label>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>

        {project.image && (
          <Screenshot
            // key resets the image when the project changes, so the old one never flashes.
            key={project.id}
            image={project.image}
            className={styles.image}
            sizes="(max-width: 760px) 100vw, 560px"
          />
        )}

        {!project.image && project.showPrototypePreview && (
          <PrototypePreview className={styles.image} />
        )}

        <p className={styles.stack}>Stack: {project.stack}</p>

        {(project.liveUrl || project.codeUrl) && (
          <div className={styles.links}>
            {project.liveUrl && <TextLink href={project.liveUrl}>Visit the live site ↗</TextLink>}
            {project.codeUrl && <TextLink href={project.codeUrl}>View the code ↗</TextLink>}
          </div>
        )}
      </div>

      {/* Right column: the story */}
      <div>
        <DetailBlock heading="The problem" text={project.problem} />
        <DetailBlock heading="My approach" text={project.approach} />
        <DetailBlock heading="What I learned" text={project.learned} />

        {project.currentlyWorkingOn && project.currentlyWorkingOn.length > 0 && (
          <div className={styles.nextBox}>
            <Label>Currently working on</Label>
            <ul className={styles.nextList}>
              {project.currentlyWorkingOn.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/** A short heading with a paragraph under it. */
function DetailBlock({ heading, text }: { heading: string; text: string }) {
  return (
    <div className={styles.block}>
      <h4 className={styles.blockHeading}>{heading}</h4>
      <p className={styles.blockText}>{text}</p>
    </div>
  );
}
