import { Fragment } from "react";
import { Container } from "@/components/layout/Container";
import { AngleGuide } from "@/components/layout/MatGuides";
import { Doodle } from "@/components/sections/hero/Doodle";
import { Gears } from "@/components/sections/hero/Gears";
import { HeartPencil } from "@/components/sections/hero/HeartPencil";
import {
  desktopLines,
  doodleDelay,
  doodleFrames,
  entranceDelay,
  heroTokens,
  type HeroToken,
} from "@/components/sections/hero/lockup";

function isWord(token: HeroToken | undefined) {
  return token !== undefined && token !== "heart" && token !== "gears";
}

function HeroTokens({
  tokens,
  frames,
}: {
  tokens: readonly HeroToken[];
  frames: (typeof doodleFrames)[keyof typeof doodleFrames];
}) {
  return tokens.map((token, i) => {
    if (token === "heart" || token === "gears") {
      const Art = token === "heart" ? HeartPencil : Gears;
      return (
        <Doodle key={token} delay={entranceDelay(token)} {...frames[token]}>
          <Art delay={doodleDelay(token)} />
        </Doodle>
      );
    }

    return (
      <Fragment key={`${token}-${i}`}>
        {isWord(tokens[i - 1]) ? " " : null}
        <span className="inline-block motion-safe:animate-rise" style={{ animationDelay: `${entranceDelay(token)}s` }}>
          {token}
        </span>
      </Fragment>
    );
  });
}

export function Hero() {
  return (
    <section className="hero-sheet relative">
      <AngleGuide />
      <Container className="relative md:pl-cell">
        <h1 className="-ml-[0.04em] text-display font-medium tracking-[-0.01em] md:hidden">
          <HeroTokens tokens={heroTokens} frames={doodleFrames.mobile} />
        </h1>

        <h1 className="-ml-[0.04em] hidden w-fit text-display font-medium tracking-[-0.01em] md:block">
          {desktopLines.map((line) => (
            <span key={line[0]} className="block whitespace-nowrap">
              <HeroTokens tokens={line} frames={doodleFrames.desktop} />{" "}
            </span>
          ))}
        </h1>
      </Container>
    </section>
  );
}
