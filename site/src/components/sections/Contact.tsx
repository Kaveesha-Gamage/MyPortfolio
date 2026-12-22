import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/Icons";
import { Editable } from "@/components/ui/Editable";
import { site } from "@/config/site";
import { real } from "@/lib/placeholder";

export function Contact() {
  const email = real(site.email);
  const channels = [
    email ? { label: "Email", value: email, href: `mailto:${email}`, icon: MailIcon, external: false } : null,
    { label: "LinkedIn", value: "kaveesha-gamage", href: site.links.linkedin, icon: LinkedInIcon, external: true },
    { label: "GitHub", value: "Kaveesha-Gamage", href: site.links.github, icon: GitHubIcon, external: true },
  ].filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <Section
      id="contact"
      title="Get in touch"
      lead="I'm looking for software engineering and security roles. If you're hiring or want to talk about one of my projects, send me a message."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-14">
        <Reveal>
          <ul className="divide-y divide-line border-y border-line-strong">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-5 py-6 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:pl-2"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-charcoal/25 text-earth transition-colors duration-300 group-hover:border-terra group-hover:bg-terra group-hover:text-paper">
                    <c.icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="label block">{c.label}</span>
                    <span className="title-serif mt-1 block text-[1.25rem] leading-tight [overflow-wrap:anywhere] sm:text-[1.5rem] text-charcoal transition-colors duration-300 group-hover:text-terra">{c.value}</span>
                  </span>
                  {c.external ? <span className="sr-only">(opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
          {!email ? (
            <p className="mt-4 text-sm">
              <Editable value={site.email} />
            </p>
          ) : null}
        </Reveal>
        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
