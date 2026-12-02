import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Opportunity currently being worked. */
export type ActWebApiModelsAnalyticsPipelineOpportunity = {
  /** A unique identifier that represents an opportunity in the pipeline. */
  id?: string;
  /** The name of the opportunity */
  name?: string;
  /** The name of the contact. */
  contactName?: string;
  /** The name of the company */
  companyName?: string;
  /** A unique identifier that represents the stage of the opportunity. */
  stageId?: string;
  /** The name of the stage that the opportunity is in. */
  stageName?: string;
  /** The date the opportunity is expected to be closed. */
  estCloseDate?: Date;
  /** The total cost of the product or services. */
  totalValue?: number;
  /** The weight of the product. */
  weightedValue?: number;
  /** The number of contacts */
  contactCount?: number;
  /** Probability of successfully winning the sale */
  probabilityPct?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsPipelineOpportunitySchema: Schema<ActWebApiModelsAnalyticsPipelineOpportunity> =
  s.object<ActWebApiModelsAnalyticsPipelineOpportunity>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      contactName: s.optional(s.string()),
      companyName: s.optional(s.string()),
      stageId: s.optional(s.string()),
      stageName: s.optional(s.string()),
      estCloseDate: s.optional(s.dateTime()),
      totalValue: s.optional(s.float64()),
      weightedValue: s.optional(s.float64()),
      contactCount: s.optional(s.int()),
      probabilityPct: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
