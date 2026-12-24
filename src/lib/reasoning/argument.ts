/**
 * The claim vocabulary, under the path the claims data imports from.
 *
 * In Jason Laster's pull request #571 this module is the argument graph itself: it grades claims, binds them to
 * publication results and compares options. That engine calls the patient-safety gates (src/lib/reasoning/reasoner.ts
 * and decision.ts import patient-safety.ts), which wait for clinician review, so it is not here yet. Until it comes,
 * this file carries only the schema exports that #571's argument.ts also makes, so the claims data can be checked
 * against them. When the engine arrives it replaces this file; every export below is one it keeps.
 */
export * from "./argument-schema";
export { INFERENCES } from "./inferences";
export { INTERVENTION_KINDS, InterventionItemSchema, InterventionSchema, interventionDrugs, interventionKey, interventionKind, type InterventionItem } from "./intervention";
