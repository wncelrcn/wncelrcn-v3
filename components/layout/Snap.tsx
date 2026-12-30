"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Snap({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = ref.current;
    const frame = content?.parentElement;
    if (!content || !frame) return;

    const observer = new ResizeObserver(() => {
      const cell = parseFloat(getComputedStyle(content).getPropertyValue("--cell"));
      if (!cell) return;
      const height = content.getBoundingClientRect().height;
      frame.style.minHeight = `${Math.ceil(height / cell - 0.02) * cell}px`;
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      <div ref={ref} className="flow-root">
        {children}
      </div>
    </div>
  );
}
