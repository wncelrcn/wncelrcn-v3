import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AwardPhotos } from "@/components/awards/AwardPhotos";
import { awards } from "@/lib/awards";

export function AwardsIndex() {
  return (
    <>
      <ScrollReveal>
        <h1 className="text-title font-medium">
          Awards
        </h1>
      </ScrollReveal>

      <div className="mt-cell shadow-[0_1px_0_var(--guide)]">
        {awards.map((award, index) => (
          <ScrollReveal key={award.id} delay={index * 0.08} y={20}>
            <article className="flex flex-col gap-y-tick py-cell shadow-[inset_0_1px_0_var(--guide)] lg:flex-row lg:items-stretch lg:gap-x-cell">
              <p className="shrink-0 font-serif text-entry italic text-muted-ink lg:w-[calc(var(--cell)*2)] lg:leading-[calc(var(--tick)*3)] lg:whitespace-nowrap">
                {award.when}
              </p>
              <div className="flex min-w-0 flex-1 flex-col justify-between gap-tick">
                <div className="flex flex-col">
                  <h2 className="text-[clamp(1.5rem,2.4vw,34px)] leading-[calc(var(--tick)*5)] font-medium tracking-[-0.01em] md:leading-[calc(var(--tick)*3)] text-ink">
                    {award.event}
                  </h2>
                  <p className="font-serif text-subtitle italic text-ink">
                    {award.place}
                  </p>
                </div>
                {award.blurb ? (
                  <p className="text-lead text-pretty text-muted-ink">
                    {award.blurb}
                  </p>
                ) : null}
              </div>
              <AwardPhotos event={award.event} photos={award.photos} />
            </article>
          </ScrollReveal>
        ))}
      </div>
    </>
  );
}
