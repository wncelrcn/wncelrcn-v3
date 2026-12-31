import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { CertificationsIndex } from "@/components/certifications/CertificationsIndex";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Professional certifications earned by Wince Larcen Rivano.",
};

export default function CertificationsPage() {
  return (
    <Section>
      <CertificationsIndex />
    </Section>
  );
}
