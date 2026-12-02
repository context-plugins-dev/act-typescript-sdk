import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsImportWebImportFieldSchema,
  type ActWebApiModelsImportWebImportField,
} from "./act-web-api-models-import-web-import-field.js";

export type ActWebApiModelsImportResolvedMapping = {
  sourceField?: ActWebApiModelsImportWebImportField;
  targetField?: ActWebApiModelsImportWebImportField;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsImportResolvedMappingSchema: Schema<ActWebApiModelsImportResolvedMapping> =
  s.object<ActWebApiModelsImportResolvedMapping>(
    {
      sourceField: s.optional(s.lazy(() => actWebApiModelsImportWebImportFieldSchema)),
      targetField: s.optional(s.lazy(() => actWebApiModelsImportWebImportFieldSchema)),
    },
    { additionalProperties: s.json() },
  );
