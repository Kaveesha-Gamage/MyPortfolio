"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useId, useState } from "react";
import type { Project } from "@/data/projects";
import { Tag } from "@/components/ui/Button";
import { ProjectArt } from "./ProjectArt";
import { ProjectLinks } from "./FeaturedProject";
import { asset } from "@/lib/paths";

/** Compact, expandable row for secondary projects. */
export function ProjectRow({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const panelId = useId();

  return (
    <article className="group border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          className="grid w-full grid-cols-[3.5rem_1fr_auto] items-center gap-4 py-7 text-left transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:grid-cols-[4.5rem_1fr_auto] sm:gap-7 sm:hover:pl-2"
        >
          <span className="relative aspect-square overflow-hidden rounded-[2px] border border-line bg-sand transition-colors duration-300 group-hover:border-terra/60">
            {project.image ? (
              <Image src={asset(project.image)} alt="" fill sizes="72px" className="object-cover" />
            ) : (
              <ProjectArt visual={project.visual} className="absolute inset-0 h-full w-full" />
            )}
          </span>
          <span>
            <span className="title-serif block text-[1.5rem] leading-tight text-charcoal transition-colors duration-300 group-hover:text-terra">
              {project.title}
            </span>
            <span className="label mt-1.5 block">{project.kind}</span>
          </span>
          <span
            aria-hidden
            className={`grid size-10 place-items-center rounded-full border transition-[transform,background-color,color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "rotate-45 border-terra bg-terra text-paper" : "border-charcoal/25 text-earth group-hover:border-terra group-hover:text-terra"}`}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M7 1v12M1 7h12" />
            </svg>
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={panelId}
            key="panel"
            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 pb-8 sm:pl-[6rem] md:grid-cols-[1.2fr_1fr]">
              {project.image ? (
                <figure className="md:col-span-2">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] border border-line bg-sand">
                    <Image
                      src={asset(project.image)}
                      alt={project.imageAlt ?? `Screenshot of ${project.title}`}
                      fill
                      sizes="(min-width:1280px) 60rem, (min-width:640px) 80vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="label mt-3">
                    {project.imageKind === "recreation"
                      ? "Screen recreated from the app's source code"
                      : "Screenshot of the running app with sample data"}
                  </figcaption>
                </figure>
              ) : null}
              <div>
                <p className="leading-[1.75] text-earth">{project.summary}</p>
                <ul className="mt-4 space-y-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[0.95rem] text-charcoal">
                      <span aria-hidden className="mt-[0.5rem] size-1.5 shrink-0 rotate-45 bg-terra" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-5">
                {project.contribution ? (
                  <p className="text-[0.95rem] text-earth">
                    <span className="font-semibold text-charcoal">My contribution: </span>
                    {project.contribution}
                  </p>
                ) : null}
                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {project.tech.map((t) => (
                    <li key={t}>
                      <Tag tone="accent">{t}</Tag>
                    </li>
                  ))}
                </ul>
                <ProjectLinks project={project} />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}
