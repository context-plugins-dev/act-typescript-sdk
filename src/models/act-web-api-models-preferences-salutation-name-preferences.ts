import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsPreferencesNameAffixSettingSchema,
  type ActWebApiModelsPreferencesNameAffixSetting,
} from "./act-web-api-models-preferences-name-affix-setting.js";
import {
  actWebApiModelsPreferencesSalutationSettingSchema,
  type ActWebApiModelsPreferencesSalutationSetting,
} from "./act-web-api-models-preferences-salutation-setting.js";

export type ActWebApiModelsPreferencesSalutationNamePreferences = {
  /** List of affix types and values. */
  nameAffixSettings?: ActWebApiModelsPreferencesNameAffixSetting[];
  /** List of salutation types. */
  salutationSettings?: ActWebApiModelsPreferencesSalutationSetting[];
  autoShowDialog?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsPreferencesSalutationNamePreferencesSchema: Schema<ActWebApiModelsPreferencesSalutationNamePreferences> =
  s.object<ActWebApiModelsPreferencesSalutationNamePreferences>(
    {
      nameAffixSettings: s.optional(s.array(s.lazy(() => actWebApiModelsPreferencesNameAffixSettingSchema))),
      salutationSettings: s.optional(
        s.array(s.lazy(() => actWebApiModelsPreferencesSalutationSettingSchema)),
      ),
      autoShowDialog: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
