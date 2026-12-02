import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ClearType = {
  Other: "OTHER",
  Completed: "COMPLETED",
  Notcompleted: "NOTCOMPLETED",
  Erased: "ERASED",
} as const;
export type ClearType = (typeof ClearType)[keyof typeof ClearType] | (string & {});

export const clearTypeSchema: EnumSchema<ClearType> = s.enumOf<ClearType>(ClearType);
