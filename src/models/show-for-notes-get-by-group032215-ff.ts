import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ShowForNotesGetByGroup032215Ff = {
  All: "All",
  Group: "Group",
  GroupContact: "GroupContact",
} as const;
export type ShowForNotesGetByGroup032215Ff =
  | (typeof ShowForNotesGetByGroup032215Ff)[keyof typeof ShowForNotesGetByGroup032215Ff]
  | (string & {});

export const showForNotesGetByGroup032215FfSchema: EnumSchema<ShowForNotesGetByGroup032215Ff> =
  s.enumOf<ShowForNotesGetByGroup032215Ff>(ShowForNotesGetByGroup032215Ff);
