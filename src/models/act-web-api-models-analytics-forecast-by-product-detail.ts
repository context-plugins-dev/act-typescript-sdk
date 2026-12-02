import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsForecastByProductDetail = {
  oppName?: string;
  productName?: string;
  probabilityPct?: number;
  status?: string;
  productWeightedValue?: number;
  estCloseDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsForecastByProductDetailSchema: Schema<ActWebApiModelsAnalyticsForecastByProductDetail> =
  s.object<ActWebApiModelsAnalyticsForecastByProductDetail>(
    {
      oppName: s.optional(s.string()),
      productName: s.optional(s.string()),
      probabilityPct: s.optional(s.int()),
      status: s.optional(s.string()),
      productWeightedValue: s.optional(s.float64()),
      estCloseDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
