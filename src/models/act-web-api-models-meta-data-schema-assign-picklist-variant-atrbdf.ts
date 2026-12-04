import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Provides a drop-down list of the items avaiable for this column */
export type ActWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdf = {
  id?: string;
  name?: string;
  isLimitToList: boolean;
  isMultiSelect: boolean;
  isTypeAhead: boolean;
  showDescription: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdfSchema: Schema<ActWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdf> =
  s.object<ActWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdf>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      isLimitToList: s.boolean(),
      isMultiSelect: s.boolean(),
      isTypeAhead: s.boolean(),
      showDescription: s.boolean(),
    },
    { additionalProperties: s.json() },
  );
