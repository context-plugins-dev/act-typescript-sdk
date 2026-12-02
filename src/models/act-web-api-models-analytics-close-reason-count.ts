import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Totals the number of closed reasons. */
export type ActWebApiModelsAnalyticsCloseReasonCount = {
  reason?: string;
  count?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsCloseReasonCountSchema: Schema<ActWebApiModelsAnalyticsCloseReasonCount> =
  s.object<ActWebApiModelsAnalyticsCloseReasonCount>(
    {
      reason: s.optional(s.string()),
      count: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
