import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { CertificationCard } from "@/components/certifications/CertificationCard";
import { certifications } from "@/lib/certifications";

export function CertificationsIndex() {
  return (
    <>
      <ScrollReveal>
        <h1 className="text-title font-medium">
          Certifications
        </h1>
      </ScrollReveal>

      <div className="mt-cell grid grid-cols-1 gap-cell sm:grid-cols-2 xl:grid-cols-3">
        {certifications.map((certification, index) => (
          <ScrollReveal key={certification.id} className="h-full" delay={(index % 3) * 0.1} y={20}>
            <CertificationCard certification={certification} />
          </ScrollReveal>
        ))}
      </div>
    </>
  );
}
