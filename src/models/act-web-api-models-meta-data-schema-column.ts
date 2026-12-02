import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsMetaDataSchemaPickListInfoSchema,
  type ActWebApiModelsMetaDataSchemaPickListInfo,
} from "./act-web-api-models-meta-data-schema-pick-list-info.js";

export type ActWebApiModelsMetaDataSchemaColumn = {
  id?: string;
  name?: string;
  columnName?: string;
  recordType?: string;
  aliasName?: string;
  columnType?: string;
  displayName?: string;
  tableName?: string;
  type?: string;
  dataType?: string;
  virtualId?: string;
  virtualType?: string;
  virtualObject?: string;
  virtualField?: string;
  length?: number;
  minimumLength?: number;
  precision?: number;
  scale?: number;
  minValue?: string;
  maxValue?: string;
  defaultValue?: string;
  fieldFormat?: string;
  /** Gets the database calculated field expression for the column. */
  formula?: string;
  /** Gets the database calculated field expression for the column. */
  calcDisplay?: string;
  isAllowBlank?: boolean;
  isCustom?: boolean;
  isDefinedField?: boolean;
  isDisplayed?: boolean;
  isNullable?: boolean;
  isPrimary?: boolean;
  isProtected?: boolean;
  /** Indicates this field to be readonly */
  isReadOnly?: boolean;
  isTracked?: boolean;
  isVirtual?: boolean;
  createDate?: Date;
  editDate?: Date;
  changeEvent?: string;
  enterEvent?: string;
  leaveEvent?: string;
  picklist?: ActWebApiModelsMetaDataSchemaPickListInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataSchemaColumnSchema: Schema<ActWebApiModelsMetaDataSchemaColumn> =
  s.object<ActWebApiModelsMetaDataSchemaColumn>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      columnName: s.optional(s.string()),
      recordType: s.optional(s.string()),
      aliasName: s.optional(s.string()),
      columnType: s.optional(s.string()),
      displayName: s.optional(s.string()),
      tableName: s.optional(s.string()),
      type: s.optional(s.string()),
      dataType: s.optional(s.string()),
      virtualId: s.optional(s.string()),
      virtualType: s.optional(s.string()),
      virtualObject: s.optional(s.string()),
      virtualField: s.optional(s.string()),
      length: s.optional(s.int()),
      minimumLength: s.optional(s.int()),
      precision: s.optional(s.int()),
      scale: s.optional(s.int()),
      minValue: s.optional(s.string()),
      maxValue: s.optional(s.string()),
      defaultValue: s.optional(s.string()),
      fieldFormat: s.optional(s.string()),
      formula: s.optional(s.string()),
      calcDisplay: s.optional(s.string()),
      isAllowBlank: s.optional(s.boolean()),
      isCustom: s.optional(s.boolean()),
      isDefinedField: s.optional(s.boolean()),
      isDisplayed: s.optional(s.boolean()),
      isNullable: s.optional(s.boolean()),
      isPrimary: s.optional(s.boolean()),
      isProtected: s.optional(s.boolean()),
      isReadOnly: s.optional(s.boolean()),
      isTracked: s.optional(s.boolean()),
      isVirtual: s.optional(s.boolean()),
      createDate: s.optional(s.dateTime()),
      editDate: s.optional(s.dateTime()),
      changeEvent: s.optional(s.string()),
      enterEvent: s.optional(s.string()),
      leaveEvent: s.optional(s.string()),
      picklist: s.optional(s.lazy(() => actWebApiModelsMetaDataSchemaPickListInfoSchema)),
    },
    { additionalProperties: s.json() },
  );
