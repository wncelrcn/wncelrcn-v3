import { existsSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { navLinks, typingPath } from "@/lib/site-routes";

it.each([...navLinks, { href: typingPath }])("has a page for $href", ({ href }) => {
  expect(existsSync(join(process.cwd(), "app", href, "page.tsx"))).toBe(true);
});
