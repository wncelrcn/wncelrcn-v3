import { memo } from "react";
import { boardRows, boardTicks, keyTicks, spaceBar } from "@/lib/typing/keyboard";
import { cn } from "@/lib/utils";

export type KeyState = "up" | "down" | "wrong";

interface KeyProps {
  code: string;
  label: string;
  ticks: number;
  state: KeyState;
}

const homeKeys = new Set(["KeyF", "KeyJ"]);

const Key = memo(function Key({ code, label, ticks, state }: KeyProps) {
  return (
    <span className="block h-full p-[2px]" style={{ width: `calc(var(--tick) * ${ticks})` }}>
      <span
        data-key={code}
        data-state={state}
        className={cn(
          "relative flex size-full items-center justify-center leading-none",
          code === "Space" ? "text-[length:max(11px,var(--tick)*0.9)]" : "text-[length:calc(var(--tick)*1.3)]",
          state === "up" && "bg-page shadow-[inset_0_0_0_1px_var(--guide)] transition-[background-color,color] duration-200 ease-out",
          state === "down" && "bg-ink text-page",
          state === "wrong" && "bg-mistake text-page",
        )}
      >
        {label}
        {homeKeys.has(code) ? <span className="absolute bottom-[16%] h-px w-[24%] bg-current" /> : null}
      </span>
    </span>
  );
});

interface KeyBoardProps {
  pressed: ReadonlyMap<string, KeyState>;
  spaceLabel: string;
}

export function KeyBoard({ pressed, spaceLabel }: KeyBoardProps) {
  const stateOf = (code: string) => pressed.get(code) ?? "up";

  return (
    <div aria-hidden className="select-none" style={{ width: `calc(var(--tick) * ${boardTicks})` }}>
      {boardRows.map(({ indent, keys }) => (
        <div key={indent} className="flex h-[calc(var(--tick)*3)]" style={{ paddingLeft: `calc(var(--tick) * ${indent})` }}>
          {keys.map(({ code, label }) => (
            <Key key={code} code={code} label={label} ticks={keyTicks} state={stateOf(code)} />
          ))}
        </div>
      ))}
      <div className="flex h-[calc(var(--tick)*3)]" style={{ paddingLeft: `calc(var(--tick) * ${spaceBar.indent})` }}>
        <Key code="Space" label={spaceLabel} ticks={spaceBar.ticks} state={stateOf("Space")} />
      </div>
    </div>
  );
}
