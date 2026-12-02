import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsImportResolvedMappingSchema,
  type ActWebApiModelsImportResolvedMapping,
} from "./act-web-api-models-import-resolved-mapping.js";
import {
  actWebApiModelsImportWebImportFieldSchema,
  type ActWebApiModelsImportWebImportField,
} from "./act-web-api-models-import-web-import-field.js";

export type ActWebApiModelsImportMappingData = {
  /** List of fields valid for mapping */
  targetFields?: ActWebApiModelsImportWebImportField[];
  /** Fields mappings */
  mappings?: ActWebApiModelsImportResolvedMapping[];
  /** Define if all headers are unique */
  uniqueHeaders?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsImportMappingDataSchema: Schema<ActWebApiModelsImportMappingData> =
  s.object<ActWebApiModelsImportMappingData>(
    {
      targetFields: s.optional(s.array(s.lazy(() => actWebApiModelsImportWebImportFieldSchema))),
      mappings: s.optional(s.array(s.lazy(() => actWebApiModelsImportResolvedMappingSchema))),
      uniqueHeaders: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
