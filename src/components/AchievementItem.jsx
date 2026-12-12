import { Maximize2 } from 'lucide-react';

// Width of the certificate row on desktop, by how many images it holds.
const DESKTOP_WIDTH = { 1: 'md:w-72', 2: 'md:w-96', 3: 'md:w-[28rem]' };

// Date, title and description on the left; 1–3 certificates on the right, side by side
// (stacked below the text on mobile, still side by side).
export default function AchievementItem({ achievement, onPreview }) {
  const { date, title, description, images } = achievement;
  const shown = images.slice(0, 3);
  const widthClass = DESKTOP_WIDTH[shown.length] ?? DESKTOP_WIDTH[3];

  return (
    <article className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
      <div className="min-w-0">
        <p className="text-sm text-muted">{date}</p>
        <h3 className="mt-1 text-base font-semibold text-ink sm:text-lg">{title}</h3>
        <p className="mt-2 text-sm text-ink/85">{description}</p>
      </div>

      <div className={`flex w-full shrink-0 gap-3 ${widthClass}`}>
        {shown.map((image) => (
          <button
            key={image.src}
            type="button"
            onClick={() => onPreview({ src: image.src, alt: image.alt })}
            aria-label={`View larger certificate: ${title}`}
            className="group relative min-w-0 flex-1 cursor-zoom-in overflow-hidden rounded-lg border border-line bg-gray-100"
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
            />
            <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs text-ink opacity-0 shadow-sm transition group-hover:opacity-100 group-focus-visible:opacity-100 pointer-coarse:opacity-100">
              <Maximize2 className="size-3.5" aria-hidden="true" />
              View
            </span>
          </button>
        ))}
      </div>
    </article>
  );
}
