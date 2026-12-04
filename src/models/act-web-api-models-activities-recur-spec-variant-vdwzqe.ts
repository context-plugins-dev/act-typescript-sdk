import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsActivitiesRecurDaySchema,
  type ActWebApiModelsActivitiesRecurDay,
} from "./act-web-api-models-activities-recur-day.js";
import { recurTypeSchema, type RecurType } from "./recur-type.js";

/** The recurrence pattern for the activity. */
export type ActWebApiModelsActivitiesRecurSpecVariantVdwzqe = {
  /** Specifying the starting time for a given day. */
  seriesStart?: Date;
  /** Specifying the day of a recurrence. */
  day?: ActWebApiModelsActivitiesRecurDay;
  /** Specifying the ending time for a given day. */
  seriesEnd?: Date;
  /**
   * Flag denoting whether an end date has been specified for the pattern. Note: If false, the
   * following defaults are used: For Daily and Weekly: 2 years beyond the start date For Monthly
   * and Yearly: June 6, 2073.
   */
  isEndless?: boolean;
  /** Represents the specific month for certain recurrence patterns */
  month?: number;
  /** Represents how often for the recurrence patterns */
  frequency?: number;
  /**
   * Represents a unit of time used to separate recurences (i.e. Daily, Weekly, Monthly, Yearly).
   */
  recurType?: RecurType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema: Schema<ActWebApiModelsActivitiesRecurSpecVariantVdwzqe> =
  s.object<ActWebApiModelsActivitiesRecurSpecVariantVdwzqe>(
    {
      seriesStart: s.optional(s.dateTime()),
      day: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurDaySchema)),
      seriesEnd: s.optional(s.dateTime()),
      isEndless: s.optional(s.boolean()),
      month: s.optional(s.int()),
      frequency: s.optional(s.int()),
      recurType: s.optional(s.lazy(() => recurTypeSchema)),
    },
    { additionalProperties: s.json() },
  );
