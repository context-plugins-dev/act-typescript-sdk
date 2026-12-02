import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * This model describes actual revenue vs. potential revenue vs. projected (weighted) revenue for a
 * given time period. Projected values are available for future time periods and describe the
 * weighted total value of open activities. Potential is the total value of all active opportunities
 * for the time period
 */
export type ActWebApiModelsAnalyticsPeriodicActualAndPredictedRevenue = {
  /** The name of a specific time interval */
  timePeriod?: string;
  /** The actual revenue with the time period. */
  actual?: number;
  /** The total value of all active opportunities for the time period. */
  potential?: number;
  /** The projected weighted revenue for a given time period. */
  projected?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsPeriodicActualAndPredictedRevenueSchema: Schema<ActWebApiModelsAnalyticsPeriodicActualAndPredictedRevenue> =
  s.object<ActWebApiModelsAnalyticsPeriodicActualAndPredictedRevenue>(
    {
      timePeriod: s.optional(s.string()),
      actual: s.optional(s.float64()),
      potential: s.optional(s.float64()),
      projected: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
