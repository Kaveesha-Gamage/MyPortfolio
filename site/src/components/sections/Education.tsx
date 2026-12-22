import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Editable } from "@/components/ui/Editable";
import { education } from "@/data/career";
import { shouldRender } from "@/lib/placeholder";

export function Education() {
  return (
    <Section id="education" title="Education">
      {education.map((e) => (
        <Reveal key={e.degree} className="relative grid gap-8 border-y border-line-strong py-10 md:grid-cols-[1fr_1.3fr] md:gap-12">
          <div>
            <h3 className="title-serif text-[clamp(1.8rem,3.2vw,2.5rem)] leading-[1.1] text-charcoal">{e.degree}</h3>
            <p className="mt-4 text-[1.05rem] font-medium text-charcoal">{e.institution}</p>
            {e.department ? <p className="mt-0.5 text-sm text-earth">{e.department}</p> : null}
            <p className="label mt-5">
              <Editable value={e.graduation} />
            </p>
          </div>
          <ul className="space-y-4 md:border-l md:border-earth/35 md:pl-10">
            {e.details.filter(shouldRender).map((d) => (
              <li key={d.text} className="flex gap-3.5 leading-[1.75] text-charcoal">
                <span aria-hidden className="mt-[0.6rem] size-1.5 shrink-0 rotate-45 bg-terra" />
                <Editable value={d.text} />
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </Section>
  );
}
