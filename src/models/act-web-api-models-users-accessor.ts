import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeActWebApiModelsUsersAccessorSchema,
  type TypeActWebApiModelsUsersAccessor,
} from "./type-act-web-api-models-users-accessor.js";

/** The user/team that is granted access. */
export type ActWebApiModelsUsersAccessor = {
  /** Unique identifier for the accessor/user id */
  id?: string;
  /** The type of accessor (User = 1 or Team = 2) */
  type?: TypeActWebApiModelsUsersAccessor;
  /** The name of the accessor */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersAccessorSchema: Schema<ActWebApiModelsUsersAccessor> =
  s.object<ActWebApiModelsUsersAccessor>(
    {
      id: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeActWebApiModelsUsersAccessorSchema)),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
