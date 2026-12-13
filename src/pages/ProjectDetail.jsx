import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageTransition from '../components/PageTransition.jsx';
import NotFound from './NotFound.jsx';
import { getProjectBySlug } from '../data/projects.js';
import { profile } from '../data/profile.js';

// Reusable detail template. Reads content from data/projects.js using the :slug route param.
export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    if (!project) return undefined;
    const previousTitle = document.title;
    document.title = `${project.title} — ${profile.name}`;
    return () => {
      document.title = previousTitle;
    };
  }, [project]);

  if (!project) return <NotFound />;

  const { title, category, description, thumbnail, thumbnailAlt } = project;
  const tags = category.split(',').map((tag) => tag.trim()).filter(Boolean);

  return (
    <PageTransition>
      <article className="mx-auto w-full max-w-5xl bg-white py-6 sm:py-10">
        <div className="px-5 sm:px-24 lg:px-40">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 rounded text-sm text-muted transition hover:text-ink focus-visible:outline-brand"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to projects
          </Link>
        </div>

        <div className="mt-6 overflow-hidden bg-white">
          <div className="px-5 pt-8 pb-6 sm:px-24 lg:px-40">
            <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">{title}</h1>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={profile.photo}
                  alt={profile.photoAlt}
                  className="size-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">{profile.name}</p>
                  <p className="text-xs text-muted">{profile.title}</p>
                </div>
              </div>

              {tags.length > 0 && (
                <>
                  <span aria-hidden="true" className="hidden h-10 w-px bg-line sm:block" />
                  <ul className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold tracking-wide text-muted uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          {thumbnail && (
            <div className="px-5 sm:px-24 lg:px-40">
              <img
                src={thumbnail}
                alt={thumbnailAlt}
                className="h-auto w-full rounded-lg"
              />
            </div>
          )}

          <div className="space-y-4 px-5 py-8 text-base leading-relaxed text-ink/85 sm:px-24 lg:px-40">
            {description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </PageTransition>
  );
}
