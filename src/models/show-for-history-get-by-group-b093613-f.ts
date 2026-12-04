import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ShowForHistoryGetByGroupB093613F = {
  All: "All",
  Group: "Group",
  GroupContact: "GroupContact",
} as const;
export type ShowForHistoryGetByGroupB093613F =
  | (typeof ShowForHistoryGetByGroupB093613F)[keyof typeof ShowForHistoryGetByGroupB093613F]
  | (string & {});

export const showForHistoryGetByGroupB093613FSchema: EnumSchema<ShowForHistoryGetByGroupB093613F> =
  s.enumOf<ShowForHistoryGetByGroupB093613F>(ShowForHistoryGetByGroupB093613F);
