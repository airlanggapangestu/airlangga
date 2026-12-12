import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionCard from './SectionCard.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../data/projects.js';

const INITIAL_COUNT = 4;
const COLUMNS = 2;

export default function Projects() {
  const [expanded, setExpanded] = useState(false);

  const initialProjects = projects.slice(0, INITIAL_COUNT);
  const extraProjects = projects.slice(INITIAL_COUNT);
  const hasMore = extraProjects.length > 0;
  // The last visible row is the one before the Show More button; fade it while collapsed.
  const fadeFromIndex = INITIAL_COUNT - COLUMNS;

  const toggleExpanded = () => {
    if (expanded) {
      // Bring the section back into view so the user is not left below the collapsed grid.
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setExpanded((value) => !value);
  };

  return (
    <SectionCard id="projects" title="Projects" contentClassName="sm:-mx-20 lg:-mx-34">
      <ul id="projects-grid" className="grid gap-x-12 gap-y-14 sm:grid-cols-2">
        {initialProjects.map((project, index) => (
          // On mobile only the first 3 projects show while collapsed; the 3rd is the faded one.
          <li
            key={project.id}
            className={!expanded && index === 3 ? 'max-sm:hidden' : undefined}
          >
            <ProjectCard project={project} faded={!expanded && hasMore && index >= fadeFromIndex} />
          </li>
        ))}

        <AnimatePresence initial={false}>
          {expanded &&
            extraProjects.map((project, index) => (
              <motion.li
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.06 }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
        </AnimatePresence>
      </ul>

      {hasMore && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={toggleExpanded}
            aria-expanded={expanded}
            aria-controls="projects-grid"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-5 py-2 text-sm font-medium text-ink transition hover:border-brand hover:text-brand focus-visible:outline-brand"
          >
            {expanded ? 'Show Less' : 'Show More'}
            <ChevronDown
              className={`size-4 transition-transform duration-300 motion-reduce:transition-none ${expanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </SectionCard>
  );
}
