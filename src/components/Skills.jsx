import { profile } from '../data/profile.js';

export default function Skills() {
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {profile.skills.map((skill) => (
        <li
          key={skill}
          className="rounded-full border border-line px-3 py-1 text-sm text-black"
        >
          {skill}
        </li>
      ))}
    </ul>
  );
}
