import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Domain = {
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
export type Domain = (typeof Domain)[keyof typeof Domain] | (string & {});

export const domainSchema: EnumSchema<Domain> = s.enumOf<Domain>(Domain);
