import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status1ActWebApiOpportunitiesApi = {
  None: "None",
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type Status1ActWebApiOpportunitiesApi =
  | (typeof Status1ActWebApiOpportunitiesApi)[keyof typeof Status1ActWebApiOpportunitiesApi]
  | (string & {});

export const status1ActWebApiOpportunitiesApiSchema: EnumSchema<Status1ActWebApiOpportunitiesApi> =
  s.enumOf<Status1ActWebApiOpportunitiesApi>(Status1ActWebApiOpportunitiesApi);
