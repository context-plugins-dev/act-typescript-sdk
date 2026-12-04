import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ShowForDocumentsGetByGroupEe07Fd6E = {
  All: "All",
  Group: "Group",
  GroupContact: "GroupContact",
} as const;
export type ShowForDocumentsGetByGroupEe07Fd6E =
  | (typeof ShowForDocumentsGetByGroupEe07Fd6E)[keyof typeof ShowForDocumentsGetByGroupEe07Fd6E]
  | (string & {});

export const showForDocumentsGetByGroupEe07Fd6ESchema: EnumSchema<ShowForDocumentsGetByGroupEe07Fd6E> =
  s.enumOf<ShowForDocumentsGetByGroupEe07Fd6E>(ShowForDocumentsGetByGroupEe07Fd6E);
