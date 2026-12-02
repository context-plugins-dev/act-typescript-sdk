import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The description of the process. */
export const StatusActWebApiGroupsApi = {
  None: "None",
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusActWebApiGroupsApi =
  | (typeof StatusActWebApiGroupsApi)[keyof typeof StatusActWebApiGroupsApi]
  | (string & {});

export const statusActWebApiGroupsApiSchema: EnumSchema<StatusActWebApiGroupsApi> =
  s.enumOf<StatusActWebApiGroupsApi>(StatusActWebApiGroupsApi);
