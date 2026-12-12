import SectionCard from './SectionCard.jsx';
import ExperienceItem from './ExperienceItem.jsx';
import { experiences } from '../data/experience.js';

export default function Experience() {
  return (
    <SectionCard id="experience" title="Experience">
      <ul>
        {experiences.map((experience, index) => (
          <li
            key={experience.id}
            className={index > 0 ? 'mt-6 border-t border-line pt-6' : ''}
          >
            <ExperienceItem experience={experience} />
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
