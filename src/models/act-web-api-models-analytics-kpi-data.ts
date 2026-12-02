import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsKpiData = {
  label?: string;
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsKpiDataSchema: Schema<ActWebApiModelsAnalyticsKpiData> =
  s.object<ActWebApiModelsAnalyticsKpiData>(
    {
      label: s.optional(s.string()),
      value: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
