import Image from "next/image";
import type { Project } from "@/data/projects";
import { Spotlight } from "@/components/ui/Spotlight";
import { Tag } from "@/components/ui/Button";
import { Editable } from "@/components/ui/Editable";
import { ExternalIcon, GitHubIcon, LockIcon } from "@/components/ui/Icons";
import { isDev, isPlaceholder } from "@/lib/placeholder";
import { ProjectArt } from "./ProjectArt";
import { Parallax } from "@/components/ui/Parallax";
import { asset } from "@/lib/paths";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-charcoal px-4 font-medium text-charcoal transition-colors duration-300 hover:border-terra hover:bg-charcoal hover:text-paper"
        >
          <GitHubIcon size={16} /> Source on GitHub
          <span className="sr-only">for {project.title} (opens in a new tab)</span>
        </a>
      ) : null}
      {project.demo ? (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-charcoal px-4 font-medium text-charcoal transition-colors duration-300 hover:border-terra hover:bg-charcoal hover:text-paper"
        >
          <ExternalIcon size={16} /> Live demo
          <span className="sr-only">for {project.title} (opens in a new tab)</span>
        </a>
      ) : null}
      {project.source === "private" ? (
        <span className="inline-flex items-center gap-2 text-earth">
          <LockIcon size={15} className="text-terra" /> {project.sourceNote}
        </span>
      ) : null}
    </div>
  );
}

export function FeaturedProject({ project, flip }: { project: Project; flip?: boolean }) {
  const research = project.research?.filter((r) => isDev || !isPlaceholder(r.value)) ?? [];
  return (
    <Spotlight as="article" className="rounded-[4px] border border-line bg-paper">
      <div className={`grid overflow-hidden rounded-[4px] lg:grid-cols-[1fr_1.15fr] ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="relative min-h-64 overflow-hidden border-b border-line bg-sand lg:min-h-full lg:border-b-0">
          <div aria-hidden className="absolute inset-4 border border-earth/15 sm:inset-6" />
          {project.image ? (
            // Project images are framed on the same sand colour as this panel: show the whole image,
            // centred at its own 16:10 shape inside the panel's inner border.
            <div className="relative flex h-full items-center p-6 sm:p-10">
              <Parallax distance={12} className="relative aspect-[16/10] w-full">
                <Image src={asset(project.image)} alt={project.imageAlt ?? `Screenshot of ${project.title}`} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-contain" />
              </Parallax>
            </div>
          ) : (
            <>
              <Parallax className="absolute inset-0">
                <ProjectArt visual={project.visual} className="h-full w-full p-10 sm:p-14" />
              </Parallax>
              <span className="label absolute bottom-6 left-6 sm:bottom-8 sm:left-8">Illustration</span>
            </>
          )}
        </div>

        <div className={`p-7 sm:p-11 ${flip ? "lg:border-r" : "lg:border-l"} border-line`}>
          <p className="label">{project.kind}</p>
          <h3 className="title-serif mt-3 text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.1] text-charcoal">{project.title}</h3>
          <p className="mt-4 leading-[1.75] text-earth">{project.summary}</p>

          <div className="mt-7 border-l-2 border-terra pl-5">
            <h4 className="label">The problem</h4>
            <p className="mt-2 text-[0.97rem] leading-[1.7] text-charcoal">{project.problem}</p>
          </div>

          <ul className="mt-6 space-y-2.5">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 text-[0.95rem] leading-relaxed text-charcoal">
                <span aria-hidden className="mt-[0.55rem] size-1.5 shrink-0 rotate-45 bg-terra" />
                {f}
              </li>
            ))}
          </ul>

          {research.length ? (
            <dl className="mt-6 space-y-3 border-t border-line pt-5">
              {research.map((r) => (
                <div key={r.label}>
                  <dt className="label">{r.label}</dt>
                  <dd className="mt-1 text-[0.95rem] text-earth">
                    <Editable value={r.value} />
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          {project.contribution && (isDev || !isPlaceholder(project.contribution)) ? (
            <p className="mt-6 text-[0.95rem] leading-relaxed text-earth">
              <span className="font-semibold text-charcoal">My contribution: </span>
              <Editable value={project.contribution} />
            </p>
          ) : null}

          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t}>
                <Tag tone="accent">{t}</Tag>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-line pt-6">
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </Spotlight>
  );
}
