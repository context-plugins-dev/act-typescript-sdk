import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recordTypeSchema, type RecordType } from "./record-type.js";

export type ActWebApiModelsCalendarScheduledItems = {
  id?: string;
  recordType?: RecordType;
  title?: string;
  duration?: number;
  durationDisplay?: string;
  startTime?: Date;
  endTime?: Date;
  details?: string;
  isPrivate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsCalendarScheduledItemsSchema: Schema<ActWebApiModelsCalendarScheduledItems> =
  s.object<ActWebApiModelsCalendarScheduledItems>(
    {
      id: s.optional(s.string()),
      recordType: s.optional(s.lazy(() => recordTypeSchema)),
      title: s.optional(s.string()),
      duration: s.optional(s.float64()),
      durationDisplay: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      details: s.optional(s.string()),
      isPrivate: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
