"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Container } from "@/components/layout/Container";
import { handles } from "@/components/about/SelectionFrame";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { observeOnce } from "@/lib/animations/when-visible";
import { prefersReducedMotion } from "@/lib/animations/prefers-reduced-motion";
import { cn } from "@/lib/utils";

const CAP_HEIGHT = 200;
const FONT_SIZE = 277.8;
const OUTLINE = 1400;

const guides = [
  "top-0",
  "top-[calc(var(--cell)*0.583)] hidden border-dashed md:block",
  "top-[calc(var(--cell)*2)]",
  "top-[calc(var(--cell)*3)] md:hidden",
  "top-[calc(var(--cell)*5)] md:hidden",
];

interface Selection {
  x: number;
  y: number;
  width: number;
  height: number;
}

function Word({
  children,
  baseline,
  fit,
  onSelect,
}: {
  children: string;
  baseline: number;
  fit?: number;
  onSelect: (selection: Selection) => void;
}) {
  function select(event: PointerEvent<SVGTSpanElement>, index: number) {
    if (event.pointerType === "touch") return;
    const text = event.currentTarget.parentElement;
    if (!(text instanceof SVGTextElement)) return;
    const scale = text.getScreenCTM()?.a ?? 1;
    const letter = text.getExtentOfChar(index);
    onSelect({
      x: letter.x * scale,
      y: (baseline - CAP_HEIGHT) * scale,
      width: letter.width * scale,
      height: CAP_HEIGHT * scale,
    });
  }

  return (
    <text
      data-signature
      y={baseline}
      textLength={fit}
      lengthAdjust={fit ? "spacing" : undefined}
      fontSize={FONT_SIZE}
      strokeLinejoin="round"
      className="fill-accent-surface stroke-ink stroke-6 font-sans font-semibold [paint-order:stroke] md:stroke-4"
    >
      {[...children].map((letter, index) => (
        <tspan
          key={index}
          onPointerEnter={letter === " " ? undefined : (event) => select(event, index)}
          className="transition-[fill] duration-300 hover:fill-ink dark:hover:fill-spark hover:duration-75"
        >
          {letter}
        </tspan>
      ))}
    </text>
  );
}

export function Signature() {
  const ref = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState<Selection | null>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      const words = el.querySelectorAll("[data-signature]");
      gsap.set(words, { strokeDasharray: OUTLINE, strokeDashoffset: OUTLINE });

      return observeOnce(el, () => {
        gsap.to(words, {
          strokeDashoffset: 0,
          duration: 2.4,
          ease: "power2.inOut",
          clearProps: "strokeDasharray,strokeDashoffset",
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} aria-hidden="true" className="relative select-none">
      {guides.map((position) => (
        <span
          key={position}
          className={cn("pointer-events-none absolute inset-x-0 border-t border-(--guide)", position)}
        />
      ))}
      <Container>
        <div className="relative" onPointerLeave={() => setSelection(null)}>
          <svg viewBox="0 0 1000 500" className="block w-full overflow-visible [clip-path:inset(-4px)] md:hidden">
            <Word baseline={200} onSelect={setSelection}>
              Wince
            </Word>
            <Word baseline={500} onSelect={setSelection}>
              Larcen
            </Word>
          </svg>
          <svg viewBox="0 0 1700 200" className="hidden w-full overflow-visible [clip-path:inset(-4px)] md:block">
            <Word baseline={200} fit={1700} onSelect={setSelection}>
              Wince Larcen
            </Word>
          </svg>
          {selection && (
            <span
              className="pointer-events-none absolute top-0 left-0 border-[1.5px] border-ink dark:border-spark"
              style={{
                width: selection.width,
                height: selection.height,
                translate: `${selection.x}px ${selection.y}px`,
              }}
            >
              {handles.map((position) => (
                <span
                  key={position}
                  className={cn("absolute size-[9px] border-[1.5px] border-ink dark:border-spark bg-accent-surface", position)}
                />
              ))}
            </span>
          )}
        </div>
      </Container>
    </div>
  );
}
