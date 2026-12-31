import type { Metadata } from "next";
import { AwardsIndex } from "@/components/awards/AwardsIndex";
import { Section } from "@/components/layout/Section";

export const metadata: Metadata = {
  title: "Awards",
  description: "Awards and honors earned by Wince Larcen Rivano.",
};

export default function AwardsPage() {
  return (
    <Section>
      <AwardsIndex />
    </Section>
  );
}
