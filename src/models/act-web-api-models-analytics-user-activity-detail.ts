import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsUserActivityDetail = {
  activityId?: string;
  regarding?: string;
  startTime?: Date;
  type?: string;
  userName?: string;
  contactName?: string;
  location?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsUserActivityDetailSchema: Schema<ActWebApiModelsAnalyticsUserActivityDetail> =
  s.object<ActWebApiModelsAnalyticsUserActivityDetail>(
    {
      activityId: s.optional(s.string()),
      regarding: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      type: s.optional(s.string()),
      userName: s.optional(s.string()),
      contactName: s.optional(s.string()),
      location: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
