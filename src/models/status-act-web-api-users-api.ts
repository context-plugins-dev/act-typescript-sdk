import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusActWebApiUsersApi = {
  Active: "Active",
  Inactive: "Inactive",
  Deleted: "Deleted",
} as const;
export type StatusActWebApiUsersApi =
  | (typeof StatusActWebApiUsersApi)[keyof typeof StatusActWebApiUsersApi]
  | (string & {});

export const statusActWebApiUsersApiSchema: EnumSchema<StatusActWebApiUsersApi> =
  s.enumOf<StatusActWebApiUsersApi>(StatusActWebApiUsersApi);
