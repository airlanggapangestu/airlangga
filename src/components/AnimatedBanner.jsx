// Decorative red/white banner. Pure CSS: layered blurred gradients drifting on seamless loops.
// Motion is disabled through `motion-reduce:` utilities for users who prefer reduced motion.
export default function AnimatedBanner() {
  return (
    <div
      aria-hidden="true"
      className="relative h-36 w-full overflow-hidden bg-brand sm:h-48"
    >
      <div className="absolute inset-0 bg-linear-to-br from-brand via-brand to-brand-dark" />

      <div className="absolute -top-1/2 -left-1/4 h-[200%] w-[70%] rounded-[50%] bg-white/55 blur-3xl animate-banner-a motion-reduce:animate-none" />
      <div className="absolute -top-1/3 -right-1/4 h-[170%] w-[55%] rounded-[50%] bg-white/40 blur-3xl animate-banner-b motion-reduce:animate-none" />
      <div className="absolute bottom-[-40%] left-1/3 h-[150%] w-[45%] rounded-[50%] bg-white/30 blur-3xl animate-banner-c motion-reduce:animate-none" />
    </div>
  );
}
