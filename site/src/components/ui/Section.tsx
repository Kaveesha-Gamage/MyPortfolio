import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Standard section: an editorial serif heading over a hairline rule, then the content. */
export function Section({ id, title, lead, children, className }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 sm:py-28 ${className ?? ""}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 sm:mb-16">
          <div className="flex items-end gap-6">
            <h2 id={`${id}-title`} className="text-[clamp(2.4rem,5.4vw,4.25rem)] leading-[1.02] text-charcoal">
              {title}
            </h2>
            <span aria-hidden className="mb-[0.85em] hidden h-px min-w-12 flex-1 bg-line-strong sm:block" />
            <span aria-hidden className="mb-[0.78em] hidden size-1.5 shrink-0 rotate-45 bg-terra sm:block" />
          </div>
          {lead ? <p className="mt-6 max-w-2xl text-lg leading-[1.75] text-earth">{lead}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
