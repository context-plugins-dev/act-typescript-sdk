import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Act! field data type. */
export const Type1ActWebApiMetadataInfoApi = {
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
export type Type1ActWebApiMetadataInfoApi =
  | (typeof Type1ActWebApiMetadataInfoApi)[keyof typeof Type1ActWebApiMetadataInfoApi]
  | (string & {});

export const type1ActWebApiMetadataInfoApiSchema: EnumSchema<Type1ActWebApiMetadataInfoApi> =
  s.enumOf<Type1ActWebApiMetadataInfoApi>(Type1ActWebApiMetadataInfoApi);
