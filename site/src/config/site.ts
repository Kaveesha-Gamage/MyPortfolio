/**
 * Personal details and links. Edit this file first.
 * Values in [square brackets] are placeholders: they are highlighted in dev and hidden in production.
 */
export const site = {
  name: "Kaveesha Gamage",
  fullName: "Kaveesha Vihangi Gamage",
  initials: "KG",
  headline: [
    "Software Developer",
    "Computer Science Graduate",
    "Aspiring Cybersecurity Professional",
  ],
  intro:
    "I build mobile apps and backend APIs for real operational work: apps that keep running offline, " +
    "authenticate users and devices, and protect the data they handle. I'm now taking that work " +
    "further into application and network security.",
  availability: {
    open: true,
    label: "Open to software engineering and security roles",
  },
  /** Professional email, shown in Contact, the footer and /cv, and used by the contact form fallback. */
  email: "gamagekaveesha.v@gmail.com",
  location: "Gampaha, Sri Lanka",
  links: {
    github: "https://github.com/Kaveesha-Gamage",
    linkedin: "https://www.linkedin.com/in/kaveesha-gamage-046a4b2a3",
  },
  /**
   * CV download. By default the button opens /cv, a print-ready CV generated from this site's data
   * (visitors can save it as PDF). To serve your own PDF instead, put it in /public/files/ and set the path,
   * e.g. "/files/Kaveesha-Gamage-CV.pdf".
   */
  cvFile: "/files/KVGamage-CV.pdf" as string | null,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Portfolio of Kaveesha Gamage, a software developer and Computer Science graduate building mobile apps " +
    "and backend APIs, with a growing focus on application and network security.",
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "security", label: "Security" },
  { id: "contact", label: "Contact" },
] as const;
