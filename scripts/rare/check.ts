/**
 * Step 3: the check no model can talk its way past. A claim stays only if every quotation is in the source it names,
 * word for word, and every number in the claim is in one of them. Plain code, no model.
 */
import type { Pack } from "./gather";

export type Evidence = { src: string; quote: string };
export type Claim = { text: string; evidence: Evidence[] };
export type Verdict = { ok: true } | { ok: false; why: string };

/**
 * Spacing, case, dashes and quotation marks differ between a page and a copy of it; words and figures may not. The
 * Lancet prints 1.57 as 1·57, the same figure: read as 1 and 57, it cost achondroplasia its approved medicine. Labels
 * set "alpha 1 -antitrypsin" with a space before the hyphen, which is spacing too.
 * Taking the reference links out of an article leaves their empty brackets, "[]" or "[,]", which nobody quotes.
 */
export const norm = (s: string) => s.normalize("NFKC").replace(/(\d)[·∙⋅](?=\d)/g, "$1.").toLowerCase().replace(/[‐-―−]/g, "-").replace(/[‘’“”"'`]/g, "").replace(/\[[\s,;-]*\]|\([\s,;]*\)/g, " ").replace(/\s+/g, " ").replace(/ ?- ?/g, "-").replace(/ ([,.;:)%])/g, "$1").trim();

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
/**
 * The figures a passage spells out. Abstracts open "Forty-four patients", and read only as far as twelve that lost a
 * trial of 44 people from its own page (20 December 2026). "One hundred and five" is left alone, not read as 1 and 5.
 */
export const spelled = (quote: string) => {
  const out: string[] = [], words = norm(quote).split(/[^a-z]+/), big = /^(hundred|thousand|million|billion)s?$/;
  for (let i = 0; i < words.length; i++) {
    const ten = TENS.indexOf(words[i]), unit = WORDS.indexOf(words[i]);
    if (ten < 0 && unit < 0) continue;
    const after = ten < 0 ? -1 : WORDS.indexOf(words[i + 1]), joined = after > 0 && after < 10;
    const start = i;
    if (joined) i++;
    if (big.test(words[i + 1] ?? "") || big.test(words[start - 1] ?? "") || words[start - 1] === "and" && big.test(words[start - 2] ?? "")) continue;
    out.push(String(ten < 0 ? unit : (ten + 2) * 10 + (joined ? after : 0)));
  }
  return out;
};
/** "10,000" and Orphanet's "10 000" are one figure: read as 10 and 0, the second cost pages how common a disease is. */
const numbers = (s: string) => new Set([...norm(s).replace(/(\d),(?=\d{3}\b)/g, "$1").replace(/(?<![\d.,])\d{1,3}(?: \d{3})+(?![\d.,]*\d)/g, (n) => n.replaceAll(" ", "")).matchAll(/\d+(?:\.\d+)?/g)].map((m) => String(Number(m[0]))));

/**
 * Fewer than four words support nothing, except a whole line of Orphanet's record ("Inheritance: Autosomal recessive."),
 * which says all it has to: 50 claims, most about inheritance, were lost to this. Chinese is counted by character.
 */
export const tooShort = ({ src, quote }: Evidence, pack: Pack) =>
  quote.replace(/\p{Script=Han}/gu, " x ").trim().split(/\s+/).length < 4
  && !(pack.sources.find((x) => x.id === src)?.kind === "orphanet" && /^[A-Z][A-Za-z ]+: [^:]+\.$/.test(quote.trim()));

/** The disease's own names taken out, so the 21 in "trisomy 21" is not read as a figure somebody has to quote. */
export const unnamed = (text: string, pack: Pack) => [pack.name, ...pack.synonyms].filter((n) => /\d/.test(n) && n.length > 4)
  .reduce((t, n) => t.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "it"), text);

/**
 * True when twelve words or more in a row are the source's own. The quotation is kept beside the claim; the claim itself
 * has to be ours, in words a family can follow. An open model copied in 474 of 1,562 claims where Claude had in 154 of
 * 28,697 (19 December 2026).
 */
export const copied = (c: Claim, run = 12) => {
  const words = (s: string) => norm(s).split(/[^\p{L}\p{N}.%]+/u).map((w) => w.replace(/\.$/, "")).filter(Boolean);
  const mine = words(c.text);
  return c.evidence.some(({ quote }) => {
    const theirs = ` ${words(quote).join(" ")} `;
    for (let i = 0; i + run <= mine.length; i++) if (theirs.includes(` ${mine.slice(i, i + run).join(" ")} `)) return true;
    return false;
  });
};

/** Abbreviations a family would have to look up: "SSc-ILD", "PVR", but not "MRI", nor one spelled out beside it, "(PVR)". */
export const shorthand = (text: string) => [...new Set(text.match(/\b[A-Z][A-Za-z]*[A-Z][A-Za-z]*\b/g) ?? [])]
  .filter((w) => w.length <= 6 && (w.match(/[A-Z]/g) ?? []).length >= 2 && !/^(DNA|RNA|FDA|MRI|CT|ECG|EKG|HIV|AIDS|UK|US|USA|EU|NHS|IQ|ICU|AB|II|III|IV|VI{0,3}|IX|XI{0,3}|XX|XY|Mc[A-Z]\w*)$/.test(w) && !text.includes(`(${w})`));

export function check(c: Claim, pack: Pack): Verdict {
  if (!c.evidence.length) return { ok: false, why: "no quotation" };
  const have = new Set<string>();
  for (const { src, quote } of c.evidence) {
    const s = pack.sources.find((x) => x.id === src);
    if (!s) return { ok: false, why: `no source ${src}` };
    if (tooShort({ src, quote }, pack)) return { ok: false, why: "a quotation is too short to support anything" };
    if (!norm(s.text).includes(norm(quote))) return { ok: false, why: `this quotation is not in ${src}, word for word: ${quote.slice(0, 120)}` };
    for (const n of numbers(quote)) have.add(n);
    for (const n of spelled(quote)) have.add(n);
  }
  // A name carries its own numbers ("FOXP3", "NCT0123"); only free-standing figures in the claim have to be quoted.
  // "0-6 months" is how a writer puts "the first 6 months": the nought that opens a range is not a figure of its own.
  const missing = [...numbers(c.text.replace(/\b[A-Za-z]+-?\d+[A-Za-z0-9]*\b/g, "").replace(/(?<![\d.,])0(?= ?(?:[-–]|to) ?\d)/g, ""))].filter((n) => !have.has(n));
  return missing.length ? { ok: false, why: `no quotation contains ${missing.join(", ")}` } : { ok: true };
}
