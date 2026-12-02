import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Sales revenue or revenues is income received from selling goods or services over a period of
 * time.
 */
export type ActWebApiModelsAnalyticsForecastByProduct = {
  /** Unique identifier for the product. */
  productId?: string;
  /** Defines a unique name for the product. */
  productName?: string;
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

export const actWebApiModelsAnalyticsForecastByProductSchema: Schema<ActWebApiModelsAnalyticsForecastByProduct> =
  s.object<ActWebApiModelsAnalyticsForecastByProduct>(
    {
      productId: s.optional(s.string()),
      productName: s.optional(s.string()),
      totalValue: s.optional(s.float64()),
      weightedValue: s.optional(s.float64()),
      oppCount: s.optional(s.int()),
      totalValuePercent: s.optional(s.float64()),
      weightedValuePercent: s.optional(s.float64()),
      countPercent: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
