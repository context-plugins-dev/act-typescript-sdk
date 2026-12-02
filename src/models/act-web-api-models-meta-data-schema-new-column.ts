import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsMetaDataSchemaAssignPicklist1Schema,
  type ActWebApiModelsMetaDataSchemaAssignPicklist1,
} from "./act-web-api-models-meta-data-schema-assign-picklist1.js";
import {
  actWebApiModelsMetaDataSchemaFieldBehavior2Schema,
  type ActWebApiModelsMetaDataSchemaFieldBehavior2,
} from "./act-web-api-models-meta-data-schema-field-behavior2.js";
import {
  type1ActWebApiMetadataInfoApiSchema,
  type Type1ActWebApiMetadataInfoApi,
} from "./type1-act-web-api-metadata-info-api.js";

export type ActWebApiModelsMetaDataSchemaNewColumn = {
  /** The database column alias or display name. */
  name: string;
  /** The Act! field data type. */
  type: Type1ActWebApiMetadataInfoApi;
  /** The size of the data type */
  length?: number;
  /** Precision is the number of digits in a number */
  precision?: number;
  /** Scale is the number of digits to the right of the decimal point in a number */
  scale?: number;
  /** The default value of the field if nothing is provided. */
  defaultValue?: string;
  /** Defines a specific format for this field. */
  fieldFormat?: string;
  /** Primary fields are copied when duplicating the record. */
  isPrimary?: boolean;
  /** Indicates that this field will be a required field or not */
  isAllowBlank?: boolean;
  /** Indicates that this field will track changes */
  isTracked?: boolean;
  /** Sets up a change event trigger. */
  changeEvent?: string;
  /** Sets up a change event trigger. */
  enterEvent?: string;
  /** Sets up a change event trigger. */
  leaveEvent?: string;
  /** Provides a drop-down list of the items avaiable for this column */
  picklist?: ActWebApiModelsMetaDataSchemaAssignPicklist1;
  /** Calculated Field */
  calculated?: ActWebApiModelsMetaDataSchemaFieldBehavior2;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataSchemaNewColumnSchema: Schema<ActWebApiModelsMetaDataSchemaNewColumn> =
  s.object<ActWebApiModelsMetaDataSchemaNewColumn>(
    {
      name: s.string(),
      type: type1ActWebApiMetadataInfoApiSchema,
      length: s.optional(s.int()),
      precision: s.optional(s.int()),
      scale: s.optional(s.int()),
      defaultValue: s.optional(s.string()),
      fieldFormat: s.optional(s.string()),
      isPrimary: s.optional(s.boolean()),
      isAllowBlank: s.optional(s.boolean()),
      isTracked: s.optional(s.boolean()),
      changeEvent: s.optional(s.string()),
      enterEvent: s.optional(s.string()),
      leaveEvent: s.optional(s.string()),
      picklist: s.optional(s.lazy(() => actWebApiModelsMetaDataSchemaAssignPicklist1Schema)),
      calculated: s.optional(s.lazy(() => actWebApiModelsMetaDataSchemaFieldBehavior2Schema)),
    },
    { additionalProperties: s.json() },
  );
