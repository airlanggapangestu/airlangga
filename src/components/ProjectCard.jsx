import { memo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Project card. Image-only hover treatment (white blur overlay + "View Details" button, no zoom).
// `faded` fades the bottom of the image while the grid is collapsed, so the last visible row
// looks as if more projects continue below. On touch devices (pointer-coarse) the overlay and
// button stay visible, so no hover is needed.
const ProjectCard = memo(function ProjectCard({ project, faded = false }) {
  const { slug, title, category, summary, thumbnail, thumbnailAlt } = project;
  const detailPath = `/projects/${slug}`;

  return (
    <article className="flex h-full flex-col">
      <Link
        to={detailPath}
        aria-label={`View details for ${title}`}
        className="group relative block aspect-[3/2] overflow-hidden"
      >
        <img
          src={thumbnail}
          alt={thumbnailAlt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-white/50 opacity-0 backdrop-blur-[2px] transition duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:bg-white/40 pointer-coarse:opacity-100 motion-reduce:transition-none"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="translate-y-2 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink opacity-0 shadow-sm transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 pointer-coarse:translate-y-0 pointer-coarse:opacity-100 motion-reduce:transition-none">
            View Details
            <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-white via-white/80 to-white/20 backdrop-blur-md transition-opacity duration-500 [mask-image:linear-gradient(to_top,black_40%,rgba(0,0,0,0.5)_70%,transparent)] motion-reduce:transition-none ${faded ? "opacity-100" : "opacity-0"}`}
        />
      </Link>

      <div className={`mt-5 flex flex-1 flex-col${faded ? " hidden" : ""}`}>
        <h3 className="text-base font-semibold text-ink">
          <Link
            to={detailPath}
            className="rounded hover:text-brand focus-visible:outline-brand"
          >
            {title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{category}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{summary}</p>
      </div>
    </article>
  );
});

export default ProjectCard;
