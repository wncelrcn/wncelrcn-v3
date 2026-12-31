import { type ReactNode } from "react";
import { Snap } from "@/components/layout/Snap";
import { Container } from "@/components/layout/Container";

export function Section({
  id,
  children,
  className,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={className}>
      <Snap>
        <Container className="py-cell">{children}</Container>
      </Snap>
    </section>
  );
}
