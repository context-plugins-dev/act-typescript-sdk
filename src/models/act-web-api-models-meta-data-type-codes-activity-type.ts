import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsMetaDataTypeCodesActivityType = {
  id?: number;
  name?: string;
  description?: string;
  isActive?: boolean;
  isCustom?: boolean;
  activityTypeGuid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataTypeCodesActivityTypeSchema: Schema<ActWebApiModelsMetaDataTypeCodesActivityType> =
  s.object<ActWebApiModelsMetaDataTypeCodesActivityType>(
    {
      id: s.optional(s.int()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      isActive: s.optional(s.boolean()),
      isCustom: s.optional(s.boolean()),
      activityTypeGuid: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
