import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/animations/Reveal";

export function PagePlaceholder({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Section className="min-h-[55vh]">
      <Reveal>
        <h1 className="text-title font-medium text-balance">{title}</h1>
        <p className="mt-4 max-w-2xl text-lead text-muted-ink text-pretty">{description}</p>
      </Reveal>
    </Section>
  );
}
