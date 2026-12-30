import { expect, it } from "vitest";
import { cn } from "@/lib/utils";

it("keeps a custom text size next to a text color", () => {
  expect(cn("text-lead text-muted-ink")).toBe("text-lead text-muted-ink");
});

it("lets a later custom text size replace an earlier one", () => {
  expect(cn("text-lead", "text-title")).toBe("text-title");
});
