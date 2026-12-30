"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";
import { education, workExperience, type Company, type Institution } from "@/lib/about/content";

const ROW =
  "grid grid-cols-[calc(var(--tick)*7)_minmax(0,1fr)] gap-x-[calc(var(--tick)*2)] text-lead md:grid-cols-[var(--cell)_minmax(0,1fr)_auto] md:gap-x-cell xl:h-cell xl:items-center xl:gap-x-0";

const WORK_COLUMNS =
  "xl:grid-cols-[var(--cell)_calc(var(--cell)*3)_calc(var(--cell)*4)_calc(var(--cell)*3)_calc(var(--cell)*3)_calc(var(--cell)*3)]";

const EDUCATION_COLUMNS =
  "xl:grid-cols-[var(--cell)_calc(var(--cell)*7)_calc(var(--cell)*5)_calc(var(--cell)*4)]";

const groups = [
  workExperience.filter((company) => company.current),
  workExperience.filter((company) => !company.current),
];

function Logo({
  src,
  contain,
  backing,
  className,
}: {
  src: string;
  contain?: boolean;
  backing?: boolean;
  className: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      width={140}
      height={140}
      className={cn(
        "size-[calc(var(--tick)*7)] md:size-(--cell) xl:row-span-1 xl:size-[calc(var(--tick)*3)]",
        contain ? "object-contain" : "object-cover",
        backing && "bg-white p-[4px]",
        className,
      )}
    />
  );
}

function Name({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h3
      className={cn(
        "text-[clamp(1.25rem,1.95vw,1.75rem)] leading-[round(up,1.1em,var(--tick))] font-semibold tracking-[-0.01em]",
        className,
      )}
    >
      {children}
    </h3>
  );
}

function CompanyRow({ company }: { company: Company }) {
  return (
    <li className={cn(ROW, WORK_COLUMNS)}>
      <Logo src={company.logo} contain={company.contain} className="row-span-4 md:row-span-2" />
      <Name>{company.name}</Name>
      <p className="md:col-start-2 md:row-start-2 xl:col-start-auto xl:row-start-auto">
        {company.role}
      </p>
      <p className="text-muted-ink md:col-start-3 md:row-start-2 md:text-right xl:contents xl:text-left">
        <span>{company.type}</span>
        <span className="xl:hidden">, </span>
        <span>{company.place}</span>
      </p>
      <p className="tabular-nums md:col-start-3 md:row-start-1 md:text-right xl:col-start-auto xl:row-start-auto">
        {company.dates}
      </p>
    </li>
  );
}

function InstitutionRow({ institution }: { institution: Institution }) {
  return (
    <li className={cn(ROW, EDUCATION_COLUMNS)}>
      <Logo src={institution.logo} backing={institution.backing} className="row-span-3" />
      <Name className="md:col-span-2 xl:col-span-1">{institution.name}</Name>
      <p className="text-pretty md:col-span-2 xl:col-span-1 xl:pr-cell">{institution.degree}</p>
      <p className="text-muted-ink md:col-span-2 xl:col-span-1 xl:text-right">
        {institution.honors}
      </p>
    </li>
  );
}

function RowGroup({ children }: { children: ReactNode }) {
  return (
    <ul className="flex flex-col gap-y-[calc(var(--tick)*3)] py-cell shadow-[inset_0_1px_0_var(--guide)] xl:gap-y-0">
      {children}
    </ul>
  );
}

export function WorkExperiencePanel() {
  return (
    <div className="shadow-[0_1px_0_var(--guide)]">
      {groups.map((companies, index) => (
        <Reveal key={index} delay={index * 0.1} y={16}>
          <RowGroup>
            {companies.map((company) => (
              <CompanyRow key={company.id} company={company} />
            ))}
          </RowGroup>
        </Reveal>
      ))}
    </div>
  );
}

export function EducationPanel() {
  return (
    <Reveal className="shadow-[0_1px_0_var(--guide)]" y={16}>
      <RowGroup>
        {education.map((institution) => (
          <InstitutionRow key={institution.id} institution={institution} />
        ))}
      </RowGroup>
    </Reveal>
  );
}
