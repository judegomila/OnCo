import { z } from "zod";
import {
  ClaimSchema, CohortSchema, ConsumerSchema, DecisionModelSchema, DefeaterSchema, ModelInputSchema, ResultBindingSchema, SliceSchema,
  type DecisionModel,
} from "@/lib/reasoning/schemas";
import { her2Residual } from "./her2-residual";
import { hrPositiveCdk46 } from "./hr-positive-cdk46";
import { tnbcResidual } from "./tnbc-residual";

/**
 * The claims behind each decision area, one folder per area, brought in from Jason Laster's pull request #571 one area
 * at a time. Each area exports its claims, the defeaters raised against them, the typed bindings of the publication
 * results they cite, the patient groups those results count, and the decision models that rest on them.
 *
 * This is the schema-only form of #571's registry. It checks every area against the schemas and gathers the records,
 * and it builds no graph of them: the engine that grades claims calls the patient-safety gates, which wait for
 * clinician review. Nothing under src/app or src/components reads this file. src/data/reasoning/registry.test.ts holds
 * the areas to the rules that can be checked without the engine.
 *
 * An area comes in with only its own folder's claims. The claims that #571's later article-ingestion rounds added to
 * each area live in shared pool files and are not here yet.
 */
const rawSlices = [
  ["tnbc-residual", tnbcResidual],
  ["her2-residual", her2Residual],
  ["hr-positive-cdk46", hrPositiveCdk46],
] as const;

// An area holds no field the schema does not know.
for (const [name, slice] of rawSlices) {
  const parsed = SliceSchema.safeParse(slice);
  if (!parsed.success) throw new Error(`Decision area ${name}: ${parsed.error.message}`);
}
export const namedSlices = rawSlices;
const slices = rawSlices.map(([, slice]) => slice);

/** Each area by its folder name, with the decision models it holds, in registry order. */
export const reasoningSlices: readonly { slice: string; decisionIds: readonly string[] }[] =
  rawSlices.map(([slice, s]) => ({ slice, decisionIds: s.decisions.map(d => d.id) }));

export const argumentData = {
  claims: z.array(ClaimSchema).parse(slices.flatMap(s => s.claims)),
  defeaters: z.array(DefeaterSchema).parse(slices.flatMap(s => s.defeaters)),
  bindings: z.array(ResultBindingSchema).parse(slices.flatMap(s => s.bindings)),
  cohorts: z.array(CohortSchema).parse(slices.flatMap(s => s.cohorts)),
  consumers: z.array(ConsumerSchema).parse(slices.flatMap(s => s.consumers)),
  inputs: z.array(ModelInputSchema).parse(slices.flatMap(s => s.inputs)),
};

export const decisionModels: DecisionModel[] = z.array(DecisionModelSchema).parse(slices.flatMap(s => s.decisions));
