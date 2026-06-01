import { Reveal } from "./Reveal";

/** Consistent "01 / SECTION" micro-label used to open each section. */
export function SectionLabel({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <Reveal className="mb-8 flex items-center gap-3 sm:mb-12">
      <span className="label text-accent">{index} /</span>
      <span className="hairline max-w-[80px]" />
      <span className="label">{title}</span>
    </Reveal>
  );
}
