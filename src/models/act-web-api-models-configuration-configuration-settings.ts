import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** This class defines a generic view settings. */
export type ActWebApiModelsConfigurationConfigurationSettings = {
  /** The unique identifier (id) the user. */
  userId?: string;
  /** The configuration schema definitions file (XML|Json) */
  settingsDefinition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsConfigurationConfigurationSettingsSchema: Schema<ActWebApiModelsConfigurationConfigurationSettings> =
  s.object<ActWebApiModelsConfigurationConfigurationSettings>(
    {
      userId: s.optional(s.string()),
      settingsDefinition: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
