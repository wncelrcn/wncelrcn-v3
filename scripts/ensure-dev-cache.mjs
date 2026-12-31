import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

export function shouldResetDevCache(recorded, cacheExists, root) {
  if (!cacheExists) return false;
  return recorded !== root;
}

export async function ensureDevCache(root) {
  const devDir = path.join(root, ".next", "dev");
  const markerPath = path.join(devDir, "project-root");
  const cacheDir = path.join(devDir, "cache", "turbopack");
  const cacheExists = existsSync(cacheDir);

  let recorded = null;
  if (existsSync(markerPath)) {
    recorded = (await readFile(markerPath, "utf8")).trim();
  }

  if (shouldResetDevCache(recorded, cacheExists, root)) {
    await rm(devDir, { recursive: true, force: true });
    const previous = recorded ?? "an unknown directory";
    console.log(
      `Removed .next/dev. Its Turbopack cache was written for ${previous}.`,
    );
  }

  await mkdir(devDir, { recursive: true });
  await writeFile(markerPath, `${root}\n`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  await ensureDevCache(process.cwd());
}
