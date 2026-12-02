import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsUsersCurrencySettings = {
  symbol?: string;
  decimalSeparator?: string;
  groupSeparator?: string;
  symbolPosition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersCurrencySettingsSchema: Schema<ActWebApiModelsUsersCurrencySettings> =
  s.object<ActWebApiModelsUsersCurrencySettings>(
    {
      symbol: s.optional(s.string()),
      decimalSeparator: s.optional(s.string()),
      groupSeparator: s.optional(s.string()),
      symbolPosition: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
