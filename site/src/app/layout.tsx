import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap", style: ["normal", "italic"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400"] });

const title = `${site.name} | Software Developer & Aspiring Cybersecurity Professional`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: `${site.name} portfolio`,
  authors: [{ name: site.fullName, url: site.links.github }],
  creator: site.fullName,
  keywords: [
    "Kaveesha Gamage",
    "software developer",
    "React Native developer",
    "Spring Boot",
    "cybersecurity",
    "SDN security",
    "University of Jaffna",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: { card: "summary", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#eae5dc",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: "Software Developer",
  url: site.url,
  image: `${site.url}/kaveesha-gamage.webp`,
  sameAs: [site.links.github, site.links.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Jaffna" },
  knowsAbout: ["React Native", "Spring Boot", "REST APIs", "Application security", "Software-defined networking"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
