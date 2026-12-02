import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsOpportunityStageCount = {
  /** A unique identifier that represents the stage of the opportunity. */
  stageId?: string;
  /** The name of the stage that the opportunity is in. */
  stageName?: string;
  /** The total cost of the product or services. */
  value?: number;
  /** Total number of opportunties in this stage. */
  count?: number;
  ordinal?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsOpportunityStageCountSchema: Schema<ActWebApiModelsAnalyticsOpportunityStageCount> =
  s.object<ActWebApiModelsAnalyticsOpportunityStageCount>(
    {
      stageId: s.optional(s.string()),
      stageName: s.optional(s.string()),
      value: s.optional(s.float64()),
      count: s.optional(s.int()),
      ordinal: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
