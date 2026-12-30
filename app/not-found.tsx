import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/Section";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Section className="min-h-[55vh]">
      <h1 className="text-title font-medium">Page not found</h1>
      <Link href="/" className="text-lead text-muted-ink underline underline-offset-4 transition-colors hover:text-ink">
        Go to the homepage
      </Link>
    </Section>
  );
}
