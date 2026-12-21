/**
 * Small, plain-code clean-ups applied to a rare-disease page before anyone reads it: by the pipeline as it writes a page,
 * and again by scripts/rare/publish-box.ts before a page checked on the open model goes to the site.
 */

/** Words that make a "watch" line a real caution, whatever else it says. */
const RISK = /\b(risk|caution|avoid|monitor|infection|bleed|harm|pain|relapse|recur|toxic|side[- ]effects?|adverse|allerg|pregnan|death|fatal|serious|but|however)\w*/i;

/**
 * True when a "watch" line names no risk. Ritlecitinib's read "well tolerated" and tofersen's that "the sources" gave none
 * (20 December 2026); ciprofloxacin's "more expensive than doxycycline" and haloperidol's "less effective than clozapine"
 * compare treatments rather than warn (21 December 2026).
 */
export const noRisk = (w: string) => /\b(sources?|passages?)\b/i.test(w)
  || /\b(well[- ]tolerated|safe|no (serious )?(side effects|adverse|complications)|no patient (had|experienced)|without (side effects|complications)|less effective|more effective|(more )?expensive|costly|cheaper|only worked|worked in some)\b/i.test(w) && !RISK.test(w);

/** "None specified" was printed as what to watch for (aplasia cutis congenita, 20 December 2026). */
export const placeholder = (w: string) => /^\W*(none|n\/?a|not (specified|stated|given|reported)|none (specified|stated|given|reported)|no (risks?|limits?) (specified|stated|given|reported))\W*$/i.test(w);

type Page = { treatments: Array<{ watch: string }>; urgent: Array<{ sign: string; text: string }> };

/**
 * Clears watch lines that warn of nothing, and drops urgent signs with no sign named: congenital diaphragmatic hernia's
 * read only "The birth is planned for after 39 weeks" (21 December 2026). Returns what it changed.
 */
export function tidy(p: Page): string[] {
  const did: string[] = [];
  for (const t of p.treatments) if (t.watch && (noRisk(t.watch) || placeholder(t.watch))) { did.push(`watch cleared: ${t.watch}`); t.watch = ""; }
  const kept = p.urgent.filter((u) => u.sign.trim().length > 2);
  if (kept.length < p.urgent.length) did.push(`${p.urgent.length - kept.length} urgent sign(s) with no sign dropped`);
  p.urgent.splice(0, p.urgent.length, ...kept);
  return did;
}
