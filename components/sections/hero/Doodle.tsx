import type { ReactNode } from "react";

export function Doodle({
  children,
  delay,
  width,
  height,
  rotate,
  offsetY = 0,
}: {
  children: ReactNode;
  delay: number;
  width: number;
  height: number;
  rotate: number;
  offsetY?: number;
}) {
  return (
    <span
      className="relative inline-block align-middle motion-safe:animate-rise"
      style={{ width: `${width}em`, height: "1em", animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      {" "}
      <span
        className="pointer-events-none absolute top-1/2 left-1/2 select-none"
        style={{
          fontSize: `${height}em`,
          transform: `translate(-50%, calc(-50% + ${offsetY / height}em)) rotate(${rotate}deg)`,
        }}
      >
        {children}
      </span>
    </span>
  );
}
