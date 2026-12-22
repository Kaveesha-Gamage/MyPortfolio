import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Button";
import { securitySkills, skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <Section
      id="skills"
      title="Technical skills"
      lead="Technologies I've used in internship work and in my own repositories."
    >
      <div className="grid gap-5 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={i * 0.05} className="group relative h-full border border-line bg-paper/70 p-7 transition-[border-color,background-color] duration-500 hover:border-terra/50 hover:bg-paper sm:p-9">
            <span aria-hidden className="absolute top-0 left-0 h-[2px] w-10 bg-terra transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
            <h3 className="title-serif text-[1.6rem] text-charcoal">{g.title}</h3>
            <p className="mt-1.5 text-sm text-earth">{g.summary}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${g.title} skills`}>
              {g.skills.map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="relative mt-5 overflow-hidden border border-earth/25 bg-sand/70 p-7 sm:p-10">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-terra" />
        <h3 className="title-serif text-[1.9rem] text-charcoal">Cybersecurity</h3>
        <p className="mt-1.5 max-w-2xl text-sm text-earth">
          Split by depth of experience, so it&apos;s clear what I&apos;ve built and what I&apos;m still learning.
        </p>
        <div className="mt-7 grid gap-8 md:grid-cols-2">
          {[securitySkills.applied, securitySkills.learning].map((g, idx) => (
            <div key={g.title}>
              <h4 className="label flex items-center gap-2.5 text-charcoal">
                <span aria-hidden className={`size-1.5 rotate-45 ${idx === 0 ? "bg-terra" : "bg-earth"}`} />
                {g.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-earth">{g.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s}>
                    <Tag tone={idx === 0 ? "accent" : "default"}>{s}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
