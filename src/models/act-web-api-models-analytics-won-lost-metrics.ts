import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes opportunity wins vs losses. */
export type ActWebApiModelsAnalyticsWonLostMetrics = {
  status?: string;
  revenue?: number;
  count?: number;
  revenuePercent?: number;
  countPercent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsWonLostMetricsSchema: Schema<ActWebApiModelsAnalyticsWonLostMetrics> =
  s.object<ActWebApiModelsAnalyticsWonLostMetrics>(
    {
      status: s.optional(s.string()),
      revenue: s.optional(s.float64()),
      count: s.optional(s.int()),
      revenuePercent: s.optional(s.int()),
      countPercent: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
