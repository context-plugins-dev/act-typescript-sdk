import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Act! field data type. */
export const TypeYesNo = {
  YesNo: "YesNo",
  Character: "Character",
  InitialCaps: "InitialCaps",
  Lowercase: "Lowercase",
  Uppercase: "Uppercase",
  Memo: "Memo",
  Url: "Url",
  Number: "Number",
  Currency: "Currency",
  Decimal: "Decimal",
  Date: "Date",
  Time: "Time",
  DateTime: "DateTime",
  AnnualEvent: "AnnualEvent",
  Picture: "Picture",
  Calculated: "Calculated",
  Email: "Email",
  Phone: "Phone",
  Address: "Address",
} as const;
export type TypeYesNo = (typeof TypeYesNo)[keyof typeof TypeYesNo] | (string & {});

export const typeYesNoSchema: EnumSchema<TypeYesNo> = s.enumOf<TypeYesNo>(TypeYesNo);
