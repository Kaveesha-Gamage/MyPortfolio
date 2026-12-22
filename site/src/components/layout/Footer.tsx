import { site } from "@/config/site";
import { real } from "@/lib/placeholder";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/Icons";

export function Footer() {
  const email = real(site.email);
  return (
    <footer className="no-print bg-earth text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-sm text-paper/85">
          © {new Date().getFullYear()} {site.fullName}. Built with Next.js, TypeScript and Tailwind CSS.
        </p>
        <ul className="flex items-center gap-2" aria-label="Social links">
          <li>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="grid size-10 place-items-center rounded-full border border-paper/25 text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-earth">
              <GitHubIcon size={18} />
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="grid size-10 place-items-center rounded-full border border-paper/25 text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-earth">
              <LinkedInIcon size={18} />
            </a>
          </li>
          {email ? (
            <li>
              <a href={`mailto:${email}`} aria-label={`Email ${email}`} className="grid size-10 place-items-center rounded-full border border-paper/25 text-paper transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-earth">
                <MailIcon size={18} />
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </footer>
  );
}
