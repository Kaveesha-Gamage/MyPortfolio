import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";
import { Editable } from "@/components/ui/Editable";
import { AwardIcon, ExternalIcon } from "@/components/ui/Icons";
import { certifications } from "@/data/career";
import { real, shouldRender } from "@/lib/placeholder";
import { asset } from "@/lib/paths";

/** Hidden entirely in production until at least one real certification is added. */
export function Certifications() {
  const items = certifications.filter(shouldRender);
  if (!items.length) return null;

  return (
    <Section id="certifications" title="Certifications & achievements">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c, i) => {
          const verify = real(c.verifyUrl);
          return (
            <Reveal as="li" key={c.title + i} delay={i * 0.05}>
              <Spotlight as="article" className="flex h-full flex-col rounded-[4px] border border-line bg-paper">
                <div className="relative aspect-[16/10] overflow-hidden rounded-t-[4px] border-b border-line bg-sand">
                  {c.image ? (
                    <Image src={asset(c.image)} alt={`Certificate: ${c.title}`} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
                  ) : (
                    <div className="grid h-full place-items-center text-terra">
                      <AwardIcon size={36} />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="title-serif text-[1.35rem] leading-snug text-charcoal">
                    <Editable value={c.title} />
                  </h3>
                  <p className="mt-2 text-sm font-medium text-earth">
                    <Editable value={c.issuer} />
                  </p>
                  {c.date ? (
                    <p className="label mt-2">
                      <Editable value={c.date} />
                    </p>
                  ) : null}
                  {c.credentialId ? (
                    <p className="mt-3 text-xs text-earth">
                      Credential ID: <Editable value={c.credentialId} />
                    </p>
                  ) : null}
                  <div className="mt-auto pt-5">
                    {verify ? (
                      <a href={verify} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal underline decoration-terra decoration-2 underline-offset-[6px] hover:text-earth">
                        Verify credential <ExternalIcon size={14} />
                        <span className="sr-only">for {c.title} (opens in a new tab)</span>
                      </a>
                    ) : c.verifyUrl ? (
                      <Editable value={c.verifyUrl} className="text-sm" />
                    ) : null}
                  </div>
                </div>
              </Spotlight>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
