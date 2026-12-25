import { Reveal } from "@/components/Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
};

export function SectionHeading({ index, eyebrow, title }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
        {index} — {eyebrow}
      </p>
      <h2 className="font-display mt-4 max-w-3xl text-4xl leading-[1.1] tracking-tight text-ink md:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}
