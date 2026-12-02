import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The datatype of the fields being used in the calculated field (Currency, Decimal, Number). */
export const FieldType = {
  Number: "Number",
  Currency: "Currency",
  Decimal: "Decimal",
} as const;
export type FieldType = (typeof FieldType)[keyof typeof FieldType] | (string & {});

export const fieldTypeSchema: EnumSchema<FieldType> = s.enumOf<FieldType>(FieldType);
