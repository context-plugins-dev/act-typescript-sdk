import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Describe activity type fields preferences. */
export type ActWebApiModelsPreferencesTaskTypeDropDownFieldPreferences = {
  /** Field type. */
  code?: string;
  /** Display drop-down to this field. */
  value?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsPreferencesTaskTypeDropDownFieldPreferencesSchema: Schema<ActWebApiModelsPreferencesTaskTypeDropDownFieldPreferences> =
  s.object<ActWebApiModelsPreferencesTaskTypeDropDownFieldPreferences>(
    {
      code: s.optional(s.string()),
      value: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
