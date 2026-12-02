import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** This class defines a generic view definitions. */
export type ActWebApiModelsConfigurationConfigurationDefinition = {
  /** The unique identifier (id) for the user. */
  userId?: string;
  /** The configuration schema definitions file (XML|Json) */
  definition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsConfigurationConfigurationDefinitionSchema: Schema<ActWebApiModelsConfigurationConfigurationDefinition> =
  s.object<ActWebApiModelsConfigurationConfigurationDefinition>(
    {
      userId: s.optional(s.string()),
      definition: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
