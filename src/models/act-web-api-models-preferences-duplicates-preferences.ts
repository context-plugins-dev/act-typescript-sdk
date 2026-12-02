import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Dup-checking preferences */
export type ActWebApiModelsPreferencesDuplicatesPreferences = {
  /** List of selected indexes */
  fields?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsPreferencesDuplicatesPreferencesSchema: Schema<ActWebApiModelsPreferencesDuplicatesPreferences> =
  s.object<ActWebApiModelsPreferencesDuplicatesPreferences>(
    {
      fields: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
