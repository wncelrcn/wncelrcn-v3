"use client";

import dynamic from "next/dynamic";

export const TypingStage = dynamic(() => import("@/components/typing/TypingGame").then((module) => module.TypingGame), {
  ssr: false,
});
