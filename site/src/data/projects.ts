/**
 * Projects
 * - Flagship projects marked `source: "private"` were described by Kaveesha; their code is not public.
 * - Projects with `source: "github"` were verified against her public repositories
 *   (README, source code and commit history). Contribution notes only state what the history shows.
 * - Do not add live-demo links unless a real deployment exists.
 */
export type ProjectVisual = "mobile" | "api" | "platform" | "research" | "pos" | "board" | "workflow" | "tasks";

export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  problem: string;
  features: string[];
  tech: string[];
  contribution?: string;
  source: "github" | "private" | "research";
  sourceNote?: string;
  github?: string;
  demo?: string;
  /** Path under /public, e.g. "/projects/posmini.webp". Without it, a drawn illustration is shown. */
  image?: string;
  /** Describes what the image shows, for screen readers. */
  imageAlt?: string;
  /** "screenshot": captured from the running app. "recreation": rebuilt from the app's source because it could not be run. */
  imageKind?: "screenshot" | "recreation";
  visual: ProjectVisual;
  /** Extra research-only fields; values in [brackets] stay hidden in production. */
  research?: { label: string; value: string }[];
};

export const featuredProjects: Project[] = [
  {
    slug: "heavy-supply-billing",
    title: "CEB Heavy Supply Billing App",
    kind: "Mobile app built during my internship",
    summary:
      "A React Native mobile app for recording meter readings and billing heavy-supply electricity customers, built to keep working without a network connection.",
    problem:
      "Field billing can't depend on a stable connection. Readings are captured and stored on the device first, then sent to the organisation's systems through its APIs.",
    features: [
      "Offline-first architecture with SQLite local storage",
      "REST API integration with backend services",
      "User authentication with device binding",
      "Management of pending meter readings",
    ],
    tech: ["React Native", "Expo", "SQLite", "REST APIs"],
    contribution:
      "Designed the SQLite schema, migrations and sync with the central billing system; built secure sign-in with single-device binding and automatic logout; and built multi-sequence meter reading, drafts, three-month average validation and bill-cycle management.",
    source: "private",
    sourceNote: "Source code belongs to the organisation and is not public.",
    visual: "mobile",
  },
  {
    slug: "auth-api",
    title: "Backend Authentication API",
    kind: "Backend service built during my internship",
    summary:
      "A Spring Boot REST API that authenticates users through an external identity service and controls which devices can access the system.",
    problem:
      "Mobile clients need to prove both who the user is and that the request comes from a registered device before they can reach business data.",
    features: [
      "JWT-based authentication for stateless sessions",
      "Integration with an external authentication provider",
      "Device registration and validation",
      "REST endpoints designed for mobile clients",
    ],
    tech: ["Java", "Spring Boot", "JWT", "REST APIs"],
    contribution: "[Describe your specific role, e.g. which endpoints or security filters you implemented]",
    source: "private",
    sourceNote: "Source code belongs to the organisation and is not public.",
    visual: "api",
  },
  {
    slug: "sdn-research",
    title: "Detecting SDN Flow Table Flooding",
    kind: "Final-year research project",
    summary:
      "Research into detecting flow table flooding attacks in software-defined networks in real time, by analysing traffic patterns.",
    problem:
      "In an SDN, a flood of crafted flows can fill a switch's flow table and overload the controller. Spotting the pattern early limits the damage.",
    features: [
      "Real-time detection of flow table flooding attacks",
      "Traffic pattern analysis on an emulated SDN",
      "Aims for better detection accuracy with less controller overhead",
    ],
    tech: ["Mininet", "Ryu", "OpenFlow", "Python", "Scapy", "Wireshark", "Linux"],
    source: "research",
    research: [
      {
        label: "Research objectives",
        value:
          "Design and implement a real-time mechanism for detecting flow table flooding, and develop a detection model with improved accuracy and lower controller overhead.",
      },
      {
        label: "Methodology",
        value:
          "An SDN testbed built with Mininet and a Ryu controller (Python) over OpenFlow, using Scapy and Wireshark for traffic, basic statistical analysis of traffic patterns, and evaluation in the simulated network.",
      },
      { label: "Results", value: "In progress. Results will be added once the evaluation is complete." },
    ],
    visual: "research",
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio Website",
    kind: "Personal website (this site)",
    summary:
      "The site you're on: a responsive portfolio that presents my projects, experience and security work in a Stone + Terracotta editorial design.",
    problem:
      "Recruiters need a quick, trustworthy view of my work. Every project, skill and achievement here is checked against my repositories or CV, and unconfirmed details are never published.",
    features: [
      "Responsive layout from phones to large screens, with a keyboard-accessible mobile menu",
      "Animated SDN network illustration that stays still when reduced motion is on",
      "Contact form validated in the browser and on the server, with spam protection and rate limiting",
      "SEO metadata, structured data, a sitemap and a print-ready CV page",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Motion"],
    source: "github",
    github: "https://github.com/Kaveesha-Gamage/MyPortfolio",
    image: "/projects/portfolio.webp",
    imageAlt: "Home page of the portfolio: Kaveesha Gamage's name, roles and buttons beside an illustrated software-defined network.",
    imageKind: "screenshot",
    visual: "platform",
  },
];

export const otherProjects: Project[] = [
  {
    slug: "posmini",
    title: "POSMini",
    kind: "Offline point-of-sale web app",
    summary:
      "A browser-based point-of-sale system for a clothing business that sells both wholesale and retail. It runs entirely on the device, with no server.",
    problem: "Small shops need billing and stock control without servers, subscriptions or a reliable connection.",
    features: [
      "Switch between wholesale and retail pricing",
      "Flat or percentage discounts and thermal-printer receipts",
      "In-house and vendor stock tracking with low-stock alerts",
      "Seven-day sales chart and daily profit estimate",
    ],
    tech: ["JavaScript", "Tailwind CSS", "Dexie.js (IndexedDB)", "Chart.js"],
    source: "github",
    github: "https://github.com/Kaveesha-Gamage/POSMini",
    image: "/projects/posmini.webp",
    imageAlt: "POSMini billing screen in wholesale mode, with two items in the cart, a 10% discount and the order total.",
    imageKind: "screenshot",
    visual: "pos",
  },
  {
    slug: "service-board",
    title: "Service Request Board",
    kind: "Full-stack web app",
    summary:
      "Homeowners post service requests, and tradespeople browse, filter and update them.",
    problem: "Matching household jobs with tradespeople needs a simple shared board with clear job status.",
    features: [
      "Filter jobs by category and status",
      "REST API for creating, updating and deleting jobs, with validation",
      "Centralised error handling middleware",
    ],
    tech: ["Next.js", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    source: "github",
    github: "https://github.com/Kaveesha-Gamage/service-board",
    image: "/projects/service-board.webp",
    imageAlt: "Service Request Board listing sample jobs with category filters and Open, In Progress and Closed status badges.",
    imageKind: "screenshot",
    visual: "board",
  },
  {
    slug: "leave-application",
    title: "Online Leave Application",
    kind: "Team web app, 3 contributors",
    summary:
      "A leave management system: employees apply for leave and name an acting replacement, and admins approve or reject requests, with email notifications.",
    problem: "Paper leave forms are slow to approve and hard to track.",
    features: [
      "Leave applications with acting-arrangement details",
      "Admin approval and rejection with email notifications",
      "Password reset by email",
      "Leave history and employee management",
    ],
    tech: ["PHP", "MySQL", "PHPMailer", "JavaScript"],
    contribution: "Top committer on the team, with 34 of 70 commits.",
    source: "github",
    github: "https://github.com/Kaveesha-Gamage/Online-Leave-Application-Team-05-",
    image: "/projects/leave-application.webp",
    imageAlt: "Online Leave Application admin panel listing pending leave requests with Accept and Reject buttons.",
    imageKind: "screenshot",
    visual: "workflow",
  },
  {
    slug: "todo-app",
    title: "To-Do Mobile App",
    kind: "Mobile app",
    summary:
      "A React Native task manager with due dates, priorities and reminders.",
    problem: "Personal task tracking with reminders, available on both mobile and web.",
    features: [
      "Due date, time and priority for each task",
      "Scheduled local notifications",
      "Starred tasks, with sorting by date or priority",
      "Light and dark themes; tasks saved on the device",
    ],
    tech: ["React Native", "Expo", "AsyncStorage", "Expo Notifications"],
    source: "github",
    github: "https://github.com/Kaveesha-Gamage/Assignment_ToDoApp_Team02",
    image: "/projects/todo-app.webp",
    imageAlt: "To-Do app home screen with a starred task, subtasks, due date and priority, and sort buttons.",
    imageKind: "recreation",
    visual: "tasks",
  },
];
