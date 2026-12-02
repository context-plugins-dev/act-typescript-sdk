import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Represents a unit of time used to separate recurences (i.e. Daily, Weekly, Monthly, Yearly). */
export const RecurType = {
  None: "None",
  Daily: "Daily",
  Weekly: "Weekly",
  Monthly: "Monthly",
  Yearly: "Yearly",
} as const;
export type RecurType = (typeof RecurType)[keyof typeof RecurType] | (string & {});

export const recurTypeSchema: EnumSchema<RecurType> = s.enumOf<RecurType>(RecurType);
