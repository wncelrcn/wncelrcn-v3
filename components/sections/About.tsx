"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Section } from "@/components/layout/Section";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useOnScreen } from "@/lib/animations/use-on-screen";
import { cn } from "@/lib/utils";
import { Typewriter } from "@/components/animations/Typewriter";
import { typewriterRoles } from "@/lib/about/content";
import { EducationPanel, WorkExperiencePanel } from "@/components/about/groups";
import { AboutMePanel } from "@/components/about/AboutMePanel";

const roles = new Intl.ListFormat("en").format(typewriterRoles);

type Tab = "about" | "work" | "education";

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 items-center whitespace-nowrap transition-[color,scale] active:scale-[0.96]",
        !active && "text-faint-ink hover:text-muted-ink",
      )}
    >
      {children}
    </button>
  );
}

function Portrait() {
  return (
    <div className="plate relative mx-auto mb-cell size-[calc(var(--cell)*4)] overflow-hidden min-[480px]:size-[calc(var(--cell)*5)] md:hidden">
      <Image
        src="/wince-larcen.jpg"
        alt="Wince Larcen M. Rivano in a graduation gown"
        fill
        sizes="(min-width: 480px) 360px, 240px"
        className="origin-[52%_31%] scale-150 object-cover"
      />
    </div>
  );
}

function Greeting() {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref);

  return (
    <div ref={ref} data-seen={onScreen} className="ambient max-md:text-center max-md:text-balance">
      <h2 className="text-title font-medium">
        Hi, I&rsquo;m Wince Larcen M. Rivano!{" "}
        <span
          role="img"
          aria-label="waving hand"
          className="animate-wave inline-block origin-[70%_80%] motion-reduce:animate-none"
        >
          👋
        </span>
      </h2>
      <p
        className="font-serif text-subtitle italic"
        aria-label={`I'm ${roles}`}
      >
        <span aria-hidden="true">
          I&rsquo;m <Typewriter words={typewriterRoles} playing={onScreen} />
        </span>
      </p>
    </div>
  );
}

export function About() {
  const [tab, setTab] = useState<Tab>("about");

  return (
    <Section id="about">
      <ScrollReveal className="md:ml-[calc(var(--cell)*2)] md:min-h-[calc(var(--cell)*2)]" y={20}>
        <Portrait />
        <Greeting />
      </ScrollReveal>

      <ScrollReveal className="mt-cell md:mx-[calc(var(--cell)*2)]" delay={0.2} y={20}>
        <div
          role="group"
          aria-label="About"
          className="flex h-[round(up,40px,var(--cell))] items-center justify-between text-tab font-medium sm:justify-center sm:gap-x-cell"
        >
          <TabButton active={tab === "about"} onClick={() => setTab("about")}>
            About Me
          </TabButton>
          <TabButton active={tab === "work"} onClick={() => setTab("work")}>
            Work Experience
          </TabButton>
          <TabButton active={tab === "education"} onClick={() => setTab("education")}>
            Education
          </TabButton>
        </div>
      </ScrollReveal>

      <div className={cn("mt-cell", tab === "about" && "md:mx-[calc(var(--cell)*2)]")}>
        {tab === "about" && <AboutMePanel />}
        {tab === "work" && <WorkExperiencePanel />}
        {tab === "education" && <EducationPanel />}
      </div>
    </Section>
  );
}
