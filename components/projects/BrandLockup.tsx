import Image from "next/image";
import type { ProjectBrand } from "@/lib/project-brands";
import { cn } from "@/lib/utils";

export function BrandLockup({
  brand,
  mark,
  className,
}: {
  brand: ProjectBrand;
  mark?: "logo" | "mascot";
  className?: string;
}) {
  const { name } = brand;
  const side = mark === "mascot" ? brand.mascot : mark === "logo" ? brand.logo : undefined;

  return (
    <span className={cn("flex items-center justify-center gap-[calc(var(--lockup)*0.32)]", className)}>
      {side ? (
        <Image
          src={side.src}
          alt=""
          width={side.width}
          height={side.height}
          className={cn("w-auto shrink-0", mark === "mascot" ? "h-[calc(var(--lockup)*1.9)]" : "h-[calc(var(--lockup)*0.95)]")}
        />
      ) : null}
      <Image
        src={name.src}
        alt=""
        width={name.width}
        height={name.height}
        className="h-auto shrink-0"
        style={{
          width: `calc(var(--lockup) * ${((brand.nameHasLogo ? 1.4 : 1.05) * Math.sqrt(name.width / name.height)).toFixed(3)})`,
        }}
      />
    </span>
  );
}
