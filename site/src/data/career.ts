/**
 * Experience, education, security journey and certifications.
 * Anything in [brackets] or marked `placeholder: true` is shown only in dev, never in production.
 * Only add achievements that can be verified.
 */

export type Experience = {
  role: string;
  organization: string;
  context: string;
  start: string;
  end: string;
  points: { text: string; placeholder?: boolean }[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer Intern",
    organization: "Electricity Distribution Lanka (EDL) Private Limited",
    context: "Electricity distribution organization",
    start: "June 2026",
    end: "December 2026",
    points: [
      { text: "Developed the Heavy Supply Billing mobile app in React Native and Expo, with offline-first SQLite storage and pending meter-reading management." },
      { text: "Built a Spring Boot authentication API using JWT, external authentication integration, and device registration and validation." },
      { text: "Built an administration portal for the billing app, with user management, device-binding controls, audit logs and role-based access checks." },
      { text: "[Add a measurable achievement only if you can verify it]", placeholder: true },
    ],
    tech: ["React Native", "Expo", "SQLite", "Java", "Spring Boot", "JWT", "REST APIs", "Node.js", "Express", "MongoDB", "Python", "FastAPI"],
  },
];

export type Education = {
  degree: string;
  institution: string;
  department?: string;
  graduation: string;
  details: { text: string; placeholder?: boolean }[];
};

export const education: Education[] = [
  {
    degree: "BSc (Hons) in Computer Science",
    institution: "University of Jaffna",
    department: "Department of Computer Science",
    graduation: "2022 – 2026",
    details: [
      { text: "Final-year research: detecting SDN flow table flooding using traffic pattern analysis." },
      { text: "Current GPA: 3.68 (final results pending)." },
      { text: "Student Representative, Computer Society, Department of Computer Science (2024–2025)." },
      { text: "Organising Committee Member, UOJ Coders v3.0 inter-university coding competition." },
      { text: "[Relevant modules, e.g. Computer Networks, Information Security, Software Engineering]", placeholder: true },
      { text: "[Academic awards or Dean's List, only if verified]", placeholder: true },
    ],
  },
  {
    degree: "GCE Advanced Level",
    institution: "Newstead Girls' College, Negombo",
    graduation: "2020",
    details: [
      { text: "Combined Mathematics (B), ICT (B), Physics (C); Z-score 1.188." },
      { text: "General English: A." },
      { text: "GCE Ordinary Level (2017): Mathematics A, Science B, English A, ICT A, Tamil as a second language B." },
    ],
  },
];

export type Milestone = {
  title: string;
  period?: string;
  description: string;
  tags?: string[];
  link?: { label: string; href: string };
  placeholder?: boolean;
};

/** Security journey, oldest first. Real entries show in production; placeholders only in dev. */
export const securityJourney: Milestone[] = [
  {
    title: "Security in production code",
    period: "Internship at EDL, 2026",
    description:
      "Built authentication into real systems: JWT sessions, device registration and binding, and function-level role-based access control.",
    tags: ["JWT", "Device binding", "RBAC"],
  },
  {
    title: "Final-year research in network security",
    period: "BSc (Hons) Computer Science",
    description:
      "Researching how to detect flow table flooding attacks in software-defined networks from traffic patterns, using an emulated SDN.",
    tags: ["SDN", "OpenFlow", "Mininet", "Ryu"],
  },
  {
    title: "[Completed lab or platform path, e.g. a TryHackMe or Hack The Box path]",
    period: "[Month, year]",
    description: "[What you practised and what you learned. Add a public profile link if available.]",
    placeholder: true,
  },
  {
    title: "[Next milestone, e.g. a certification you are preparing for]",
    period: "[Target date]",
    description: "[Only add once it is in progress and you can state it accurately.]",
    placeholder: true,
  },
];

export type Certification = {
  title: string;
  issuer: string;
  /** Leave out when the date isn't known; it is then not shown. */
  date?: string;
  credentialId?: string;
  verifyUrl?: string;
  /** Path under /public, e.g. "/certificates/cert-name.png" */
  image?: string;
  placeholder?: boolean;
};

/** From Kaveesha's CV. Add `verifyUrl` and `image` when certificates are available. */
export const certifications: Certification[] = [
  { title: "Top 5 finalist, Fuel Asia 2023", issuer: "Futurize: APAC university innovation programme", date: "2023" },
  { title: "Top 10 finalist, Hackatholics 2024", issuer: "University of Colombo School of Computing", date: "2024" },
  { title: "Student Ambassador, Fuel Asia 2024", issuer: "Futurize", date: "2024" },
  { title: "Python for Beginners", issuer: "CODL, University of Moratuwa" },
  { title: "Web Design for Beginners", issuer: "CODL, University of Moratuwa" },
  { title: "Front-End Web Development", issuer: "CODL, University of Moratuwa" },
  { title: "Foundations of Project Management", issuer: "CODL, University of Moratuwa" },
  { title: "Project Scope and Schedule Management", issuer: "CODL, University of Moratuwa" },
  { title: "Introduction to Software Quality Assurance", issuer: "CODL, University of Moratuwa" },
];
