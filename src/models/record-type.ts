import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RecordType = {
  Activity: "Activity",
  History: "History",
} as const;
export type RecordType = (typeof RecordType)[keyof typeof RecordType] | (string & {});

export const recordTypeSchema: EnumSchema<RecordType> = s.enumOf<RecordType>(RecordType);
