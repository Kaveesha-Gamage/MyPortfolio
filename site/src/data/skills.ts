/**
 * Skills come from two sources only:
 *  - technologies Kaveesha listed herself, and
 *  - technologies used in code she committed to public GitHub repositories.
 * Nothing is listed just because it appears in a README or a dependency file.
 */
export type SkillGroup = {
  title: string;
  summary: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend & mobile",
    summary: "Cross-platform mobile apps and web interfaces.",
    skills: ["React Native", "Expo", "Expo Router", "React", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    summary: "APIs, authentication and service integration.",
    skills: ["Java", "Spring Boot", "REST APIs", "Node.js", "Express", "Python", "FastAPI", "PHP", "Laravel"],
  },
  {
    title: "Data",
    summary: "Relational, embedded and document stores.",
    skills: ["SQL", "SQLite", "Informix", "MySQL", "MongoDB", "Firebase", "IndexedDB"],
  },
  {
    title: "Tools",
    summary: "Day-to-day development workflow.",
    skills: ["Git", "GitHub", "Postman", "Android Studio", "VS Code", "Figma"],
  },
  {
    title: "Foundations",
    summary: "Languages and computer science groundwork.",
    skills: ["C", "C++", "Data structures & algorithms", "Object-oriented programming", "Computer networking", "Machine learning"],
  },
];

/** Security is shown separately and split honestly by depth of experience. */
export const securitySkills = {
  applied: {
    title: "Applied in my projects",
    summary: "Security work I have built into real applications.",
    skills: [
      "Token-based authentication (JWT)",
      "Role-based access control",
      "Device registration & binding",
      "Server-side input validation",
    ],
  },
  learning: {
    title: "Learning through research",
    summary: "Areas I'm studying in my final-year research. I'm building practical experience here, not claiming expertise.",
    skills: ["Cybersecurity fundamentals", "Software-defined networking (SDN)", "OpenFlow", "Traffic pattern analysis", "Mininet", "Ryu controller", "Scapy", "Wireshark", "Linux"],
  },
};
