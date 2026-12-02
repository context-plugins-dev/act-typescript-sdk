import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsSalesByProduct = {
  productId?: string;
  productName?: string;
  revenue?: number;
  percent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsSalesByProductSchema: Schema<ActWebApiModelsAnalyticsSalesByProduct> =
  s.object<ActWebApiModelsAnalyticsSalesByProduct>(
    {
      productId: s.optional(s.string()),
      productName: s.optional(s.string()),
      revenue: s.optional(s.float64()),
      percent: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
