import type { ReactNode } from "react";
import type { DeviceKind } from "@/lib/project-brands";
import { cn } from "@/lib/utils";

const metal = "bg-[#0c0c0e] shadow-[0_0_0_1px_#5b5b61,0_18px_36px_-12px_rgb(0_0_0/0.45)]";

export function Device({ kind, children }: { kind: DeviceKind; children: ReactNode }) {
  if (kind === "macbook") {
    return (
      <div className="flex w-(--laptop) flex-col items-center">
        <div className={cn("relative w-[86%] rounded-t-[calc(var(--laptop)*0.022)] p-[calc(var(--laptop)*0.012)]", metal)}>
          <div className="relative aspect-16/10 overflow-hidden rounded-t-[calc(var(--laptop)*0.011)] bg-white">{children}</div>
          <span className="absolute top-[calc(var(--laptop)*0.011)] left-1/2 h-[calc(var(--laptop)*0.013)] w-[11%] -translate-x-1/2 rounded-b-[calc(var(--laptop)*0.006)] bg-[#0c0c0e]" />
        </div>
        <div className="relative h-[calc(var(--laptop)*0.026)] w-full rounded-t-[2px] rounded-b-[calc(var(--laptop)*0.024)] bg-linear-to-b from-[#dcdde1] to-[#8f9197] shadow-[0_18px_30px_-10px_rgb(0_0_0/0.4)]">
          <span className="absolute top-0 left-1/2 h-[38%] w-[15%] -translate-x-1/2 rounded-b-[calc(var(--laptop)*0.01)] bg-[#a4a6ac]" />
        </div>
      </div>
    );
  }

  const iphone = kind === "iphone";

  return (
    <div
      className={cn(
        "relative h-(--phone)",
        iphone
          ? "aspect-[414/868] rounded-[calc(var(--phone)*0.075)] p-[calc(var(--phone)*0.0138)]"
          : "aspect-[1140/2460] rounded-[calc(var(--phone)*0.05)] p-[calc(var(--phone)*0.0122)]",
        metal,
      )}
    >
      <span className={cn("absolute -right-[2px] w-[2px] rounded-r-[1px] bg-[#5b5b61]", iphone ? "top-[27%] h-[11%]" : "top-[31%] h-[6%]")} />
      <span className={cn("absolute w-[2px] bg-[#5b5b61]", iphone ? "top-[23%] -left-[2px] h-[7%] rounded-l-[1px]" : "top-[19%] -right-[2px] h-[10%] rounded-r-[1px]")} />
      <div
        className={cn(
          "relative size-full overflow-hidden bg-white",
          iphone ? "rounded-[calc(var(--phone)*0.062)]" : "rounded-[calc(var(--phone)*0.038)]",
        )}
      >
        {children}
      </div>
      <span
        className={cn(
          "absolute left-1/2 -translate-x-1/2 rounded-full bg-[#0c0c0e]",
          iphone ? "top-[2.9%] h-[3.5%] w-[27%]" : "top-[2.3%] size-[calc(var(--phone)*0.018)]",
        )}
      />
    </div>
  );
}

export function Watch({ children }: { children: ReactNode }) {
  return (
    <span className="relative flex w-(--watch) flex-col items-center">
      <span className="h-[calc(var(--watch)*0.34)] w-[62%] rounded-t-[calc(var(--watch)*0.1)] bg-linear-to-t from-[#26262b] to-[#3a3a41]" />
      <span className={cn("relative -my-[calc(var(--watch)*0.07)] block aspect-square w-full rounded-full p-[calc(var(--watch)*0.055)]", metal)}>
        <span className="absolute top-1/2 -right-[calc(var(--watch)*0.035)] h-[17%] w-[calc(var(--watch)*0.05)] -translate-y-1/2 rounded-r-[calc(var(--watch)*0.02)] bg-[#5b5b61]" />
        <span className="relative block size-full overflow-hidden rounded-full bg-black">{children}</span>
      </span>
      <span className="h-[calc(var(--watch)*0.34)] w-[62%] rounded-b-[calc(var(--watch)*0.1)] bg-linear-to-b from-[#26262b] to-[#3a3a41]" />
    </span>
  );
}
