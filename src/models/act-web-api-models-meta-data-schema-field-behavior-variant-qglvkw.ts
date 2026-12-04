import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldTypeSchema, type FieldType } from "./field-type.js";

/** Calculated Field */
export type ActWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkw = {
  /** The datatype of the fields being used in the calculated field (Currency, Decimal, Number). */
  fieldType?: FieldType;
  /** Comma delimited list of the entity column names being used in the formula. */
  fields?: string;
  /** Specify formats or rules for entering data in the field. */
  formula?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkwSchema: Schema<ActWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkw> =
  s.object<ActWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkw>(
    {
      fieldType: s.optional(s.lazy(() => fieldTypeSchema)),
      fields: s.optional(s.string()),
      formula: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
