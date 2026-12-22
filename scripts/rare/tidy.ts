/**
 * Small, plain-code clean-ups applied to a rare-disease page before anyone reads it: by the pipeline as it writes a page,
 * and again by scripts/rare/publish-box.ts before a page checked on the open model goes to the site.
 */

/** Words that make a "watch" line a real caution, whatever else it says. */
const RISK = /\b(risk|caution|avoid|injur|damag|liver|kidney|heart|reaction|monitor|infection|bleed|harm|pain|relapse|recur|toxic|side[- ]effects?|adverse|allerg|pregnan|death|fatal|serious|but|however)\w*/i;

/**
 * True when a "watch" line names no risk. Ritlecitinib's read "well tolerated" and tofersen's that "the sources" gave none
 * (20 December 2026); ciprofloxacin's "more expensive than doxycycline" and haloperidol's "less effective than clozapine"
 * compare treatments rather than warn (21 December 2026).
 */
export const noRisk = (w: string) => /\b(sources?|passages?)\b/i.test(w)
  || /\b(well[- ]tolerated|safe|no (serious )?(side effects|adverse|complications)|no patient (had|experienced)|without (side effects|complications)|less effective|more effective|(more )?expensive|costly|cheaper|only worked|worked in some|not yet (known|proven)|still (being tested|in (a |an |early |late )?(trials?|stud(y|ies)|pilot))|(the )?study was small|small study)\b/i.test(w) && !RISK.test(w);

/** "None specified" was printed as what to watch for (aplasia cutis congenita, 20 December 2026). */
export const placeholder = (w: string) => /^\W*(none|n\/?a|not (specified|stated|given|reported)|none (specified|stated|given|reported)|no (risks?|limits?) (specified|stated|given|reported))\W*$/i.test(w);

type Page = {
  treatments: Array<{ name: string; text?: string; use?: string; watch: string; evidence?: Array<{ src: string; quote: string }> }>;
  urgent: Array<{ sign: string; text: string }>;
  sources?: Record<string, { label: string; kind: string }>;
  tldr?: { text: string };
};

/** Letters that differ between two words (Levenshtein distance). */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/** A label for a contrast dye or other diagnostic agent: it is used to look, not to treat. */
const DIAGNOSTIC = /\b(contrast (agent|medium|media)|radiopaque|arteriograph\w*|angiograph\w*|angiocardiograph\w*|urograph\w*|myelograph\w*|computed tomography|diagnostic (agent|imaging|use))\b/i;

/**
 * Clears watch lines that warn of nothing, and drops urgent signs with no sign named: congenital diaphragmatic hernia's
 * read only "The birth is planned for after 39 weeks" (21 December 2026). Returns what it changed.
 */
export function tidy(p: Page): string[] {
  const did: string[] = [];
  for (const t of p.treatments) if (t.watch && (noRisk(t.watch) || placeholder(t.watch))) { did.push(`watch cleared: ${t.watch}`); t.watch = ""; }
  // Omnipaque, an X-ray contrast dye, was listed as a treatment for Buerger disease from its own label (21 December 2026).
  const labelOnly = (t: Page["treatments"][number]) => !!p.sources && !!t.evidence?.length && t.evidence.every((e) => p.sources![e.src]?.kind === "label");
  const looks = p.treatments.filter((t) => labelOnly(t) && t.evidence!.some((e) => DIAGNOSTIC.test(e.quote)) && !t.evidence!.some((e) => /\btreat/i.test(e.quote)));
  for (const t of looks) did.push(`dropped a diagnostic agent listed as a treatment: ${t.name}`);
  p.treatments.splice(0, p.treatments.length, ...p.treatments.filter((t) => !looks.includes(t)));
  // "Gammapard Liquid" was printed for GAMMAGARD Liquid, the label it cites (21 December 2026): a name a letter or two off
  // its own label's brand is a misspelling of it.
  for (const t of p.treatments) {
    if (!labelOnly(t)) continue;
    const brand = p.sources![t.evidence![0].src].label.replace(/^FDA label:\s*/i, "");
    const [n, b] = [t.name.split(/[\s(]/)[0].toLowerCase(), brand.split(/\s/)[0].toLowerCase()];
    if (n !== b && n.length > 4 && distance(n, b) <= 2) {
      did.push(`name corrected to its label: ${t.name} -> ${brand}`);
      // The misspelt word, wherever the page repeats it, becomes the label's.
      const wrong = new RegExp(`\\b${t.name.split(/[\s(]/)[0]}\\b`, "gi");
      const right = brand.split(/\s/)[0];
      t.name = brand;
      const words = t as { text?: string; use?: string; watch: string };
      if (words.text) words.text = words.text.replace(wrong, right);
      if (words.use) words.use = words.use.replace(wrong, right);
      words.watch = words.watch.replace(wrong, right);
    }
  }
  // Diuretics and calcium channel blockers were listed for polycystic kidney disease "In use", with nothing said of what
  // for, from passages warning they may harm (21 December 2026). A treatment nobody can say the use of is not one.
  const aimless = p.treatments.filter((t) => t.use !== undefined && !t.use.trim());
  for (const t of aimless) did.push(`dropped a treatment with no use given: ${t.name}`);
  p.treatments.splice(0, p.treatments.length, ...p.treatments.filter((t) => !aimless.includes(t)));
  // Isosulfan blue (chylous ascites), a rapid antigen test (plague) and exome sequencing (hydrops fetalis) were listed as
  // treatments whose only stated use was diagnosis (22 December 2026). Only a use that is nothing but diagnosis counts:
  // "for newly diagnosed disease" and "to remove the lump and confirm the diagnosis" are treatments.
  const tests = p.treatments.filter((t) => /^\s*(diagnos(is|tic)( aid)?( of [\w\s-]+)?|to confirm the diagnosis\b[^,;]*)\s*\.?\s*$/i.test(t.use ?? ""));
  for (const t of tests) did.push(`dropped a test listed as a treatment: ${t.name}`);
  p.treatments.splice(0, p.treatments.length, ...p.treatments.filter((t) => !tests.includes(t)));
  // A source's title is shown as its label. House style has no em or en dashes in rendered text, and a title is a
  // label rather than a quotation, so a dash between numbers reads "to" and any other a colon: "Chronic Q fever
  // diagnosis— consensus guideline" and "Human heterotaxy syndrome – from molecular genetics" (22 December 2026).
  for (const s of Object.values(p.sources ?? {})) {
    const label = s.label.replace(/(\d)\s*[–—]\s*(\d)/g, "$1 to $2").replace(/\s*[–—]\s*/g, ": ");
    if (label !== s.label) { did.push(`dash taken out of a source title: ${s.label}`); s.label = label; }
  }
  // The short summary is shown where a few lines fit, and is held to 400 characters. Fontan-associated liver disease's
  // ran to 442 (22 December 2026); whole sentences are kept from the start, so nothing is cut mid-sentence.
  if (p.tldr && p.tldr.text.length > 400) {
    const sentences = p.tldr.text.match(/[^.!?]+[.!?]+(\s+|$)/g) ?? [];
    let text = "";
    for (const x of sentences) { if ((text + x).trim().length > 400) break; text += x; }
    if (text.trim()) { did.push(`short summary cut to its first ${text.trim().length} characters`); p.tldr.text = text.trim(); }
  }
  const kept = p.urgent.filter((u) => u.sign.trim().length > 2);
  if (kept.length < p.urgent.length) did.push(`${p.urgent.length - kept.length} urgent sign(s) with no sign dropped`);
  p.urgent.splice(0, p.urgent.length, ...kept);
  return did;
}
