import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describes information about e-marketing email actions */
export type ActWebApiModelsAnalyticsEmailAction = {
  /** Gets the e-marketing action. */
  action?: string;
  /** Gets the total number of actions related to the number of e-marketing emails sent. */
  count?: number;
  /** Gets the percentage of actions to sent e-marketing emails. */
  percent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsEmailActionSchema: Schema<ActWebApiModelsAnalyticsEmailAction> =
  s.object<ActWebApiModelsAnalyticsEmailAction>(
    {
      action: s.optional(s.string()),
      count: s.optional(s.int()),
      percent: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
