import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Button";
import { Editable } from "@/components/ui/Editable";
import { ExternalIcon } from "@/components/ui/Icons";
import { securityJourney } from "@/data/career";
import { real, shouldRender } from "@/lib/placeholder";

export function SecurityJourney() {
  const items = securityJourney.filter(shouldRender);
  return (
    <Section
      id="security"
      title="My path into cybersecurity"
      lead="This section lists only milestones I can verify. I'll add labs and certifications here as I complete them."
    >
      <ol className="grid gap-5 md:grid-cols-2">
        {items.map((m, i) => {
          const link = m.link && real(m.link.href) ? m.link : undefined;
          return (
            <Reveal as="li" key={m.title} delay={i * 0.05} className={`group relative border border-line bg-paper/70 p-7 transition-[border-color,background-color] duration-500 hover:border-terra/50 hover:bg-paper sm:p-10 ${m.placeholder ? "opacity-80" : ""}`}>
              <span aria-hidden className="absolute top-0 left-0 h-[2px] w-10 bg-terra transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
              <div className="label flex items-center gap-3">
                <span className="title-serif grid size-9 place-items-center rounded-full border border-terra text-[1rem] tracking-normal text-charcoal normal-case tabular-nums">
                  {i + 1}
                </span>
                {m.period ? <Editable value={m.period} /> : null}
              </div>
              <h3 className="title-serif mt-6 text-[1.6rem] leading-tight text-charcoal">
                <Editable value={m.title} />
              </h3>
              <p className="mt-3 leading-[1.75] text-earth">
                <Editable value={m.description} />
              </p>
              {m.tags?.length ? (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {m.tags.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              ) : null}
              {link ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-charcoal underline decoration-terra decoration-2 underline-offset-[6px] hover:text-earth">
                  {link.label} <ExternalIcon size={14} />
                </a>
              ) : null}
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
