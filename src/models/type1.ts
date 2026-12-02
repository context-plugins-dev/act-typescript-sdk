import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of accessor (User = 1 or Team = 2) */
export const Type1 = {
  Unknown: "Unknown",
  User: "User",
  Team: "Team",
  Resource: "Resource",
} as const;
export type Type1 = (typeof Type1)[keyof typeof Type1] | (string & {});

export const type1Schema: EnumSchema<Type1> = s.enumOf<Type1>(Type1);
