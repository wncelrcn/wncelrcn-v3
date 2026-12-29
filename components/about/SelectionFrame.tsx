"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { MousePointer2 } from "lucide-react";

const handles = [
  "-top-[5px] -left-[5px]",
  "-top-[5px] -right-[5px]",
  "-bottom-[5px] -left-[5px]",
  "-bottom-[5px] -right-[5px]",
];

export function SelectionFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState("");
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      const { width, height } = el.getBoundingClientRect();
      setSize(`${Math.round(width)} × ${Math.round(height)}`);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hovered) return;
    const hide = () => setHovered(false);
    window.addEventListener("scroll", hide, { passive: true, once: true });
    return () => window.removeEventListener("scroll", hide);
  }, [hovered]);

  function follow(event: PointerEvent<HTMLSpanElement>) {
    const cursor = cursorRef.current;
    if (!cursor || event.pointerType === "touch") return;
    const { left, top } = event.currentTarget.getBoundingClientRect();
    cursor.style.translate = `${event.clientX - left}px ${event.clientY - top}px`;
    setHovered(true);
  }

  return (
    <span
      ref={ref}
      data-selection-frame
      onPointerEnter={follow}
      onPointerMove={follow}
      onPointerLeave={() => setHovered(false)}
      className={`relative mx-[0.06em] inline-block px-[0.18em] whitespace-nowrap ${hovered ? "cursor-none" : ""}`}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 border-[1.5px] border-spark font-sans text-xs leading-none font-medium text-accent-surface"
      >
        {handles.map((position) => (
          <span
            key={position}
            className={`absolute size-[9px] border-[1.5px] border-spark bg-accent-surface ${position}`}
          />
        ))}
        {size && (
          <span className="absolute top-[calc(100%+8px)] hidden lg:block left-1/2 -translate-x-1/2 rounded-[4px] bg-spark px-[7px] py-1 tabular-nums">
            {size}
          </span>
        )}
      </span>
      <span
        ref={cursorRef}
        aria-hidden
        className={`pointer-events-none absolute top-0 left-0 z-10 font-sans text-sm leading-none font-medium text-accent-surface ${hovered ? "" : "invisible"}`}
      >
        <MousePointer2 className="absolute -top-[5px] -left-[5px] size-8 fill-spark drop-shadow-md" strokeWidth={1.75} />
        <span className="absolute top-[24px] left-[18px] rounded-[6px] bg-spark px-2 py-[5px] shadow-sm">
          Wince
        </span>
      </span>
    </span>
  );
}
