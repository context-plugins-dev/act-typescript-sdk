import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of accessor (User = 1 or Team = 2) */
export const TypeActWebApiModelsUsersAccessor = {
  Unknown: "Unknown",
  User: "User",
  Team: "Team",
  Resource: "Resource",
} as const;
export type TypeActWebApiModelsUsersAccessor =
  | (typeof TypeActWebApiModelsUsersAccessor)[keyof typeof TypeActWebApiModelsUsersAccessor]
  | (string & {});

export const typeActWebApiModelsUsersAccessorSchema: EnumSchema<TypeActWebApiModelsUsersAccessor> =
  s.enumOf<TypeActWebApiModelsUsersAccessor>(TypeActWebApiModelsUsersAccessor);
