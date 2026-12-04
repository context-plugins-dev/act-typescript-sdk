import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The feature set of which this feature is a part. */
export type ActWebApiModelsUsersFeatureSetActWebApiModelsUsersFeature = {
  /** A unique identifier for the featureSet. */
  id?: string;
  /** The static name of a featureSet (for lookup purposes). */
  name?: string;
  /** The display name of a featureSet. */
  alias?: string;
  /** The display description of a featureSet. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersFeatureSetActWebApiModelsUsersFeatureSchema: Schema<ActWebApiModelsUsersFeatureSetActWebApiModelsUsersFeature> =
  s.object<ActWebApiModelsUsersFeatureSetActWebApiModelsUsersFeature>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      alias: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
