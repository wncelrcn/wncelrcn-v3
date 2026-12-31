import Image from "next/image";
import type { ProjectBrand } from "@/lib/project-brands";
import { cn } from "@/lib/utils";

export function BrandLockup({
  brand,
  className,
}: {
  brand: ProjectBrand;
  className?: string;
}) {
  const { logo, name } = brand;

  return (
    <span className={cn("flex items-center justify-center gap-[calc(var(--lockup)*0.32)]", className)}>
      {logo ? (
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          sizes="96px"
          className="h-[calc(var(--lockup)*0.95)] w-auto shrink-0"
        />
      ) : null}
      <Image
        src={name.src}
        alt=""
        width={name.width}
        height={name.height}
        sizes="240px"
        className="h-auto shrink-0"
        style={{
          width: `calc(var(--lockup) * ${((logo ? 1.05 : 1.4) * Math.sqrt(name.width / name.height)).toFixed(3)})`,
        }}
      />
    </span>
  );
}
