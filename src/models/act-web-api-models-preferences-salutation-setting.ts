import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Salutation type input model. */
export type ActWebApiModelsPreferencesSalutationSetting = {
  code?: string;
  value?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsPreferencesSalutationSettingSchema: Schema<ActWebApiModelsPreferencesSalutationSetting> =
  s.object<ActWebApiModelsPreferencesSalutationSetting>(
    {
      code: s.optional(s.string()),
      value: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
