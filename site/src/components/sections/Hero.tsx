"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { DownloadIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { NetworkVisual } from "@/components/hero/NetworkVisual";
import { asset } from "@/lib/paths";

export function Hero() {
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const item = (i: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.2 : 0.8, delay: reduce ? 0 : 0.1 + i * 0.09, ease },
  });
  const cvHref = site.cvFile ? asset(site.cvFile) : "/cv";
  const [firstName, ...rest] = site.name.split(" ");
  const lastName = rest.join(" ");

  // Gentle parallax on the illustration frame as the hero scrolls away.
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const frameY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);

  const word = (i: number) => ({
    initial: reduce ? { opacity: 0 } : { y: "105%" },
    animate: reduce ? { opacity: 1 } : { y: "0%" },
    transition: { duration: reduce ? 0.2 : 1.05, delay: reduce ? 0 : 0.18 + i * 0.12, ease },
  });

  return (
    <section ref={sectionRef} id="top" tabIndex={-1} aria-label="Introduction" className="relative flex min-h-[100svh] items-center pt-32 pb-20 outline-none sm:pt-36">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          {site.availability.open ? (
            <motion.p {...item(0)} className="label mb-10 inline-flex items-center gap-3">
              <span className="relative flex size-2.5" aria-hidden>
                <span className="absolute inset-0 rounded-full bg-terra" style={{ animation: reduce ? undefined : "pulse-ring 2s cubic-bezier(0,0,.2,1) infinite" }} />
                <span className="relative size-2.5 rounded-full bg-terra" />
              </span>
              {site.availability.label}
            </motion.p>
          ) : null}

          <h1 className="text-[clamp(3.4rem,9.6vw,7.5rem)] leading-[0.95] font-medium tracking-[-0.03em]">
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span {...word(0)} className="text-signal block">
                {firstName}
              </motion.span>
            </span>{" "}
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span {...word(1)} className="block pl-[0.6em] italic text-terra">
                {lastName}
              </motion.span>
            </span>
          </h1>

          <motion.ul {...item(2)} className="mt-8 flex flex-wrap gap-x-7 gap-y-2.5 text-[1.02rem] font-medium text-charcoal sm:text-[1.08rem]" aria-label="Roles">
            {site.headline.map((h) => (
              <li key={h} className="flex items-center gap-2.5">
                <span aria-hidden className="size-1.5 rotate-45 bg-terra" />
                {h}
              </li>
            ))}
          </motion.ul>

          <motion.p {...item(3)} className="mt-7 max-w-[34rem] text-[1.075rem] leading-[1.8] text-earth">
            {site.intro}
          </motion.p>

          <motion.div {...item(4)} className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects">View projects</ButtonLink>
            <ButtonLink href={cvHref} variant="secondary" download={Boolean(site.cvFile)}>
              <DownloadIcon size={18} /> Download CV
            </ButtonLink>
            <span className="mx-2 hidden h-6 w-px bg-line-strong sm:block" aria-hidden />
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="grid size-11 place-items-center rounded-full border border-charcoal/25 text-earth transition-colors duration-300 hover:border-terra hover:bg-terra hover:text-paper">
              <GitHubIcon size={19} />
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" className="grid size-11 place-items-center rounded-full border border-charcoal/25 text-earth transition-colors duration-300 hover:border-terra hover:bg-terra hover:text-paper">
              <LinkedInIcon size={18} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.2 : 1.3, delay: reduce ? 0 : 0.5, ease }}
          style={{ y: frameY }}
          className="relative pb-6"
        >
          {/* Architectural frame: offset terracotta outline behind a sand panel. */}
          <div aria-hidden className="absolute top-5 -right-3 bottom-1 left-5 border border-terra/55 sm:-right-5 sm:left-8" />
          <div className="relative bg-sand/70 px-4 pt-8 pb-5 sm:px-7 sm:pt-10">
            <NetworkVisual />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
