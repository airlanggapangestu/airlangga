import { motion } from 'framer-motion';

const sectionMotion = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: 'easeOut' },
};

const DEFAULT_PADDING = 'px-10 sm:px-24 lg:px-40';

// Shared section wrapper: flat white section (no card, no radius, no border).
// `padding` sets the section's horizontal padding (heading included).
// `contentClassName` adjusts only the body below the heading, e.g. negative margins to widen it.
export default function SectionCard({
  id,
  title,
  children,
  padding = DEFAULT_PADDING,
  contentClassName = '',
}) {
  const headingId = `${id}-heading`;

  return (
    <motion.section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-6 bg-white py-12 sm:py-14 ${padding}`}
      {...sectionMotion}
    >
      <h2 id={headingId} className="text-xs font-medium tracking-[0.18em] text-ink uppercase">
        {title}
      </h2>
      <div className={`mt-6 ${contentClassName}`}>{children}</div>
    </motion.section>
  );
}
