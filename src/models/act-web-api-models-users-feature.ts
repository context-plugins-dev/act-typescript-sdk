import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsUsersFeatureSet2Schema,
  type ActWebApiModelsUsersFeatureSet2,
} from "./act-web-api-models-users-feature-set2.js";
import { typeActWebApiUsersApiSchema, type TypeActWebApiUsersApi } from "./type-act-web-api-users-api.js";

export type ActWebApiModelsUsersFeature = {
  /** A unique identifier for the user's permission. */
  id?: string;
  /** The static name of a feature (for lookup purposes). */
  name?: string;
  /** The display name of a feature. */
  alias?: string;
  /** The display description of a feature. */
  description?: string;
  /** Indicates whether the feature is currently allowed. */
  isAllowed?: boolean;
  /** Gets or sets the feature type of the feature. */
  type?: TypeActWebApiUsersApi;
  /** The feature set of which this feature is a part. */
  category?: ActWebApiModelsUsersFeatureSet2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersFeatureSchema: Schema<ActWebApiModelsUsersFeature> =
  s.object<ActWebApiModelsUsersFeature>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      alias: s.optional(s.string()),
      description: s.optional(s.string()),
      isAllowed: s.optional(s.boolean()),
      type: s.optional(s.lazy(() => typeActWebApiUsersApiSchema)),
      category: s.optional(s.lazy(() => actWebApiModelsUsersFeatureSet2Schema)),
    },
    { additionalProperties: s.json() },
  );
