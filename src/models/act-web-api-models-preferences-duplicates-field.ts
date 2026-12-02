import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Allowed for index field info. */
export type ActWebApiModelsPreferencesDuplicatesField = {
  /** Field column name */
  columnName?: string;
  /** Field display name */
  displayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsPreferencesDuplicatesFieldSchema: Schema<ActWebApiModelsPreferencesDuplicatesField> =
  s.object<ActWebApiModelsPreferencesDuplicatesField>(
    {
      columnName: s.optional(s.string()),
      displayName: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
