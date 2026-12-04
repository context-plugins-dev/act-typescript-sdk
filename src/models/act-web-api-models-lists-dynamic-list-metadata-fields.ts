import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFieldsSchema,
  type ActWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFields,
} from "./act-web-api-models-lists-dynamic-list-dropdown-act-web-api-models-lists-dynamic-list-metadata-fields.js";
import { dataTypeSchema, type DataType } from "./data-type.js";

export type ActWebApiModelsListsDynamicListMetadataFields = {
  /** Readable name of the field. */
  name?: string;
  /** The table/view where the data was found. */
  table?: string;
  /** The name of the column */
  column?: string;
  /** The criteria value will be represented by this datatype. */
  dataType?: DataType;
  /** The dropdown list that is assigned to the column. */
  list?: ActWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFields;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsListsDynamicListMetadataFieldsSchema: Schema<ActWebApiModelsListsDynamicListMetadataFields> =
  s.object<ActWebApiModelsListsDynamicListMetadataFields>(
    {
      name: s.optional(s.string()),
      table: s.optional(s.string()),
      column: s.optional(s.string()),
      dataType: s.optional(s.lazy(() => dataTypeSchema)),
      list: s.optional(
        s.lazy(() =>
          actWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFieldsSchema,
        ),
      ),
    },
    { additionalProperties: s.json() },
  );
