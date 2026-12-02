import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Assign group request model. */
export type ActWebApiModelsGroupsGroupListRequest = {
  /** List of group identifiers. */
  groups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsGroupsGroupListRequestSchema: Schema<ActWebApiModelsGroupsGroupListRequest> =
  s.object<ActWebApiModelsGroupsGroupListRequest>(
    {
      groups: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
