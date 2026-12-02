import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsUsersPermission = {
  /** The unique identitifer for a permission */
  id?: string;
  /** The display name of a feature. */
  alias?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersPermissionSchema: Schema<ActWebApiModelsUsersPermission> =
  s.object<ActWebApiModelsUsersPermission>(
    {
      id: s.optional(s.string()),
      alias: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
