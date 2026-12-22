import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Button";
import { Editable } from "@/components/ui/Editable";
import { experience } from "@/data/career";
import { isPlaceholder, real, shouldRender } from "@/lib/placeholder";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="relative space-y-14 border-l border-earth/35 pl-8 sm:pl-12">
        {experience.map((job) => {
          const org = real(job.organization);
          const hasDates = !isPlaceholder(job.start) || !isPlaceholder(job.end);
          return (
            <Reveal as="li" key={job.role + job.context} className="relative">
              <span aria-hidden className="absolute top-3 -left-[calc(2rem+6px)] size-[11px] rotate-45 bg-terra ring-[5px] ring-paper sm:-left-[calc(3rem+6px)]" />
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="title-serif text-[clamp(1.6rem,2.8vw,2.1rem)] leading-tight text-charcoal">{job.role}</h3>
                <p className="label tabular-nums">
                  {hasDates ? (
                    <>
                      <Editable value={job.start} /> to <Editable value={job.end} />
                    </>
                  ) : (
                    <Editable value={job.start} />
                  )}
                </p>
              </div>
              <p className="mt-2 text-earth">
                <Editable value={job.organization} className="block font-medium text-charcoal" />
                <span className={org ? "label" : ""}>{job.context}</span>
              </p>
              <ul className="mt-6 max-w-3xl space-y-3.5">
                {job.points.filter(shouldRender).map((pt) => (
                  <li key={pt.text} className="flex gap-3.5 leading-[1.75] text-charcoal">
                    <span aria-hidden className="mt-[0.8rem] h-px w-4 shrink-0 bg-terra" />
                    <Editable value={pt.text} />
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
                {job.tech.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
