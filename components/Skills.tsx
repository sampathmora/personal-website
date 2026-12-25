import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { certifications, education, skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-line px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="Skills"
          title="Tools, credentials, and study."
        />

        <div className="grid gap-10 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.05}>
              <div className="border-t border-line pt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                  {group.label}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[15px] leading-7 text-ink">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          <Reveal>
            <div className="border-t border-line pt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                Certifications
              </h3>
              <ul className="mt-5 space-y-3 text-[15px] leading-7 text-ink">
                {certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="border-t border-line pt-6">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                Education
              </h3>
              <p className="mt-5 text-lg text-ink">{education.degree}</p>
              <p className="mt-1 text-muted">{education.school}</p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {education.dates}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
