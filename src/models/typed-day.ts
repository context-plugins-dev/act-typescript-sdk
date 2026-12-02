import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describing the TypedDay (Day, WeekDay or Weekend Day) for the recurrence pattern when DayType is
 * "Typed".
 */
export const TypedDay = {
  None: "None",
  Day: "Day",
  Weekday: "Weekday",
  WeekendDay: "WeekendDay",
} as const;
export type TypedDay = (typeof TypedDay)[keyof typeof TypedDay] | (string & {});

export const typedDaySchema: EnumSchema<TypedDay> = s.enumOf<TypedDay>(TypedDay);
