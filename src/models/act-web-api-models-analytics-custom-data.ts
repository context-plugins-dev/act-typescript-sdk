import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsCustomData = {
  label?: string;
  value?: number;
  numbericFormat?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsCustomDataSchema: Schema<ActWebApiModelsAnalyticsCustomData> =
  s.object<ActWebApiModelsAnalyticsCustomData>(
    {
      label: s.optional(s.string()),
      value: s.optional(s.float64()),
      numbericFormat: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
