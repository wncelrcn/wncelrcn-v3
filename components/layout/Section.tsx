import { type ReactNode } from "react";
import { Snap } from "@/components/layout/Snap";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  className,
  containerClassName,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <section id={id} className={className}>
      <Snap>
        <Container className={cn("py-cell", containerClassName)}>{children}</Container>
      </Snap>
    </section>
  );
}
