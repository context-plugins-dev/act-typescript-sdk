import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsSalesByRep = {
  salesRep?: string;
  revenue?: number;
  oppCount?: number;
  revenuePercent?: number;
  countPercent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsSalesByRepSchema: Schema<ActWebApiModelsAnalyticsSalesByRep> =
  s.object<ActWebApiModelsAnalyticsSalesByRep>(
    {
      salesRep: s.optional(s.string()),
      revenue: s.optional(s.float64()),
      oppCount: s.optional(s.int()),
      revenuePercent: s.optional(s.int()),
      countPercent: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
