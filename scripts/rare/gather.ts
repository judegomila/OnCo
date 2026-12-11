/**
 * Step 1 of the rare-disease pipeline: collect what may be quoted about one disease. Plain code, no model.
 * Orphanet's open data (CC BY 4.0), open-access guidelines and reviews in full, other abstracts, open trials, FDA labels.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export type Source = { id: string; kind: "orphanet" | "guideline" | "review" | "study" | "trial" | "label"; label: string; url: string; text: string };
export type Pack = { orpha: string; slug: string; name: string; synonyms: string[]; gathered: string; sources: Source[] };

const CACHE = join(process.cwd(), ".cache", "rare");
const FILES = ["en_product1", "en_product4", "en_product6", "en_product9_prev", "en_product9_ages"];
const decode = (s: string) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
export const plain = (x: string) => decode(x.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const all = (x: string, re: RegExp) => [...x.matchAll(re)].map((m) => decode(m[1].trim()));
export const slugOf = (name: string) => name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function get(url: string): Promise<Response | null> {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: { "User-Agent": "rare-pipeline" }, signal: AbortSignal.timeout(120_000) }).catch(() => null);
    if (r?.ok) return r;
    if (r && r.status < 500 && r.status !== 429) return null;
    await new Promise((f) => setTimeout(f, 2000 * (i + 1)));
  }
  return null;
}

async function orphaBlock(file: string, code: string): Promise<string> {
  const dir = join(CACHE, "orphadata"), path = join(dir, `${file}.xml`);
  mkdirSync(dir, { recursive: true });
  if (!existsSync(path)) { const r = await get(`https://www.orphadata.com/data/xml/${file}.xml`); if (!r) throw new Error(`Orphadata ${file} could not be read`); writeFileSync(path, await r.text()); }
  // A disorder's own entry, not the first mention of its number: other entries cite it in their associations, and the
  // first mention of 389 is in a retired entry that points to it, which once gave Langerhans cell histiocytosis the
  // retired entry's name (11 December 2026).
  const s = readFileSync(path, "utf8"), m = new RegExp(`<Disorder id="\\d+"[^>]*>\\s*<OrphaCode>${code}</OrphaCode>`).exec(s);
  return m ? s.slice(m.index, s.indexOf("</Disorder>", m.index)) : "";
}

type Hit = { pmid?: string; pmcid?: string; doi?: string; title: string; authorString?: string; pubYear?: string; abstractText?: string; isOpenAccess?: string };
async function epmc(query: string, n: number, sort = "CITED desc"): Promise<Hit[]> {
  const r = await get(`https://www.ebi.ac.uk/europepmc/webservices/rest/search?${new URLSearchParams({ query: `${query} AND SRC:MED`, format: "json", resultType: "core", pageSize: String(n), sort })}`);
  return r ? (await r.json()).resultList.result : [];
}

/**
 * `labels` are DailyMed set ids of medicines known to be approved for this disease (scripts/rare/queue.json), fetched
 * whatever words their label uses: Cotellic's says "histiocytic neoplasms", not "Langerhans cell histiocytosis", and
 * Vijoice's says "PIK3CA-Related Overgrowth Spectrum", not "CLOVES". A name search alone missed both (11 December 2026).
 */
export async function gather(code: string, labels: string[] = []): Promise<Pack> {
  const [p1, p4, p6, prev, ages] = await Promise.all(FILES.map((f) => orphaBlock(f, code)));
  if (!p1) throw new Error(`ORPHA:${code} is not in Orphanet's list`);
  const name = all(p1, /<Name lang="en">([^<]+)<\/Name>/g)[0];
  const synonyms = all(p1, /<Synonym lang="en">([^<]+)<\/Synonym>/g);
  const sources: Source[] = [];
  const add = (kind: Source["kind"], label: string, url: string, text: string) => { if (text.length > 80 && !sources.some((s) => s.url === url)) sources.push({ id: `S${sources.length + 1}`, kind, label, url, text }); };

  const signs = [...p4.matchAll(/<HPOTerm>([^<]+)<\/HPOTerm>[\s\S]*?<HPOFrequency[^>]*>\s*<Name lang="en">([^<]+)</g)].map((m) => `${decode(m[1])}: ${decode(m[2])}.`);
  const spread = [...prev.matchAll(/<PrevalenceType[^>]*>\s*<Name lang="en">([^<]+)<[\s\S]*?<PrevalenceClass[^>]*>\s*<Name lang="en">([^<]+)<[\s\S]*?<PrevalenceGeographic[^>]*>\s*<Name lang="en">([^<]+)</g)].map((m) => `${m[1]}, ${m[3]}: ${m[2]}.`);
  // A field Orphanet leaves empty is left out, never written as "none": it lists no gene for NF1 at the disease's own
  // number, and "Genes: none listed" in a source would let a page say so.
  const genes = [...p6.matchAll(/<Symbol>([^<]+)<\/Symbol>/g)].map((m) => m[1]);
  const onset = all(ages, /<AverageAgeOfOnset id[^>]*>\s*<Name lang="en">([^<]+)</g), inherit = all(ages, /<TypeOfInheritance id[^>]*>\s*<Name lang="en">([^<]+)</g);
  add("orphanet", `Orphanet ORPHA:${code}`, `https://www.orpha.net/en/disease/detail/${code}`, [
    `${name}. ORPHA:${code}.${synonyms.length ? ` Also called: ${synonyms.join("; ")}.` : ""}`,
    genes.length ? `Genes: ${genes.join(", ")}.` : "", onset.length ? `Age of onset: ${onset.join(", ")}.` : "", inherit.length ? `Inheritance: ${inherit.join(", ")}.` : "",
    spread.length ? `How common: ${[...new Set(spread)].join(" ")}` : "", signs.length ? `Signs and how often they occur: ${signs.join(" ")}` : "",
  ].filter(Boolean).join("\n"));

  const T = `(${[name, ...synonyms.filter((s) => s.length > 6)].slice(0, 5).map((s) => `TITLE:"${s}"`).join(" OR ")})`;
  const guide = await epmc(`${T} AND (TITLE:guideline OR TITLE:guidelines OR TITLE:consensus OR TITLE:recommendations OR TITLE:management)`, 8);
  const reviews = await epmc(`${T} AND PUB_TYPE:Review AND PUB_YEAR:[2016 TO 2030]`, 10);
  const recent = await epmc(`${T} AND (PUB_TYPE:"Randomized Controlled Trial" OR PUB_TYPE:"Clinical Trial" OR TITLE:registry OR TITLE:"natural history" OR TITLE:cohort OR TITLE:"quality of life" OR TITLE:pregnancy)`, 14);
  let full = 0;
  for (const [kind, hits] of [["guideline", guide], ["review", reviews], ["study", recent]] as const) for (const h of hits) {
    const label = `${h.authorString?.split(" ")[0] ?? "Authors"} ${h.pubYear}: ${plain(h.title).replace(/\.$/, "")}`;
    let text = plain(h.abstractText ?? "");
    // Full text where it is open, for the few papers that say how to care for someone.
    if (kind !== "study" && full < 4 && h.pmcid && h.isOpenAccess === "Y") {
      const x = await get(`https://www.ebi.ac.uk/europepmc/webservices/rest/${h.pmcid}/fullTextXML`);
      if (x) { const body = /<body>([\s\S]*?)<\/body>/.exec(await x.text())?.[1]; if (body) { text += "\n" + plain(body.replace(/<xref[^>]*>[\s\S]*?<\/xref>/g, "")).slice(0, 55_000); full++; } }
    }
    add(kind, label, h.doi ? `https://doi.org/${h.doi}` : `https://pubmed.ncbi.nlm.nih.gov/${h.pmid}/`, text);
  }
  const ct = await get(`https://clinicaltrials.gov/api/v2/studies?${new URLSearchParams({ "query.cond": `"${name}"`, "filter.overallStatus": "RECRUITING,NOT_YET_RECRUITING,ACTIVE_NOT_RECRUITING", pageSize: "25" })}`);
  for (const s of ct ? (await ct.json()).studies : []) {
    const p = s.protocolSection, nct = p.identificationModule.nctId, terms = [name, ...synonyms].map((x) => x.toLowerCase());
    // The registry matches loosely: "CLOVES" also finds clove oil. Keep a study that names the disease as its condition.
    if (!(p.conditionsModule?.conditions ?? []).some((c: string) => terms.some((t) => t.length > 4 && c.toLowerCase().includes(t)))) continue;
    add("trial", `${nct}: ${p.identificationModule.briefTitle}`, `https://clinicaltrials.gov/study/${nct}`, `${p.identificationModule.briefTitle}. Status: ${p.statusModule.overallStatus}. Phase: ${p.designModule?.phases?.join("/") ?? "not a drug trial"}. Tests: ${(p.armsInterventionsModule?.interventions ?? []).map((i: { name: string }) => i.name).join(", ")}. Ages: ${p.eligibilityModule?.minimumAge ?? "any"} to ${p.eligibilityModule?.maximumAge ?? "any"}. ${plain(p.descriptionModule?.briefSummary ?? "").slice(0, 900)}`);
  }
  // A label may say "Friedreich's ataxia" where Orphanet says "Friedreich ataxia". Only an eponym followed by a common
  // noun takes the possessive: "Von's Hippel-Lindau disease" wasted a search and crowded out a real synonym.
  const [first, ...rest] = name.split(" ");
  const eponym = /^[A-Z][a-z]+$/.test(first) && /^[a-z]/.test(rest[0] ?? "");
  const forms = [...new Set([name, ...(eponym ? [`${first}'s ${rest.join(" ")}`] : []), ...synonyms.filter((x) => x.length >= 4)])].slice(0, 8);
  const seen = new Set<string>();
  type Label = { set_id: string; openfda?: { generic_name?: string[]; brand_name?: string[] }; spl_product_data_elements?: string[] } & Record<string, unknown>;
  const label = (l: Label) => {
    // Newer labels can arrive with no openfda block: Gomekli's did, and was listed as "medicine", which the pipeline's
    // missing-medicine check skips. The product line still starts with the name ("Gomekli mirdametinib MIRDAMETINIB ...").
    const product = l.spl_product_data_elements?.[0]?.split(" ") ?? [];
    const brand = l.openfda?.brand_name?.[0] ?? product[0];
    // One label per medicine: imatinib alone has dozens of generic labels with the same wording.
    const key = (l.openfda?.generic_name?.[0] ?? product[1] ?? brand ?? l.set_id).toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    add("label", `FDA label: ${brand ?? "medicine"}`, `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${l.set_id}`, plain(["indications_and_usage", "warnings_and_cautions", "adverse_reactions", "use_in_specific_populations"].map((k) => ((l[k] as string[] | undefined) ?? []).join(" ").slice(0, 3500)).join("\n")));
  };
  for (const id of labels) {
    const r = await get(`https://api.fda.gov/drug/label.json?${new URLSearchParams({ search: `set_id:"${id}"`, limit: "1" })}`);
    const l = r ? (await r.json()).results?.[0] : undefined;
    if (!l) throw new Error(`the FDA label ${id} named for this disease could not be read`);
    label(l);
  }
  for (const f of forms) {
    const fda = await get(`https://api.fda.gov/drug/label.json?${new URLSearchParams({ search: `indications_and_usage:"${f}"`, limit: "10" })}`);
    for (const l of fda ? (await fda.json()).results : []) label(l);
  }

  const pack: Pack = { orpha: code, slug: slugOf(name), name, synonyms, gathered: new Date().toISOString().slice(0, 10), sources };
  mkdirSync(join(CACHE, pack.slug), { recursive: true });
  writeFileSync(join(CACHE, pack.slug, "pack.json"), JSON.stringify(pack, null, 1));
  return pack;
}
