import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsUserActivityCount = {
  userId?: string;
  userName?: string;
  activityCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsUserActivityCountSchema: Schema<ActWebApiModelsAnalyticsUserActivityCount> =
  s.object<ActWebApiModelsAnalyticsUserActivityCount>(
    {
      userId: s.optional(s.string()),
      userName: s.optional(s.string()),
      activityCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
