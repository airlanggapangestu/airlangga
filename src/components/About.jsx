import SectionCard from "./SectionCard.jsx";
import Skills from "./Skills.jsx";
import { profile } from "../data/profile.js";

// Phrase in the lead paragraph that gets the orange-to-white gradient highlight.
const HIGHLIGHT = 'building innovative and impactful';

export default function About() {
  const [lead, ...rest] = profile.about;
  const highlightAt = lead.indexOf(HIGHLIGHT);
  const leadBefore = highlightAt === -1 ? lead : lead.slice(0, highlightAt);
  const leadAfter = highlightAt === -1 ? '' : lead.slice(highlightAt + HIGHLIGHT.length);

  return (
    <SectionCard id="about" title="About Me">
      <p className="text-2xl leading-snug font-normal text-ink sm:text-3xl">
        {leadBefore}
        {highlightAt !== -1 && (
          <span className="box-decoration-slice bg-linear-to-r from-red-300 to-white">
            {HIGHLIGHT}
          </span>
        )}
        {leadAfter}
      </p>

      <div className="mt-6 space-y-4 text-base leading-[1.75] text-muted sm:text-lg">
        {rest.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10">
        <h3 className="text-xs font-medium tracking-[0.18em] text-black uppercase">
          Skills
        </h3>
        <Skills />
      </div>
    </SectionCard>
  );
}
