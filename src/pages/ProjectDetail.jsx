import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import PageTransition from '../components/PageTransition.jsx';
import ImageLightbox from '../components/ImageLightbox.jsx';
import { GithubIcon } from '../components/BrandIcons.jsx';
import NotFound from './NotFound.jsx';
import { getProjectBySlug } from '../data/projects.js';

// Reusable detail template. Reads content from data/projects.js using the :slug route param.
export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [previewImage, setPreviewImage] = useState(null);
  const closePreview = useCallback(() => setPreviewImage(null), []);

  useEffect(() => {
    if (!project) return undefined;
    const previousTitle = document.title;
    document.title = `${project.title} — Airlangga Pangestu`;
    return () => {
      document.title = previousTitle;
    };
  }, [project]);

  if (!project) return <NotFound />;

  const { title, category, summary, description, role, techStack, keyFeatures, challenges, gallery, thumbnail, thumbnailAlt, liveUrl, githubUrl } = project;
  const hasLinks = Boolean(liveUrl || githubUrl);

  return (
    <PageTransition>
      <article className="mx-auto max-w-4xl py-6 sm:py-10">
        <Link
          to="/#projects"
          className="mx-5 inline-flex items-center gap-2 rounded text-sm sm:mx-6 text-muted transition hover:text-brand focus-visible:outline-brand"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Projects
        </Link>

        <div className="mt-6 overflow-hidden bg-white">
          <div className="px-5 py-8 sm:px-10">
            <p className="text-xs font-medium tracking-wide text-brand uppercase">{category}</p>
            <h1 className="mt-2 text-3xl font-bold text-ink">{title}</h1>
          </div>

          <img
            src={thumbnail}
            alt={thumbnailAlt}
            className="aspect-video w-full border-y border-line object-cover"
          />

          <div className="divide-y divide-line px-5 sm:px-10">
            <DetailSection title="Overview">
              <p className="leading-relaxed text-ink/85">{summary}</p>
            </DetailSection>

            <DetailSection title="Full Description">
              <div className="space-y-4 leading-relaxed text-ink/85">
                {description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </DetailSection>

            <DetailSection title="My Role">
              <p className="leading-relaxed text-ink/85">{role}</p>
            </DetailSection>

            <DetailSection title="Technologies Used">
              <ul className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line bg-gray-100 px-3 py-1 text-sm text-ink/85"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </DetailSection>

            <DetailSection title="Key Features">
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-ink/85 marker:text-muted">
                {keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </DetailSection>

            <DetailSection title="Challenges and Solutions">
              <div className="space-y-6">
                {challenges.map(({ challenge, solution }) => (
                  <div key={challenge} className="space-y-2">
                    <p className="font-medium text-ink">{challenge}</p>
                    <p className="border-l-2 border-brand pl-4 leading-relaxed text-ink/85">
                      <span className="font-medium text-ink">Solution: </span>
                      {solution}
                    </p>
                  </div>
                ))}
              </div>
            </DetailSection>

            {gallery.length > 0 && (
              <DetailSection title="Screenshots">
                <ul className="grid gap-4 sm:grid-cols-2">
                  {gallery.map((image) => (
                    <li key={image.src}>
                      <button
                        type="button"
                        onClick={() => setPreviewImage(image)}
                        aria-label={`Enlarge: ${image.alt}`}
                        className="group block w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-gray-100"
                      >
                        <img
                          src={image.src}
                          alt={image.alt}
                          loading="lazy"
                          decoding="async"
                          className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </DetailSection>
            )}

            {hasLinks && (
              <DetailSection title="Links">
                <div className="flex flex-wrap gap-3">
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-sm font-medium text-white transition hover:bg-brand-dark focus-visible:outline-brand"
                    >
                      <ExternalLink className="size-4" aria-hidden="true" />
                      Live Demo
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                  {githubUrl && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2 text-sm font-medium text-ink transition hover:border-brand hover:text-brand focus-visible:outline-brand"
                    >
                      <GithubIcon className="size-4" />
                      GitHub Repository
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </DetailSection>
            )}
          </div>
        </div>
      </article>

      <ImageLightbox image={previewImage} onClose={closePreview} />
    </PageTransition>
  );
}

function DetailSection({ title, children }) {
  return (
    <section className="py-6 sm:py-8">
      <h2 className="mb-4 text-lg font-semibold text-ink">{title}</h2>
      {children}
    </section>
  );
}
