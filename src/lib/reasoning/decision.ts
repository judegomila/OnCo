/**
 * The decision-model vocabulary, under the path the claims data imports from.
 *
 * In Jason Laster's pull request #571 this module also evaluates a decision for a patient, and that evaluation runs the
 * patient-safety gates (patient-safety.ts), which wait for clinician review. Until they are reviewed this file
 * carries only the schema exports that #571's decision.ts also makes; the evaluator replaces it later and keeps them.
 */
export * from "./decision-schema";
export { PriorLineSchema, type PriorLine } from "./intervention";
