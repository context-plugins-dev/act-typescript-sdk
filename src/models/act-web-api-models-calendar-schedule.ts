import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsCalendarScheduledItemsSchema,
  type ActWebApiModelsCalendarScheduledItems,
} from "./act-web-api-models-calendar-scheduled-items.js";

export type ActWebApiModelsCalendarSchedule = {
  date?: string;
  total?: number;
  totalActivities?: number;
  totalHistories?: number;
  items?: ActWebApiModelsCalendarScheduledItems[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsCalendarScheduleSchema: Schema<ActWebApiModelsCalendarSchedule> =
  s.object<ActWebApiModelsCalendarSchedule>(
    {
      date: s.optional(s.string()),
      total: s.optional(s.int()),
      totalActivities: s.optional(s.int()),
      totalHistories: s.optional(s.int()),
      items: s.optional(s.array(s.lazy(() => actWebApiModelsCalendarScheduledItemsSchema))),
    },
    { additionalProperties: s.json() },
  );
