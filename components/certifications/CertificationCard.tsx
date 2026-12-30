import { ArrowUpRight } from "lucide-react";
import { certificationCta, issuerLogos, type Certification, type Issuer } from "@/lib/certifications";

function IssuerMark({ issuer }: { issuer: Issuer }) {
  const { src, width, height } = issuerLogos[issuer];
  const mask = `url("${src}") center / contain no-repeat`;

  return <span className="block bg-ink" style={{ width, height, mask, WebkitMask: mask }} />;
}

export function CertificationCard({ certification }: { certification: Certification }) {
  const cta = certificationCta(certification);

  return (
    <article className="plate relative flex h-full min-h-[round(up,220px,var(--cell))] md:min-h-[round(up,280px,var(--cell))] flex-col p-[calc(var(--tick)*2)] pb-(--tap)">
      <div className="flex h-[round(up,40px,var(--tick))] items-center" aria-hidden>
        <IssuerMark issuer={certification.issuer} />
      </div>
      <span className="sr-only">{certification.issuer}</span>

      <h2 className="mt-tick text-entry font-semibold text-balance">
        {certification.title}
      </h2>

      <a
        href={certification.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${cta} for ${certification.title} from ${certification.issuer}`}
        className="group absolute inset-x-0 bottom-0 flex h-(--tap) items-center justify-between border-t border-(--guide) pl-[calc(var(--tick)*2)]"
      >
        <span className="font-serif text-lead italic underline-offset-4 group-hover:underline">
          {cta}
        </span>
        <span className="flex h-full w-(--tap) shrink-0 items-center justify-center bg-ink text-accent-surface">
          <ArrowUpRight className="size-6 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" strokeWidth={1.5} aria-hidden />
        </span>
      </a>
    </article>
  );
}
