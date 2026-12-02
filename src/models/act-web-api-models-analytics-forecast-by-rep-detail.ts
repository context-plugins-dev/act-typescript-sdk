import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsForecastByRepDetail = {
  oppName?: string;
  repName?: string;
  probabilityPct?: number;
  status?: string;
  weightedValue?: number;
  estCloseDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsForecastByRepDetailSchema: Schema<ActWebApiModelsAnalyticsForecastByRepDetail> =
  s.object<ActWebApiModelsAnalyticsForecastByRepDetail>(
    {
      oppName: s.optional(s.string()),
      repName: s.optional(s.string()),
      probabilityPct: s.optional(s.int()),
      status: s.optional(s.string()),
      weightedValue: s.optional(s.float64()),
      estCloseDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
