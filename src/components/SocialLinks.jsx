import { Globe, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx';
import { profile } from '../data/profile.js';

const ICONS = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  website: Globe,
  email: Mail,
};

// Social and contact links. Entries with an empty href are skipped.
export default function SocialLinks() {
  const links = profile.socialLinks.filter((link) => link.href);

  return (
    <ul className="flex items-center gap-2" aria-label="Social and contact links">
      {links.map(({ label, icon, href, external }) => {
        const Icon = ICONS[icon];
        const externalProps = external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {};

        return (
          <li key={label}>
            <a
              href={href}
              aria-label={external ? `${label} (opens in a new tab)` : label}
              title={label}
              className="flex size-10 items-center justify-center rounded-full border border-line text-muted transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand focus-visible:outline-brand"
              {...externalProps}
            >
              <Icon className="size-5" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
