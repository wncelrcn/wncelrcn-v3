import { cn } from "@/lib/utils";

const corners = [
  "-top-[5px] -left-[5px]",
  "-top-[5px] -right-[5px]",
  "-bottom-[5px] -left-[5px]",
  "-bottom-[5px] -right-[5px]",
];

export function SelectionHandles({ className }: { className: string }) {
  return corners.map((corner) => (
    <span key={corner} className={cn("absolute size-[9px] border-[1.5px] bg-accent-surface", className, corner)} />
  ));
}
