import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An group entity that displayed as a sub-child to a parent entity. */
export type ActWebApiModelsGroupsEmbeddedGroup = {
  /** Gets a unique identifier (id) for a given group. */
  id?: string;
  /** Gets the name of the group. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsGroupsEmbeddedGroupSchema: Schema<ActWebApiModelsGroupsEmbeddedGroup> =
  s.object<ActWebApiModelsGroupsEmbeddedGroup>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
