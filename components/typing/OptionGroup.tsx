interface OptionGroupProps<Value> {
  label: string;
  options: readonly { value: Value; name: string }[];
  selected: Value;
  onSelect: (value: Value) => void;
}

export function OptionGroup<Value extends string | number>({ label, options, selected, onSelect }: OptionGroupProps<Value>) {
  return (
    <div role="group" aria-label={label} className="flex h-full gap-1">
      {options.map(({ value, name }) => (
        <button
          key={value}
          type="button"
          aria-pressed={value === selected}
          onClick={() => onSelect(value)}
          className="h-full cursor-pointer px-3 text-ink/60 decoration-1 underline-offset-[6px] transition-colors first:pl-0 hover:text-ink aria-pressed:text-ink aria-pressed:underline dark:text-ink/80"
        >
          {name}
        </button>
      ))}
    </div>
  );
}
