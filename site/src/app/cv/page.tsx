import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/config/site";
import { featuredProjects, otherProjects } from "@/data/projects";
import { skillGroups, securitySkills } from "@/data/skills";
import { education, experience } from "@/data/career";
import { Editable } from "@/components/ui/Editable";
import { real, shouldRender } from "@/lib/placeholder";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = {
  title: "CV",
  description: `CV of ${site.fullName}: software developer and Computer Science graduate.`,
  alternates: { canonical: "/cv" },
};

/** Print-ready CV generated from the same data as the portfolio. */
export default function CvPage() {
  const email = real(site.email);
  const location = real(site.location);
  const projects = [...featuredProjects, ...otherProjects.slice(0, 2)];

  return (
    <div className="min-h-svh bg-sand py-10 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-6 flex max-w-[52rem] items-center justify-between px-5">
        <Link href="/" className="text-sm text-muted underline decoration-line-strong underline-offset-4 hover:text-charcoal">
          Back to portfolio
        </Link>
        <PrintButton />
      </div>

      <main className="mx-auto max-w-[52rem] rounded-[2px] bg-paper px-8 py-10 text-charcoal shadow-2xl sm:px-12 print:max-w-none print:rounded-none print:p-0 print:shadow-none">
        <header className="border-b border-line-strong pb-5">
          <h1 className="text-4xl text-charcoal">{site.fullName}</h1>
          <p className="mt-1 text-earth">{site.headline.join(", ")}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-earth">
            {email ? <li>{email}</li> : <li><Editable value={site.email} /></li>}
            {location ? <li>{location}</li> : <li><Editable value={site.location} /></li>}
            <li>{site.links.github.replace("https://", "")}</li>
            <li>{site.links.linkedin.replace("https://www.", "")}</li>
          </ul>
        </header>

        <section className="mt-6">
          <h2 className="label text-earth">Profile</h2>
          <p className="mt-2 text-[0.95rem] leading-relaxed">{site.intro}</p>
        </section>

        <section className="mt-6">
          <h2 className="label text-earth">Experience</h2>
          {experience.map((job) => (
            <div key={job.role} className="mt-2 break-inside-avoid">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold">
                  {job.role}, <Editable value={job.organization} /> {real(job.organization) ? null : <span className="font-normal">{job.context}</span>}
                </h3>
                <p className="text-sm text-earth">
                  <Editable value={job.start} /> to <Editable value={job.end} />
                </p>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[0.95rem]">
                {job.points.filter(shouldRender).map((p) => (
                  <li key={p.text}><Editable value={p.text} /></li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <h2 className="label text-earth">Projects</h2>
          <div className="mt-2 space-y-3">
            {projects.map((p) => (
              <div key={p.slug} className="break-inside-avoid">
                <h3 className="font-semibold">
                  {p.title} <span className="font-normal text-earth">({p.tech.slice(0, 5).join(", ")})</span>
                </h3>
                <p className="text-[0.95rem] leading-relaxed">{p.summary}</p>
                {p.github ? <p className="text-sm text-earth">{p.github.replace("https://", "")}</p> : null}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 break-inside-avoid">
          <h2 className="label text-earth">Education</h2>
          {education.map((e) => (
            <div key={e.degree} className="mt-2">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-semibold">{e.degree}, {e.institution}</h3>
                <p className="text-sm text-earth"><Editable value={e.graduation} /></p>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[0.95rem]">
                {e.details.filter(shouldRender).map((d) => (
                  <li key={d.text}><Editable value={d.text} /></li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-6 break-inside-avoid">
          <h2 className="label text-earth">Skills</h2>
          <dl className="mt-2 space-y-1 text-[0.95rem]">
            {skillGroups.map((g) => (
              <div key={g.title} className="flex gap-2">
                <dt className="w-40 shrink-0 font-medium">{g.title}</dt>
                <dd>{g.skills.join(", ")}</dd>
              </div>
            ))}
            <div className="flex gap-2">
              <dt className="w-40 shrink-0 font-medium">Security (applied)</dt>
              <dd>{securitySkills.applied.skills.join(", ")}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="w-40 shrink-0 font-medium">Security (learning)</dt>
              <dd>{securitySkills.learning.skills.join(", ")}</dd>
            </div>
          </dl>
        </section>
      </main>
    </div>
  );
}
