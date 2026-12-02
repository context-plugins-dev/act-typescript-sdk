import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes information about the average time an opportunity is in a stage. */
export type ActWebApiModelsAnalyticsTimeInStage = {
  /** Unique identifier for the stage. */
  stageId?: string;
  /** The name of the stage. */
  stageName?: string;
  /** The average time in stage (days). */
  avgDays?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsTimeInStageSchema: Schema<ActWebApiModelsAnalyticsTimeInStage> =
  s.object<ActWebApiModelsAnalyticsTimeInStage>(
    {
      stageId: s.optional(s.string()),
      stageName: s.optional(s.string()),
      avgDays: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
