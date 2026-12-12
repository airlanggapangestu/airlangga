import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition.jsx';

export default function NotFound() {
  return (
    <PageTransition>
      <main className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 py-24 text-center sm:px-6">
        <p className="text-sm font-medium tracking-wide text-brand uppercase">404</p>
        <h1 className="text-3xl font-bold text-ink">Page not found</h1>
        <p className="text-muted">The page you are looking for does not exist or has moved.</p>
        <Link
          to="/"
          className="mt-2 rounded-full border border-line bg-white px-5 py-2 text-sm font-medium text-ink transition hover:border-brand hover:text-brand focus-visible:outline-brand"
        >
          Back to home
        </Link>
      </main>
    </PageTransition>
  );
}
