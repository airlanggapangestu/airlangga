import { useCallback, useState } from 'react';
import SectionCard from './SectionCard.jsx';
import AchievementItem from './AchievementItem.jsx';
import ImageLightbox from './ImageLightbox.jsx';
import { achievements } from '../data/achievements.js';

export default function Achievements() {
  const [previewImage, setPreviewImage] = useState(null);
  const closePreview = useCallback(() => setPreviewImage(null), []);

  return (
    <SectionCard id="achievements" title="Achievements">
      <ul>
        {achievements.map((achievement, index) => (
          <li
            key={achievement.id}
            className={index > 0 ? 'mt-6 border-t border-line pt-6' : ''}
          >
            <AchievementItem achievement={achievement} onPreview={setPreviewImage} />
          </li>
        ))}
      </ul>

      <ImageLightbox image={previewImage} onClose={closePreview} />
    </SectionCard>
  );
}
