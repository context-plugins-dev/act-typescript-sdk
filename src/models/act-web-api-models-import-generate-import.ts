import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsImportGenerateImport = {
  id?: string;
  preSignedUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsImportGenerateImportSchema: Schema<ActWebApiModelsImportGenerateImport> =
  s.object<ActWebApiModelsImportGenerateImport>(
    {
      id: s.optional(s.string()),
      preSignedUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
