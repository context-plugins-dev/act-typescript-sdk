import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Sales revenue or revenues is income received from selling goods or services over a period of
 * time.
 */
export type ActWebApiModelsAnalyticsPeriodicRevenueAndCost = {
  /** The name of a specific time interval. */
  timePeriod?: string;
  alternateText?: string;
  /**
   * The income generated from sale of goods or services, or any other use of capital or assets,
   * associated with the main operations of an organization before any costs or expenses are
   * deducted.
   */
  revenue?: number;
  /** An amount that has to be paid or given up in order to get something. */
  cost?: number;
  /** Total count of opportunity produces assicated with the revenue. */
  oppCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsPeriodicRevenueAndCostSchema: Schema<ActWebApiModelsAnalyticsPeriodicRevenueAndCost> =
  s.object<ActWebApiModelsAnalyticsPeriodicRevenueAndCost>(
    {
      timePeriod: s.optional(s.string()),
      alternateText: s.optional(s.string()),
      revenue: s.optional(s.float64()),
      cost: s.optional(s.float64()),
      oppCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
