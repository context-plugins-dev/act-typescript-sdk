import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsAnalyticsEmailActionSchema,
  type ActWebApiModelsAnalyticsEmailAction,
} from "./act-web-api-models-analytics-email-action.js";

/** Describes historical e-marketing information. */
export type ActWebApiModelsAnalyticsEmarketingHistory = {
  /** Gets the total number of e-marketing emails sent. */
  sends?: number;
  /** Describes information about e-marketing email actions */
  emailActions?: ActWebApiModelsAnalyticsEmailAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsEmarketingHistorySchema: Schema<ActWebApiModelsAnalyticsEmarketingHistory> =
  s.object<ActWebApiModelsAnalyticsEmarketingHistory>(
    {
      sends: s.optional(s.int()),
      emailActions: s.optional(s.array(s.lazy(() => actWebApiModelsAnalyticsEmailActionSchema))),
    },
    { additionalProperties: s.json() },
  );
