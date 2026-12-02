import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsImportWebImportField = {
  /** Field name */
  name?: string;
  /** Display name */
  display?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsImportWebImportFieldSchema: Schema<ActWebApiModelsImportWebImportField> =
  s.object<ActWebApiModelsImportWebImportField>(
    {
      name: s.optional(s.string()),
      display: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
