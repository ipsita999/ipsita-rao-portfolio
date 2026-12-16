'use client';

import { useRef, useState } from 'react';
import { projects } from '@/content/site';
import Label from '@/components/ui/Label';
import ProjectCard from './ProjectCard';
import ProjectDetails from './ProjectDetails';
import styles from './Projects.module.css';

/** Matches the phone breakpoint used in the CSS files. */
const PHONE_QUERY = '(max-width: 760px)';

/**
 * "Recent projects": a grid of project cards and, below it, a details
 * panel for whichever card is selected.
 */
export default function Projects() {
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const detailsRef = useRef<HTMLElement>(null);

  const selected = projects.find((project) => project.id === selectedId) ?? projects[0];

  const selectProject = (id: string) => {
    setSelectedId(id);

    // On phones the details panel sits below every card, so scroll to it.
    // On wider screens it's already in view next to the cards.
    if (window.matchMedia(PHONE_QUERY).matches) {
      requestAnimationFrame(() =>
        detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      );
    }
  };

  return (
    <section id="work" className={styles.section} aria-labelledby="work-heading">
      <div className={`${styles.heading} reveal`}>
        <div>
          <Label variant="eyebrow">Selected work</Label>
          <h2 id="work-heading" className={styles.title}>
            Recent <em>projects</em>
          </h2>
        </div>
        <p className={styles.hint}>Select a project to read the details.</p>
      </div>

      <div className={`${styles.cards} reveal`}>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            number={i + 1}
            featured={i === 0}
            selected={project.id === selected.id}
            onSelect={() => selectProject(project.id)}
          />
        ))}
      </div>

      <ProjectDetails ref={detailsRef} project={selected} />
    </section>
  );
}
