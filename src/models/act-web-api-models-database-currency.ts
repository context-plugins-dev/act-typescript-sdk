import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsDatabaseCurrency = {
  symbol?: string;
  description?: string;
  country?: string;
  code?: string;
  displayText?: string;
  decimalDigits?: number;
  decimalSeparator?: string;
  groupSeparator?: string;
  negativeSign?: string;
  percentSymbol?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsDatabaseCurrencySchema: Schema<ActWebApiModelsDatabaseCurrency> =
  s.object<ActWebApiModelsDatabaseCurrency>(
    {
      symbol: s.optional(s.string()),
      description: s.optional(s.string()),
      country: s.optional(s.string()),
      code: s.optional(s.string()),
      displayText: s.optional(s.string()),
      decimalDigits: s.optional(s.int()),
      decimalSeparator: s.optional(s.string()),
      groupSeparator: s.optional(s.string()),
      negativeSign: s.optional(s.string()),
      percentSymbol: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
