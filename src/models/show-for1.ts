import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ShowFor1 = {
  All: "All",
  Group: "Group",
  GroupContact: "GroupContact",
} as const;
export type ShowFor1 = (typeof ShowFor1)[keyof typeof ShowFor1] | (string & {});

export const showFor1Schema: EnumSchema<ShowFor1> = s.enumOf<ShowFor1>(ShowFor1);
