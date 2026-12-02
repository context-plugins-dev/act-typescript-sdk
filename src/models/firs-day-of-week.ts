import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FirsDayOfWeek = {
  Sunday: "Sunday",
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
} as const;
export type FirsDayOfWeek = (typeof FirsDayOfWeek)[keyof typeof FirsDayOfWeek] | (string & {});

export const firsDayOfWeekSchema: EnumSchema<FirsDayOfWeek> = s.enumOf<FirsDayOfWeek>(FirsDayOfWeek);
