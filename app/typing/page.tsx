import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Ruler } from "@/components/layout/MatGuides";
import { TypingStage } from "@/components/typing/TypingStage";

export const metadata: Metadata = {
  title: "Typing",
  description: "A short typing test with the sound of real mechanical switches.",
};

export default function TypingPage() {
  return (
    <>
      <Container className="typing-sheet">
        <h1 className="sr-only">Typing game</h1>
        <div className="hidden desk:block">
          <TypingStage />
        </div>
        <div className="pt-cell desk:hidden">
          <p className="text-title font-medium text-balance">This game needs a real keyboard.</p>
          <p className="mt-tick text-lead text-muted-ink">
            Open this page on a computer, or{" "}
            <Link href="/" className="underline underline-offset-4 transition-colors hover:text-ink">
              go to the homepage
            </Link>
            .
          </p>
        </div>
      </Container>
      <Ruler side="bottom" />
    </>
  );
}
