import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Sales revenue or revenues is income received from selling goods or services over a period of
 * time.
 */
export type ActWebApiModelsAnalyticsForecastByRep = {
  /** The name of the sales rep. */
  salesRep?: string;
  /** Unique identifier for the user. */
  userId?: string;
  /** The total product amount. */
  totalValue?: number;
  weightedValue?: number;
  oppCount?: number;
  totalValuePercent?: number;
  weightedValuePercent?: number;
  countPercent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsForecastByRepSchema: Schema<ActWebApiModelsAnalyticsForecastByRep> =
  s.object<ActWebApiModelsAnalyticsForecastByRep>(
    {
      salesRep: s.optional(s.string()),
      userId: s.optional(s.string()),
      totalValue: s.optional(s.float64()),
      weightedValue: s.optional(s.float64()),
      oppCount: s.optional(s.int()),
      totalValuePercent: s.optional(s.float64()),
      weightedValuePercent: s.optional(s.float64()),
      countPercent: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
