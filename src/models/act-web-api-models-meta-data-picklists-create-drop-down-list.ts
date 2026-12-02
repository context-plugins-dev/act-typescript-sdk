import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema,
  type ActWebApiModelsMetaDataPicklistsDropDownPickListItem,
} from "./act-web-api-models-meta-data-picklists-drop-down-pick-list-item.js";
import {
  typeActWebApiMetadataInfoApiSchema,
  type TypeActWebApiMetadataInfoApi,
} from "./type-act-web-api-metadata-info-api.js";

/** Represents a typed list of custom values in the application database. */
export type ActWebApiModelsMetaDataPicklistsCreateDropDownList = {
  /** Gets or sets the name of the PickList. */
  name: string;
  /** The picklist data type. */
  type: TypeActWebApiMetadataInfoApi;
  /** Gets or sets the description of the PickList. */
  description?: string;
  /** Defines if the picklist is editable. */
  isEditable?: boolean;
  /** Defines if the picklist can create new items. */
  isAutoInsert?: boolean;
  /** Picklist Items */
  items?: ActWebApiModelsMetaDataPicklistsDropDownPickListItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataPicklistsCreateDropDownListSchema: Schema<ActWebApiModelsMetaDataPicklistsCreateDropDownList> =
  s.object<ActWebApiModelsMetaDataPicklistsCreateDropDownList>(
    {
      name: s.string(),
      type: typeActWebApiMetadataInfoApiSchema,
      description: s.optional(s.string()),
      isEditable: s.optional(s.boolean()),
      isAutoInsert: s.optional(s.boolean()),
      items: s.optional(s.array(s.lazy(() => actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema))),
    },
    { additionalProperties: s.json() },
  );
