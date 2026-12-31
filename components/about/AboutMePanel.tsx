"use client";

import { Fragment, useRef, type ReactNode } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { useOnScreen } from "@/lib/animations/use-on-screen";
import { observeOnce } from "@/lib/animations/when-visible";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { BuildMark } from "@/components/about/BuildMark";
import { SelectionFrame } from "@/components/about/SelectionFrame";
import {
  aboutMe,
  companyById,
  type AboutRun,
  type Company,
} from "@/lib/about/content";

function Em({ children }: { children: ReactNode }) {
  return <em className="animate-stream font-serif leading-none italic text-stream">{children}</em>;
}

function CompanyMention({ company }: { company: Company }) {
  const logo = (
    <Image
      src={company.logo}
      alt=""
      width={50}
      height={50}
      data-about-logo
      className={cn(
        "mr-[0.3em] ml-[0.1em] inline-block size-[1.25em] align-[-0.3em]",
        company.contain ? "object-contain" : "object-cover",
      )}
    />
  );

  const label = (
    <span className="relative inline-block font-medium">
      {company.name}
      <span
        aria-hidden
        data-about-underline
        className="absolute inset-x-0 bottom-[0.02em] h-[0.06em] origin-left bg-ink"
      />
    </span>
  );

  const className =
    "group inline-block whitespace-nowrap transition-opacity hover:opacity-60 active:scale-[0.98]";

  if (company.href) {
    return (
      <a href={company.href} target="_blank" rel="noopener noreferrer" className={className}>
        {logo}
        {label}
        <ArrowUpRight
          aria-hidden
          strokeWidth={2.5}
          className="ml-[0.08em] inline-block size-[0.7em] -translate-y-[0.3em] transition-transform duration-200 ease-out group-hover:translate-x-[0.08em] group-hover:-translate-y-[0.38em] motion-reduce:transition-none"
        />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <span className={className}>
      {logo}
      {label}
    </span>
  );
}

function Runs({ runs }: { runs: AboutRun[] }) {
  return runs.map((run, index) => {
    switch (run.kind) {
      case "text":
        return <Fragment key={index}>{run.text}</Fragment>;
      case "em": {
        const em = (
          <Em key={index}>
            {run.text}
          </Em>
        );
        return run.frame ? <SelectionFrame key={index}>{em}</SelectionFrame> : em;
      }
      case "build":
        return <BuildMark key={index} />;
      case "company":
        return <CompanyMention key={run.id} company={companyById(run.id)} />;
      default: {
        const exhaustive: never = run;
        return exhaustive;
      }
    }
  });
}

export function AboutMePanel() {
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(ref);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const lines = el.querySelectorAll("[data-about-line]");
      const logos = el.querySelectorAll("[data-about-logo]");
      const underlines = el.querySelectorAll("[data-about-underline]");

      if (prefersReducedMotion()) {
        gsap.set(lines, { opacity: 1, y: 0 });
        gsap.set(logos, { opacity: 1, scale: 1, rotation: 0 });
        gsap.set(underlines, { scaleX: 1 });
        return;
      }

      gsap.set(lines, { opacity: 0, y: 16 });
      gsap.set(logos, { opacity: 0, scale: 0.6, rotation: -12 });
      gsap.set(underlines, { scaleX: 0 });

      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      tl.to(lines, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 })
        .to(
          logos,
          { opacity: 1, scale: 1, rotation: 0, duration: 0.6, ease: "back.out(1.7)", stagger: 0.12 },
          0.45,
        )
        .to(underlines, { scaleX: 1, duration: 0.5, ease: "power2.inOut", stagger: 0.12 }, 0.6);

      return observeOnce(el, () => tl.play());
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-seen={onScreen} className="ambient relative top-(--prose-shift) flex flex-col gap-(--prose-line) text-prose text-ink">
      {aboutMe.map((runs, index) => (
        <p
          key={index}
          data-about-line
          className="text-pretty has-data-selection-frame:relative has-data-selection-frame:z-10"
        >
          <Runs runs={runs} />
        </p>
      ))}
    </div>
  );
}
