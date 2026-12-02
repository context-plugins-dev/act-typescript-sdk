import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsMetaDataPicklistsColumnBindings = {
  id?: string;
  name?: string;
  isLimitToList?: boolean;
  isMultiSelect?: boolean;
  isTypeAhead?: boolean;
  showDescription?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataPicklistsColumnBindingsSchema: Schema<ActWebApiModelsMetaDataPicklistsColumnBindings> =
  s.object<ActWebApiModelsMetaDataPicklistsColumnBindings>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      isLimitToList: s.optional(s.boolean()),
      isMultiSelect: s.optional(s.boolean()),
      isTypeAhead: s.optional(s.boolean()),
      showDescription: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
