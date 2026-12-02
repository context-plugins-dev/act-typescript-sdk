import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { type1Schema, type Type1 } from "./type1.js";

/** The user/team that is granted access. */
export type ActWebApiModelsUsersAccessor = {
  /** Unique identifier for the accessor/user id */
  id?: string;
  /** The type of accessor (User = 1 or Team = 2) */
  type?: Type1;
  /** The name of the accessor */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersAccessorSchema: Schema<ActWebApiModelsUsersAccessor> =
  s.object<ActWebApiModelsUsersAccessor>(
    {
      id: s.optional(s.string()),
      type: s.optional(s.lazy(() => type1Schema)),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
