import { profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white px-4 py-10 text-center text-sm text-muted">
      <p>{profile.copyright}</p>
    </footer>
  );
}
