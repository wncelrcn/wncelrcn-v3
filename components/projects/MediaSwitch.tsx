import type { LucideIcon } from "lucide-react";

export interface MediaOption {
  name: string;
  icon?: LucideIcon;
}

interface MediaSwitchProps {
  label: string;
  options: MediaOption[];
  index: number;
  onSelect: (index: number) => void;
}

export function MediaSwitch({ label, options, index, onSelect }: MediaSwitchProps) {
  return (
    <fieldset className="relative z-10 grid shrink-0 auto-cols-fr grid-flow-col border-t border-(--guide) bg-accent-surface">
      <legend className="sr-only">{label}</legend>
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 bg-ink transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
        style={{ width: `${100 / options.length}%`, transform: `translateX(${index * 100}%)` }}
      />
      {options.map(({ name, icon: Icon }, position) => (
        <label
          key={name}
          className="relative flex h-12 cursor-pointer items-center justify-center gap-2.5 text-base font-medium text-ink transition-colors duration-200 hover:bg-ink/6 has-checked:text-accent-surface has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-current"
        >
          <input type="radio" name={label} checked={position === index} onChange={() => onSelect(position)} className="sr-only" />
          {Icon ? <Icon className="size-5" strokeWidth={1.75} aria-hidden /> : null}
          {name}
        </label>
      ))}
    </fieldset>
  );
}
