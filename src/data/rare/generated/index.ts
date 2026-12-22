/**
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
