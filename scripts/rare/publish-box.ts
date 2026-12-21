/**
 * Publishes rare-disease pages written and checked on the open model (owner, 21 December 2026, choosing "Public /rare/
 * pages, labelled": "make sure they are published to the actual website"). Copies each page from the batch's output
 * folder into src/data/rare/generated, after the plain-code tidy-up in ./tidy, and rewrites the list the site reads.
 *
 *   npx tsx scripts/rare/publish-box.ts [--from .cache/rare/box-only]
 *
 * A page already published from the Claude-checked run is never replaced. Pages in ./publish-held.json are held back, with
 * the reason a sample check found. The site labels these pages by their "model" field (src/data/rare/generated.ts).
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { tidy } from "./tidy";

const ROOT = join(__dirname, "..", "..");
const i = process.argv.indexOf("--from");
const FROM = join(ROOT, i > 0 ? process.argv[i + 1] : ".cache/rare/box-only");
const GEN = join(ROOT, "src", "data", "rare", "generated");
const held: Record<string, string> = JSON.parse(readFileSync(join(__dirname, "publish-held.json"), "utf8"));

let added = 0, kept = 0, refused = 0;
for (const f of readdirSync(FROM).filter((x) => x.endsWith(".json")).sort()) {
  const page = JSON.parse(readFileSync(join(FROM, f), "utf8"));
  const to = join(GEN, f);
  if (held[page.slug]) { refused++; console.log(`held: ${page.name}: ${held[page.slug]}`); continue; }
  if (existsSync(to) && /claude/i.test(JSON.parse(readFileSync(to, "utf8")).model)) { kept++; continue; }
  if (/claude/i.test(String(page.model).split(",").pop() ?? "")) throw new Error(`${f} was checked by Claude: publish it through the reviewed route, not this one`);
  for (const d of tidy(page)) console.log(`${page.name}: ${d}`);
  writeFileSync(to, JSON.stringify(page, null, 2) + "\n");
  added++;
}

const files = readdirSync(GEN).filter((f) => f.endsWith(".json")).sort();
const name = (f: string) => f.replace(/\.json$/, "").replace(/-(\w)/g, (_, c: string) => c.toUpperCase()).replace(/^(\d)/, "_$1");
writeFileSync(join(GEN, "index.ts"), [
  "/** Every page the pipeline has written. Rewritten by scripts/rare/batch.ts; nothing appears until it is listed here. */",
  'import type { Generated } from "../generated";',
  ...files.map((f) => `import ${name(f)} from "./${f}";`),
  "",
  `export const GENERATED: Generated[] = [${files.map(name).join(", ")}];`,
  "",
].join("\n"));
console.log(`published ${added} open-model pages; ${kept} already published from the Claude-checked run left as they were; ${refused} held; ${files.length} pages listed`);
