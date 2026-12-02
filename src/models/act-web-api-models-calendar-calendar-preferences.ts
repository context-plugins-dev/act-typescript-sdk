import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { firsDayOfWeekSchema, type FirsDayOfWeek } from "./firs-day-of-week.js";
import { firsDayOfWorkWeekSchema, type FirsDayOfWorkWeek } from "./firs-day-of-work-week.js";

export type ActWebApiModelsCalendarCalendarPreferences = {
  firsDayOfWorkWeek?: FirsDayOfWorkWeek;
  numberOfWorkWeekDays?: number;
  startTime?: Date;
  endTme?: Date;
  dailyCalendarIncrement?: number;
  workWeekCalendarIncrement?: number;
  firsDayOfWeek?: FirsDayOfWeek;
  firstWeekOfYearMonth?: number;
  firstWeekOfYearDay?: number;
  calendarShowOn?: string;
  enablePopupsFor?: string;
  activityDurationBanner?: number;
  displayEvents?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsCalendarCalendarPreferencesSchema: Schema<ActWebApiModelsCalendarCalendarPreferences> =
  s.object<ActWebApiModelsCalendarCalendarPreferences>(
    {
      firsDayOfWorkWeek: s.optional(s.lazy(() => firsDayOfWorkWeekSchema)),
      numberOfWorkWeekDays: s.optional(s.int()),
      startTime: s.optional(s.dateTime()),
      endTme: s.optional(s.dateTime()),
      dailyCalendarIncrement: s.optional(s.int()),
      workWeekCalendarIncrement: s.optional(s.int()),
      firsDayOfWeek: s.optional(s.lazy(() => firsDayOfWeekSchema)),
      firstWeekOfYearMonth: s.optional(s.int()),
      firstWeekOfYearDay: s.optional(s.int()),
      calendarShowOn: s.optional(s.string()),
      enablePopupsFor: s.optional(s.string()),
      activityDurationBanner: s.optional(s.int()),
      displayEvents: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
