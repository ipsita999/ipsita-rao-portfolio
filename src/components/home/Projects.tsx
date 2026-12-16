'use client';

import { useRef, useState } from 'react';
import { projects } from '@/content/site';
import Label from '@/components/ui/Label';
import ProjectCard from './ProjectCard';
import ProjectDetails from './ProjectDetails';
import styles from './Projects.module.css';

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

    // The details panel sits below the cards, usually off screen, so bring
    // it into view; otherwise the click looks like it did nothing.
    // requestAnimationFrame waits until React has rendered the new project.
    // Visitors who prefer reduced motion get an instant jump instead of a glide.
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() =>
      detailsRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      }),
    );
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
