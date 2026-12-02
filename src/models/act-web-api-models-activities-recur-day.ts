import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dayTypeSchema, type DayType } from "./day-type.js";
import { daysOfWeekSchema, type DaysOfWeek } from "./days-of-week.js";
import { ordinalSchema, type Ordinal } from "./ordinal.js";
import { typedDaySchema, type TypedDay } from "./typed-day.js";

/** Specifying the day of a recurrence. */
export type ActWebApiModelsActivitiesRecurDay = {
  /** An integer representation of the day of the week portion of a recurrence pattern. */
  dayAsInt?: number;
  /** Representation of the day of the week portion of a recurrence pattern. */
  daysOfWeek?: DaysOfWeek[];
  /**
   * Describing the TypedDay (Day, WeekDay or Weekend Day) for the recurrence pattern when DayType
   * is "Typed".
   */
  typedDay?: TypedDay;
  /** Describing the day-portion of the recurrence pattern. */
  dayType?: DayType;
  /**
   * Describes recurrence in relative terms for certain recurrence patterns (i.e. First, Third,
   * Last) .
   */
  ordinal?: Ordinal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsActivitiesRecurDaySchema: Schema<ActWebApiModelsActivitiesRecurDay> =
  s.object<ActWebApiModelsActivitiesRecurDay>(
    {
      dayAsInt: s.optional(s.int()),
      daysOfWeek: s.optional(s.array(s.lazy(() => daysOfWeekSchema))),
      typedDay: s.optional(s.lazy(() => typedDaySchema)),
      dayType: s.optional(s.lazy(() => dayTypeSchema)),
      ordinal: s.optional(s.lazy(() => ordinalSchema)),
    },
    { additionalProperties: s.json() },
  );
