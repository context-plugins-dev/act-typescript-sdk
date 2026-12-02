import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Result of contacts import */
export type ActWebApiModelsImportImportResult = {
  /** Define if import completed */
  isReady?: boolean;
  /** Define if import was successful */
  success?: boolean;
  /** Error message if import went wrong */
  errorMessage?: string;
  /** Count of successfully added/merged records */
  successCount?: number;
  /** Count of failed records */
  failedCount?: number;
  failedErrors?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsImportImportResultSchema: Schema<ActWebApiModelsImportImportResult> =
  s.object<ActWebApiModelsImportImportResult>(
    {
      isReady: s.optional(s.boolean()),
      success: s.optional(s.boolean()),
      errorMessage: s.optional(s.string()),
      successCount: s.optional(s.int()),
      failedCount: s.optional(s.int()),
      failedErrors: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
