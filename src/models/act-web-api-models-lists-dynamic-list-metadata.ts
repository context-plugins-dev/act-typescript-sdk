import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsListsDynamicListMetadataFieldsSchema,
  type ActWebApiModelsListsDynamicListMetadataFields,
} from "./act-web-api-models-lists-dynamic-list-metadata-fields.js";

export type ActWebApiModelsListsDynamicListMetadata = {
  name?: string;
  type?: string;
  /** The defines all the fields that can be used to build a dynamic list. */
  fields?: ActWebApiModelsListsDynamicListMetadataFields[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsListsDynamicListMetadataSchema: Schema<ActWebApiModelsListsDynamicListMetadata> =
  s.object<ActWebApiModelsListsDynamicListMetadata>(
    {
      name: s.optional(s.string()),
      type: s.optional(s.string()),
      fields: s.optional(s.array(s.lazy(() => actWebApiModelsListsDynamicListMetadataFieldsSchema))),
    },
    { additionalProperties: s.json() },
  );
