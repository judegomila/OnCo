import { writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Writes src/data/rare/generated/index.ts, the list of rare-disease pages the site shows. It reads the folder's JSON
 * files when the site is built rather than importing each as a module: at 1,174 pages the type checker, which reads every
 * imported JSON file to type it, ran out of memory under the ship's gates (22 December 2026). Every JSON file in the
 * folder is a published page; scripts/rare/publish-box.ts holds a page back by not writing it there.
 */
export function writeGeneratedIndex(dir: string): void {
  writeFileSync(join(dir, "index.ts"), `/**
 * Every rare-disease page the site shows: each JSON file in this folder, read when the site is built. Written by
 * scripts/rare/list.ts; see there for why the files are read rather than imported.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Generated } from "../generated";

const DIR = join(process.cwd(), "src", "data", "rare", "generated");

export const GENERATED: Generated[] = readdirSync(DIR)
  .filter((f) => f.endsWith(".json"))
  .sort()
  .map((f) => JSON.parse(readFileSync(join(DIR, f), "utf8")) as Generated);
`);
}
