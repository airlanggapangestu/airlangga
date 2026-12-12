export default function ExperienceItem({ experience }) {
  const { company, logo, logoAlt, title, period, location, description } = experience;

  return (
    <article className="flex flex-col gap-4 sm:flex-row sm:gap-5">
      <img
        src={logo}
        alt={logoAlt}
        width="56"
        height="56"
        loading="lazy"
        decoding="async"
        className="size-14 shrink-0 rounded-full border border-line bg-white object-cover"
      />

      <div className="min-w-0 flex-1">
        <h3 className="text-base font-semibold text-ink sm:text-lg">{company}</h3>
        <p className="text-sm text-ink/85">{title}</p>
        <p className="mt-0.5 text-sm text-muted">
          {period} · {location}
        </p>

        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink/85 marker:text-muted">
          {description.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
