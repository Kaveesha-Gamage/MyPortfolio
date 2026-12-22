import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { FeaturedProject } from "@/components/projects/FeaturedProject";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { featuredProjects, otherProjects } from "@/data/projects";
import { site } from "@/config/site";
import { GitHubIcon } from "@/components/ui/Icons";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Featured projects"
      lead="Internship work, my final-year research, and projects from my public GitHub. Where source code belongs to the organisation and isn't public, I describe the work instead of linking to it."
    >
      <div className="space-y-10 sm:space-y-14">
        {featuredProjects.map((p, i) => (
          <Reveal key={p.slug}>
            <FeaturedProject project={p} flip={i % 2 === 1} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-28 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="title-serif text-[clamp(1.9rem,3.4vw,2.6rem)] leading-tight text-charcoal">More from GitHub</h3>
          <p className="mt-3 text-earth">Smaller builds and team projects. Select one to see the details.</p>
        </div>
        <a
          href={site.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-charcoal underline decoration-terra decoration-2 underline-offset-[6px] transition-colors duration-300 hover:text-earth"
        >
          <GitHubIcon size={16} /> All repositories
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Reveal>
      <Reveal className="mt-8 border-t border-line-strong">
        {otherProjects.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </Reveal>
    </Section>
  );
}
