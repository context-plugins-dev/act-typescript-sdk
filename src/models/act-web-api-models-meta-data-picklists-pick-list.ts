import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsMetaDataPicklistsColumnBindingsSchema,
  type ActWebApiModelsMetaDataPicklistsColumnBindings,
} from "./act-web-api-models-meta-data-picklists-column-bindings.js";

/** Represents a typed list of custom values in the application database. */
export type ActWebApiModelsMetaDataPicklistsPickList = {
  /** Gets the unique identifier of the PickList object. */
  id?: string;
  /** Gets or sets the name of the PickList. */
  name?: string;
  recordType?: string;
  /** Gets or sets the description of the PickList. */
  description?: string;
  /** Gets the creation date of the PickList object. */
  created?: Date;
  /** Gets the edit date of the PickList object. */
  edited?: Date;
  fields?: ActWebApiModelsMetaDataPicklistsColumnBindings[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataPicklistsPickListSchema: Schema<ActWebApiModelsMetaDataPicklistsPickList> =
  s.object<ActWebApiModelsMetaDataPicklistsPickList>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      recordType: s.optional(s.string()),
      description: s.optional(s.string()),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      fields: s.optional(s.array(s.lazy(() => actWebApiModelsMetaDataPicklistsColumnBindingsSchema))),
    },
    { additionalProperties: s.json() },
  );
