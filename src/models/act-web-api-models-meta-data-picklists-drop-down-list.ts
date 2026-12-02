import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema,
  type ActWebApiModelsMetaDataPicklistsDropDownPickListItem,
} from "./act-web-api-models-meta-data-picklists-drop-down-pick-list-item.js";

/** Represents a typed list of custom values in the application database. */
export type ActWebApiModelsMetaDataPicklistsDropDownList = {
  /** Gets the unique identifier of the PickList object. */
  id?: string;
  /** Gets or sets the name of the PickList. */
  name?: string;
  /** Gets or sets the name of the PickList. */
  type?: string;
  /** Indicates that the drop-down will allow editing. */
  isEditable?: boolean;
  /** Indicates that the drop-down will allow multiple item selection. */
  isAutoInsert?: boolean;
  /** Gets or sets the description of the PickList. */
  description?: string;
  /** Gets the creation date of the PickList object. */
  created?: Date;
  /** Gets the edit date of the PickList object. */
  edited?: Date;
  /** List of drop-down list items that are associated to this drop-down list. */
  items?: ActWebApiModelsMetaDataPicklistsDropDownPickListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataPicklistsDropDownListSchema: Schema<ActWebApiModelsMetaDataPicklistsDropDownList> =
  s.object<ActWebApiModelsMetaDataPicklistsDropDownList>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      type: s.optional(s.string()),
      isEditable: s.optional(s.boolean()),
      isAutoInsert: s.optional(s.boolean()),
      description: s.optional(s.string()),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      items: s.optional(s.array(s.lazy(() => actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema))),
    },
    { additionalProperties: s.json() },
  );
