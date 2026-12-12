import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import AnimatedBanner from './AnimatedBanner.jsx';
import SocialLinks from './SocialLinks.jsx';
import { profile } from '../data/profile.js';

export default function Profile() {
  return (
    <motion.section
      aria-labelledby="profile-heading"
      className="overflow-hidden bg-white"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <AnimatedBanner />

      <div className="px-10 pb-12 sm:px-24 lg:px-40">
        <div className="flex flex-col">
          <img
            src={profile.photo}
            alt={profile.photoAlt}
            width="128"
            height="128"
            className="relative -mt-16 size-32 rounded-full border-4 border-white bg-white object-cover"
          />

          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 id="profile-heading" className="text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                {profile.name}
              </h1>
              <p className="mt-1 text-base text-ink/85">{profile.title}</p>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="size-4" aria-hidden="true" />
                <span>{profile.location}</span>
              </p>
            </div>

            <SocialLinks />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
