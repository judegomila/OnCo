/**
 * Runs the rare-disease pipeline down scripts/rare/queue.json, highest score first (owner, 11 December 2026: "do it
 * and extend into doing all the rare diseases working from oncology related out").
 *
 *   npx tsx scripts/rare/batch.ts --budget 250 --parallel 3
 *
 * Stops starting new diseases once the money spent would pass --budget (dollars). What happened to each disease is kept
 * in .cache/rare/batch.json, so a second run picks up where the first stopped and never pays for a page twice. A
 * failure (an approved medicine missing, an opening sentence that did not survive) is recorded and not retried; run
 * the pipeline on that disease by hand to see why. src/data/rare/generated/index.ts is rewritten after every page.
 *
 * On the owner's own computer (owner, 19 December 2026: "continue on the linux box but only use 40% of its capability"):
 *
 *   RARE_DRAFT_URL=http://127.0.0.1:8100/v1 RARE_DRAFT_MODEL=qwen3.8-27b RARE_OUT=src/data/rare/box \
 *     npx tsx scripts/rare/batch.ts --budget 2325 --parallel 2 --rest 0.25
 *
 * The pages go to the hidden /rare/box/ list, not the published one. A disease whose draft could not reach the box (the
 * tunnel dropped, the model was restarting) is not recorded, so it is tried again. With --rest,
 * diseases run in groups of --parallel, and after each group everything rests for that share of the time the group took:
 * resting each slot on its own left the GPU busy throughout. .cache/rare/rest, when present, overrides it while running.
 */
import { spawn } from "node:child_process";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { writeGeneratedIndex } from "./list";

const ROOT = process.cwd();
const STATE = join(ROOT, ".cache", "rare", "batch.json");
const GEN = process.env.RARE_OUT ? join(ROOT, process.env.RARE_OUT) : join(ROOT, "src", "data", "rare", "generated");
const BOXED = !!process.env.RARE_OUT;
/** RARE_DRAFT_URLS, comma-separated, spreads the pipelines across several copies of the model (one per GPU) in turn. */
const DRAFT_URLS = (process.env.RARE_DRAFT_URLS ?? process.env.RARE_DRAFT_URL ?? "").split(",").map((u) => u.trim()).filter(Boolean);
let turn = 0;
const arg = (k: string, d: number) => { const i = process.argv.indexOf(k); return i > 0 ? Number(process.argv[i + 1]) : d; };
const budget = arg("--budget", 0), parallel = arg("--parallel", 3), restArg = arg("--rest", 0);
const REST = join(ROOT, ".cache", "rare", "rest");
const rest = () => { const n = existsSync(REST) ? Number(readFileSync(REST, "utf8").trim()) : NaN; return Number.isFinite(n) && n >= 0 ? n : restArg; };
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const PAUSE = join(ROOT, ".cache", "rare", "pause");
/**
 * Waits until at least one copy of the drafting model answers, and returns the copies that do, so a dropped tunnel or
 * a model taken off its GPU costs time, not diseases (owner, 22 December 2026: "if i did other work that fully took up
 * the machine would removing the model be a problem for continuing the work?"). Checked before each disease, so a copy
 * that comes back is used again. While .cache/rare/pause exists nothing new starts.
 */
async function drafterUp(): Promise<string[]> {
  if (!DRAFT_URLS.length) return [];
  for (let i = 0; ; i++) {
    const paused = existsSync(PAUSE);
    const up = paused ? [] : (await Promise.all(DRAFT_URLS.map(async (u) => {
      try { return (await fetch(`${u}/models`, { signal: AbortSignal.timeout(15000) })).ok ? u : ""; } catch { return ""; }
    }))).filter(Boolean);
    if (up.length) return up;
    if (i % 10 === 0) console.log(paused ? "paused: .cache/rare/pause exists" : `waiting for the drafting model at ${DRAFT_URLS.join(", ")}`);
    await sleep(60000);
  }
}
/** The model could not be reached at all (curl 7, 52, 56), as against an answer that was wrong: never the disease's fault. */
const MODEL_GONE = /local model: curl: \((7|52|56)\)|Failed to connect|Connection refused|Empty reply from server|Recv failure/;
/** Europe PMC answered 503 for an hour and the diseases next in line were marked failed (19 December 2026): wait for it. */
let sourceDown = false;
async function sourceUp() {
  for (let i = 0; sourceDown; i++) {
    try { if ((await fetch("https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=anemia&format=json&pageSize=1", { signal: AbortSignal.timeout(30000) })).ok) { sourceDown = false; return; } } catch { /* down */ }
    if (i % 6 === 0) console.log("waiting for Europe PMC");
    await sleep(300000);
  }
}
const tries: Record<string, number> = {};
if (!(budget > 0)) throw new Error("give a budget in dollars, for example --budget 250");

/** "again": tried, paid for, and to be tried once more; "revise": written, and to go through the checks again as it stands (pipeline.ts --revise). What it cost is carried on. */
type Done = { status: "written" | "failed" | "again" | "revise"; name: string; slug?: string; spent: number; error?: string; at: string };
const state: Record<string, Done> = existsSync(STATE) ? JSON.parse(readFileSync(STATE, "utf8")) : {};
const queue = (JSON.parse(readFileSync(join(ROOT, "scripts/rare/queue.json"), "utf8")).diseases as Array<{ orpha: string; name: string; route?: string }>).filter((d) => (!state[d.orpha] || state[d.orpha].status === "again" || state[d.orpha].status === "revise") && d.route !== "cancer-page");
let retried = 0;
const retry: Array<{ orpha: string; name: string }> = [];
const total = () => Object.values(state).reduce((n, d) => n + d.spent, 0) + retried;
/** The most one page has cost so far, as the margin kept below the budget before starting another. */
const margin = () => Math.max(5, ...Object.values(state).map((d) => d.spent));

/** The list of pages the site shows: every JSON file the pipeline has written. */
function writeIndex() {
  if (!BOXED) return writeGeneratedIndex(GEN);
  const files = readdirSync(GEN).filter((f) => f.endsWith(".json")).sort();
  const name = (f: string) => f.replace(/\.json$/, "").replace(/-(\w)/g, (_, c: string) => c.toUpperCase()).replace(/^(\d)/, "_$1");
  writeFileSync(join(GEN, "index.ts"), [
    BOXED
      ? `/**
 * Unpublished drafts of rare-disease pages (owner, 19 December 2026: "give me that data in the site format so i can see it
 * on the site, just put on a hidden url for now"). Drafted by an open model on the owner's own GPU, then checked claim by
 * claim by a program and by Claude, as every published page is. Shown only at /rare/box/. Rewritten by
 * scripts/rare/batch.ts.
 */`
      : "/** Every page the pipeline has written. Rewritten by scripts/rare/batch.ts; nothing appears until it is listed here. */",
    'import type { Generated } from "../generated";',
    ...files.map((f) => `import ${name(f)} from "./${f}";`),
    "",
    `export const ${BOXED ? "BOX" : "GENERATED"}: Generated[] = [${files.map(name).join(", ")}];`,
    "",
  ].join("\n"));
}

const revising = (d: { orpha: string }) => state[d.orpha]?.status === "revise";

function run(d: { orpha: string; name: string }, up: string[]): Promise<void> {
  return new Promise<void>((done) => {
    const url = up.length ? up[turn++ % up.length] : undefined;
    const child = spawn("npx", ["tsx", "scripts/rare/pipeline.ts", d.orpha, ...(revising(d) ? ["--revise"] : [])], { cwd: ROOT, env: url ? { ...process.env, RARE_DRAFT_URL: url } : process.env });
    let out = "";
    child.stdout.on("data", (b) => { out += b; });
    child.stderr.on("data", (b) => { out += b; });
    child.on("close", (code) => {
      const slug = /wrote \S*\/([^/.]+)\.json/.exec(out)?.[1];
      const cost = Number([...out.matchAll(/\$(\d+\.\d\d)/g)].pop()?.[1] ?? 0);
      // The draft never reached the box, or a public source timed out (Achondroplasia, 19 December 2026): what was spent
      // still counts, and the disease is tried again (six times at most).
      if (code !== 0 && /source unreachable: www\.ebi\.ac\.uk/.test(out)) sourceDown = true;
      // A model that was not there at all is waited for (drafterUp) and does not count as a try.
      if (code !== 0 && (MODEL_GONE.test(out) || /local model:|source unreachable|aborted due to timeout|fetch failed|ECONNRESET/.test(out) && (tries[d.orpha] = (tries[d.orpha] ?? 0) + 1) < 6)) {
        retried += cost;
        console.log(`again later ${d.name} (ORPHA:${d.orpha}) $${cost.toFixed(2)}: ${out.trim().split("\n").slice(-2).join(" ").slice(0, 200)}`);
        retry.push(d);
        return done();
      }
      const spent = cost + (state[d.orpha]?.spent ?? 0);
      state[d.orpha] = code === 0 && slug
        ? { status: "written", name: d.name, slug, spent, at: new Date().toISOString() }
        : { status: "failed", name: d.name, slug: state[d.orpha]?.slug, spent, error: out.trim().split("\n").slice(-2).join(" ").slice(0, 400), at: new Date().toISOString() };
      writeFileSync(STATE, JSON.stringify(state, null, 1));
      if (slug) writeIndex();
      console.log(`${state[d.orpha].status} ${d.name} (ORPHA:${d.orpha}) $${spent.toFixed(2)}; total $${total().toFixed(2)}${state[d.orpha].error ? `: ${state[d.orpha].error}` : ""}`);
      done();
    });
  });
}

async function main() {
  // First, so the list matches the files: with a held page moved out and the list unchanged, every disease that got as
  // far as loading the corpus failed on the missing file, ADA-SCID among them (13 December 2026).
  writeIndex();
  const running = new Set<Promise<void>>();
  let began = Date.now();
  for (let i = 0; i < queue.length || retry.length || running.size; i++) {
    if (running.size >= parallel && rest() > 0) {
      await Promise.all(running);
      await sleep((Date.now() - began) * rest());
    }
    while (running.size >= parallel) await Promise.race(running);
    if (!running.size) began = Date.now();
    const again = retry.shift(), d = again ?? queue[i];
    if (again) i--;
    if (!d) { if (running.size) await Promise.race(running); continue; }
    const up = await drafterUp();
    // A revision needs no source fetched, so it need not wait.
    if (!revising(d)) await sourceUp();
    // Every page in flight could cost as much as the dearest so far.
    if (total() + margin() * (running.size + 1) > budget) { console.log(`stopping: $${total().toFixed(2)} spent of $${budget}`); break; }
    const p = run(d, up).finally(() => running.delete(p));
    running.add(p);
  }
  await Promise.all(running);
  writeIndex();
  const s = Object.values(state);
  console.log(`done: ${s.filter((x) => x.status === "written").length} written, ${s.filter((x) => x.status === "failed").length} failed, $${total().toFixed(2)} spent`);
}

main();
