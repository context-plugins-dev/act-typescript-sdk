import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** User preferences. */
export type ActWebApiModelsUsersPreference = {
  /** A base64 representation of the unique identifier (name). */
  id?: string;
  /** A unique identifier (key) for this preference. */
  name?: string;
  /** The preference setting. */
  value?: Record<string, unknown>;
  isAdmin?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersPreferenceSchema: Schema<ActWebApiModelsUsersPreference> =
  s.object<ActWebApiModelsUsersPreference>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      value: s.optional(s.record(s.string(), s.unknown())),
      isAdmin: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
