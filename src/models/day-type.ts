import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describing the day-portion of the recurrence pattern. */
export const DayType = {
  None: "None",
  Numbered: "Numbered",
  Named: "Named",
  Typed: "Typed",
} as const;
export type DayType = (typeof DayType)[keyof typeof DayType] | (string & {});

export const dayTypeSchema: EnumSchema<DayType> = s.enumOf<DayType>(DayType);
