import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This gets/sets the opportunity status (0 = Open, 1 = Won, 2 = Lost, or 3 = inactive). */
export const Status1 = {
  Open: "Open",
  Won: "Won",
  Lost: "Lost",
  Inactive: "Inactive",
} as const;
export type Status1 = (typeof Status1)[keyof typeof Status1] | (string & {});

export const status1Schema: EnumSchema<Status1> = s.enumOf<Status1>(Status1);
