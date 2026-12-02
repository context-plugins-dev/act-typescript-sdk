import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The criteria value will be represented by this datatype. */
export const DataType = {
  IdKey: "IDKey",
  Boolean: "Boolean",
  DateTime: "DateTime",
  String: "String",
  Numeric: "Numeric",
  Image: "Image",
  Calculated: "Calculated",
  Memo: "Memo",
  AnnualEvent: "AnnualEvent",
} as const;
export type DataType = (typeof DataType)[keyof typeof DataType] | (string & {});

export const dataTypeSchema: EnumSchema<DataType> = s.enumOf<DataType>(DataType);
