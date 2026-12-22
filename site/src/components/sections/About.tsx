import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { asset } from "@/lib/paths";

const focus = [
  {
    title: "Mobile apps that keep working",
    body: "React Native and Expo apps for field use, with local SQLite storage so work isn't lost when the connection drops.",
  },
  {
    title: "Backend APIs",
    body: "REST services in Spring Boot and Node.js that connect to existing organisational systems and identity providers.",
  },
  {
    title: "Security as part of the design",
    body: "Authentication, device binding and access control designed in from the start, and research into how networks are attacked.",
  },
];

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <Reveal className="max-w-[38rem] space-y-6 border-l-2 border-terra pl-6 text-[1.075rem] leading-[1.85] text-earth sm:pl-8">
          <p>
            <span className="title-serif text-[1.3em] leading-snug text-charcoal">I&apos;m a Computer Science graduate with a BSc (Hons) from the University of Jaffna.</span>{" "}
            I build mobile applications and the backend APIs behind them.
          </p>
          <p>
            During my internship at Electricity Distribution Lanka (EDL), an electricity distribution company, I built a billing app for heavy-supply
            customers that works offline first. I also built the Spring Boot authentication service that controls
            which users and devices can access it. That work taught me how much of an application&apos;s reliability
            depends on choices that users never see: how data is stored, how sessions are issued, and who is allowed to do what.
          </p>
          <p>
            Those choices drew me toward security. My final-year research looks at detecting flow table flooding
            attacks in software-defined networks. I&apos;m now building practical experience in application and network
            security, with the goal of working as a software engineer who understands how systems are attacked
            and how to defend them.
          </p>
        </Reveal>

        <div className="flex flex-col gap-14">
          <Reveal className="relative mx-auto w-full max-w-[22rem] pr-3 pb-3 sm:pr-5 sm:pb-5 lg:mx-0">
            {/* Offset terracotta outline, matching the frame around the hero visual. */}
            <div aria-hidden className="absolute top-3 right-0 bottom-0 left-3 border border-terra/55 sm:top-5 sm:left-5" />
            <div className="relative aspect-[4/5] overflow-hidden bg-sand">
              <Image
                src={asset("/kaveesha-gamage.webp")}
                alt="Kaveesha Gamage working on a laptop at an office desk."
                fill
                sizes="(min-width:1024px) 22rem, (min-width:640px) 22rem, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>

        <ul className="self-start divide-y divide-line border-y border-line-strong">
          {focus.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 0.06} className="group py-7">
              <h3 className="title-serif flex items-center gap-3 text-[1.4rem] text-charcoal">
                <span aria-hidden className="size-1.5 shrink-0 rotate-45 bg-terra transition-transform duration-500 group-hover:rotate-[225deg]" />
                {f.title}
              </h3>
              <p className="mt-2 pl-[1.125rem] leading-[1.75] text-earth">{f.body}</p>
            </Reveal>
          ))}
        </ul>
        </div>
      </div>
    </Section>
  );
}
