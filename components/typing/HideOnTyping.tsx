"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { typingPath } from "@/lib/site-routes";

export function HideOnTyping({ children }: { children: ReactNode }) {
  return usePathname() === typingPath ? null : children;
}
