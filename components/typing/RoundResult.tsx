import type { Score } from "@/lib/typing/round";

interface RoundResultProps {
  score: Score;
  best: number;
  record: boolean;
}

export function RoundResult({ score, best, record }: RoundResultProps) {
  const details = [
    { name: "accuracy", value: `${score.accuracy}%` },
    { name: "raw", value: score.raw },
    { name: record ? "new best" : "best", value: best },
  ];

  return (
    <div role="status" className="flex h-full flex-col justify-end pb-[calc(var(--tick)*2)]">
      <p className="flex items-baseline gap-[0.12em] text-[length:calc(var(--cell)*2)] leading-[calc(var(--tick)*10)] font-medium tracking-[-0.03em]">
        {score.wpm}
        <span className="text-title font-normal tracking-normal text-ink/60 dark:text-ink/80">wpm</span>
      </p>
      <p className="flex gap-[1.2em]">
        {details.map(({ name, value }) => (
          <span key={name}>
            {value} <span className="text-ink/60 dark:text-ink/80">{name}</span>
          </span>
        ))}
      </p>
    </div>
  );
}
