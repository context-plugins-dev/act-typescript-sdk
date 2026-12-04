import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The dropdown list that is assigned to the column. */
export type ActWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFields = {
  /** The name of the dropdown list. */
  name?: string;
  /** If values can be added outside of what is defined in the list. */
  isEditable?: boolean;
  /** The value items of the dropdown list. */
  items?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFieldsSchema: Schema<ActWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFields> =
  s.object<ActWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFields>(
    {
      name: s.optional(s.string()),
      isEditable: s.optional(s.boolean()),
      items: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
