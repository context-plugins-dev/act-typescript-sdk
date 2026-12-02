import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes recurrence in relative terms for certain recurrence patterns (i.e. First, Third, Last)
 * .
 */
export const Ordinal = {
  None: "None",
  First: "First",
  Second: "Second",
  Third: "Third",
  Fourth: "Fourth",
  Last: "Last",
} as const;
export type Ordinal = (typeof Ordinal)[keyof typeof Ordinal] | (string & {});

export const ordinalSchema: EnumSchema<Ordinal> = s.enumOf<Ordinal>(Ordinal);
