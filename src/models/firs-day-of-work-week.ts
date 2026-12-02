import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FirsDayOfWorkWeek = {
  Sunday: "Sunday",
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
} as const;
export type FirsDayOfWorkWeek = (typeof FirsDayOfWorkWeek)[keyof typeof FirsDayOfWorkWeek] | (string & {});

export const firsDayOfWorkWeekSchema: EnumSchema<FirsDayOfWorkWeek> =
  s.enumOf<FirsDayOfWorkWeek>(FirsDayOfWorkWeek);
