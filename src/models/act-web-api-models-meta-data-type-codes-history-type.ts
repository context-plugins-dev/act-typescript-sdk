import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsMetaDataTypeCodesHistoryType = {
  id?: number;
  name?: string;
  activityTypeId?: string;
  activityTypeName?: string;
  description?: string;
  isActive?: boolean;
  isCustom?: boolean;
  isDefault?: boolean;
  isUserRecordable?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataTypeCodesHistoryTypeSchema: Schema<ActWebApiModelsMetaDataTypeCodesHistoryType> =
  s.object<ActWebApiModelsMetaDataTypeCodesHistoryType>(
    {
      id: s.optional(s.int()),
      name: s.optional(s.string()),
      activityTypeId: s.optional(s.string()),
      activityTypeName: s.optional(s.string()),
      description: s.optional(s.string()),
      isActive: s.optional(s.boolean()),
      isCustom: s.optional(s.boolean()),
      isDefault: s.optional(s.boolean()),
      isUserRecordable: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
