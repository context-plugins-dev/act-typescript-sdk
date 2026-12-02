import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Represents a value item for a PickList object. */
export type ActWebApiModelsMetaDataPicklistsDropDownPickListItem = {
  /** Gets the unique identifier of the PickListItem object. */
  id?: string;
  /** Gets or sets the value of the PickListItem object. */
  value?: string;
  /** Gets the description of the picklist item. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema: Schema<ActWebApiModelsMetaDataPicklistsDropDownPickListItem> =
  s.object<ActWebApiModelsMetaDataPicklistsDropDownPickListItem>(
    {
      id: s.optional(s.string()),
      value: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
