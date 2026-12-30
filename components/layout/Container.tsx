import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("ml-(--edge) w-[calc(var(--cols)*var(--cell))]", className)}>
      {children}
    </div>
  );
}
