import { describe, expect, it } from "vitest";
import { aboutMe, companyById, education, workExperience, type AboutRun } from "@/lib/about/content";

function paragraphText(runs: AboutRun[]) {
  return runs
    .map((run) => {
      switch (run.kind) {
        case "company":
          return companyById(run.id).name;
        case "build":
          return "";
        case "text":
        case "em":
          return run.text;
        default: {
          const exhaustive: never = run;
          return exhaustive;
        }
      }
    })
    .join("");
}

describe("Work Experience", () => {
  it("lists current companies first, then past ones", () => {
    expect(workExperience.map(({ name, current = false }) => [name, current])).toEqual([
      ["GoTymeX", true],
      ["Neko Labs", true],
      ["GoTyme Bank", false],
      ["Codebility", false],
      ["Headstarter", false],
    ]);
  });

  it("marks a company as current exactly when its dates run to the present", () => {
    for (const company of workExperience) {
      expect(company.dates.endsWith("Present")).toBe(company.current ?? false);
    }
  });

  it("gives every company a logo, role, type, place and dates", () => {
    for (const company of workExperience) {
      expect(company.logo.startsWith("/figma/")).toBe(true);
      for (const field of [company.role, company.type, company.place, company.dates]) {
        expect(field.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("Education", () => {
  it("contains only Mapúa Malayan Colleges Laguna with its degree and honors", () => {
    expect(education).toHaveLength(1);
    expect(education[0]).toMatchObject({
      name: "Mapúa Malayan Colleges Laguna",
      degree: "BS in Computer Science with Specialization in Machine Learning",
      honors: "Summa Cum Laude, 1.155 GWA",
    });
  });

  it("does not include ACM or JPCS", () => {
    const blob = JSON.stringify(education);
    expect(blob).not.toMatch(
      /ACM|JPCS|Association for Computing Machinery|Junior Philippine Computer Society/,
    );
  });
});

describe("About Me", () => {
  it("mentions GoTymeX and Neko Labs in prose order", () => {
    const mentions = aboutMe.flat().flatMap((run) => (run.kind === "company" ? [run.id] : []));
    expect(mentions).toEqual(["gotymex", "neko-labs"]);
  });

  it("opens the GoTymeX page from its Company record and leaves Neko Labs unlinked", () => {
    expect(companyById("gotymex").href).toBe("https://www.gotyme.com/gotyme-x");
    expect(companyById("gotyme-bank").href).toBe("https://www.gotyme.com.ph/");
    expect(companyById("neko-labs").href).toBeUndefined();
  });

  it("resolves every mention to a Company", () => {
    for (const runs of aboutMe) {
      for (const run of runs) {
        if (run.kind === "company") expect(companyById(run.id).name.length).toBeGreaterThan(0);
      }
    }
  });

  it("frames the designer phrase and marks the builder phrase", () => {
    expect(aboutMe[0].map((run) => run.kind)).toEqual([
      "text",
      "em",
      "text",
      "build",
      "em",
      "text",
    ]);
    expect(aboutMe[0][1]).toEqual({
      kind: "em",
      text: "thinks like a designer",
      frame: true,
    });
    expect(aboutMe[0][4]).toEqual({
      kind: "em",
      text: "builds with intention",
    });
    expect(aboutMe[1][1]).toEqual({
      kind: "em",
      text: "craft, clarity, and how things feel to use",
    });
    expect(aboutMe[2][1]).toEqual({
      kind: "em",
      text: "AI Engineer",
    });
    expect(aboutMe[3][1]).toEqual({
      kind: "em",
      text: "Co-Founder",
    });
  });

  it("keeps the four paragraphs", () => {
    expect(aboutMe.map(paragraphText)).toEqual([
      "I’m an engineer who thinks like a designer and builds with intention.",
      "I care deeply about craft, clarity, and how things feel to use, believing that the best engineering doesn’t just work on paper, it gives people their time back.",
      "Right now, I’m an AI Engineer at GoTymeX, where I build custom AI systems for the business.",
      "Outside of that, I’m the Co-Founder of Neko Labs, where we build and ship our own products, finding real problems, shipping fast, and making it work.",
    ]);
  });
});

describe("About content ids", () => {
  it("are unique across companies and institutions", () => {
    const ids = [...workExperience, ...education].map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
