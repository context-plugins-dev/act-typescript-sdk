import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsPreferencesNameAffixSetting = {
  /** Affix type identifier. */
  id?: string;
  /** Affix typ name. */
  name?: string;
  /** List of affix values. */
  items?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsPreferencesNameAffixSettingSchema: Schema<ActWebApiModelsPreferencesNameAffixSetting> =
  s.object<ActWebApiModelsPreferencesNameAffixSetting>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      items: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
