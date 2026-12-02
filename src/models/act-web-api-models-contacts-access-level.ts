import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsUsersAccessorSchema,
  type ActWebApiModelsUsersAccessor,
} from "./act-web-api-models-users-accessor.js";
import { typeSchema, type Type } from "./type.js";

export type ActWebApiModelsContactsAccessLevel = {
  /** Defines the entity's access level. */
  type?: Type;
  /** The accessors that have been selected for limited access. */
  accessors?: ActWebApiModelsUsersAccessor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsContactsAccessLevelSchema: Schema<ActWebApiModelsContactsAccessLevel> =
  s.object<ActWebApiModelsContactsAccessLevel>(
    {
      type: s.optional(s.lazy(() => typeSchema)),
      accessors: s.optional(s.array(s.lazy(() => actWebApiModelsUsersAccessorSchema))),
    },
    { additionalProperties: s.json() },
  );
