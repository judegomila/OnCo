/**
 * Unpublished drafts of rare-disease pages (owner, 19 December 2026: "give me that data in the site format so i can see it
 * on the site, just put on a hidden url for now"). Drafted by an open model on the owner's own GPU, then checked claim by
 * claim by a program and by Claude, as every published page is. Shown only at /rare/box/. Rewritten by
 * scripts/rare/batch.ts.
 */
import type { Generated } from "../generated";
import anaplasticGanglioglioma from "./anaplastic-ganglioglioma.json";
import cockayneSyndrome from "./cockayne-syndrome.json";
import congenitalFactorXiDeficiency from "./congenital-factor-xi-deficiency.json";
import peritonealInclusionCyst from "./peritoneal-inclusion-cyst.json";
import severeHereditaryThrombophiliaDueToCongenitalProteinCDeficiency from "./severe-hereditary-thrombophilia-due-to-congenital-protein-c-deficiency.json";
import solitaryBoneCyst from "./solitary-bone-cyst.json";

export const BOX: Generated[] = [anaplasticGanglioglioma, cockayneSyndrome, congenitalFactorXiDeficiency, peritonealInclusionCyst, severeHereditaryThrombophiliaDueToCongenitalProteinCDeficiency, solitaryBoneCyst];
