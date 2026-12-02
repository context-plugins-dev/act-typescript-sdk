import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Gets or sets the feature type of the feature. */
export const TypeActWebApiUsersApi = {
  CreateEdit: "CreateEdit",
  DeleteMy: "DeleteMy",
  DeleteOther: "DeleteOther",
  ManagerOther: "ManagerOther",
  Other: "Other",
} as const;
export type TypeActWebApiUsersApi =
  | (typeof TypeActWebApiUsersApi)[keyof typeof TypeActWebApiUsersApi]
  | (string & {});

export const typeActWebApiUsersApiSchema: EnumSchema<TypeActWebApiUsersApi> =
  s.enumOf<TypeActWebApiUsersApi>(TypeActWebApiUsersApi);
