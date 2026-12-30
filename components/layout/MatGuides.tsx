import { cn } from "@/lib/utils";

const ROWS = Array.from({ length: 160 }, (_, i) => i);
const COLUMNS = Array.from({ length: 18 }, (_, i) => i);

const NUMBER = "absolute text-[10px] leading-[10px] font-medium text-(--guide-text) tabular-nums";

const LAYER = "pointer-events-none select-none";

export function Ruler({ side }: { side: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        LAYER,
        "ruler-x relative hidden h-7 shrink-0 overflow-hidden border-(--guide) md:block",
        side === "top" ? "border-b" : "border-t [--from:bottom]",
      )}
    >
      {COLUMNS.map((i) => (
        <span
          key={i}
          className={cn(NUMBER, "-translate-x-1/2", side === "top" ? "top-[14px]" : "bottom-[14px]")}
          style={{ left: `calc(var(--edge) + var(--cell) * ${i} + 0.5px)` }}
        >
          {i}
        </span>
      ))}
    </div>
  );
}

function SideRuler({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={cn(
        "absolute inset-y-0 w-2.5 overflow-hidden border-(--guide) md:w-7",
        side === "left" ? "left-0 md:border-r" : "right-0 md:border-l",
      )}
    >
      <div
        className={cn(
          "ruler-y absolute inset-0 md:inset-y-7 md:[--start:calc(var(--grid-top)-28px)]",
          side === "right" && "[--from:right]",
        )}
      />
      <div className="absolute inset-x-0 top-0 bottom-7 hidden overflow-hidden md:block">
        {ROWS.map((i) => (
          <span
            key={i}
            className={cn(NUMBER, "w-[15px] text-center", side === "left" ? "left-3" : "right-3")}
            style={{ top: `calc(var(--grid-top) + var(--cell) * ${i} - 4.5px)` }}
          >
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}

export function MatGuides() {
  return (
    <div aria-hidden="true" className={cn(LAYER, "absolute inset-0 -z-10 overflow-hidden")}>
      <SideRuler side="left" />
      <SideRuler side="right" />
      {[0, 1].map((edge) => (
        <div
          key={edge}
          className="crosses absolute bottom-0 hidden w-[11px] md:block"
          style={{
            left: `calc(var(--edge) + var(--cols) * var(--cell) * ${edge} - 5px)`,
            top: "calc(var(--grid-top) + var(--cell) * 5 - 5px)",
          }}
        />
      ))}
    </div>
  );
}

const ARC_RADII = [2, 3, 4];
const RAYS = [30, 45, 60];
const TICKS = Array.from({ length: 19 }, (_, i) => i * 5);

function polar(radius: number, degrees: number) {
  const angle = (degrees * Math.PI) / 180;
  return [-radius * Math.cos(angle), -radius * Math.sin(angle)].map((v) => Number(v.toFixed(4)));
}

function line(from: number, to: number, degrees: number) {
  return `M${polar(from, degrees).join(" ")}L${polar(to, degrees).join(" ")}`;
}

const ANGLE_PATH = [
  ...ARC_RADII.map((r) => `M${-r} 0A${r} ${r} 0 0 1 0 ${-r}`),
  ...TICKS.map((degrees) => line(4, degrees % 15 === 0 ? 4.16 : 4.07, degrees)),
  ...RAYS.map((degrees) => line(0, 4, degrees)),
].join("");

const ORIGIN = {
  right: "calc(100% - var(--edge) - var(--cols) * var(--cell) - 0.5px)",
  bottom: "-0.5px",
};

export function AngleGuide() {
  return (
    <div aria-hidden="true" className={cn(LAYER, "absolute inset-0 hidden overflow-hidden md:block")}>
      <svg
        viewBox="0 0 1 1"
        className="absolute aspect-square h-full stroke-(--guide) opacity-50"
        style={ORIGIN}
      >
        <path d="M0 0L1 1" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute size-0" style={ORIGIN}>
        <svg
          viewBox="-4 -4 4 4"
          fill="none"
          overflow="visible"
          className="absolute right-0 bottom-0 size-[calc(var(--arc)*4)] stroke-(--guide)"
        >
          <path d={ANGLE_PATH} vectorEffect="non-scaling-stroke" />
        </svg>
        {RAYS.map((degrees) => {
          const [x, y] = polar(4.4, degrees);
          return (
            <span
              key={degrees}
              className={cn(NUMBER, "-translate-x-1/2 -translate-y-1/2")}
              style={{ left: `calc(var(--arc) * ${x})`, top: `calc(var(--arc) * ${y})` }}
            >
              {degrees}°
            </span>
          );
        })}
      </div>
    </div>
  );
}
