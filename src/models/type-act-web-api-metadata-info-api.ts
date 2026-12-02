import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The picklist data type. */
export const TypeActWebApiMetadataInfoApi = {
  Character: "Character",
  Currency: "Currency",
  Number: "Number",
  Decimal: "Decimal",
} as const;
export type TypeActWebApiMetadataInfoApi =
  | (typeof TypeActWebApiMetadataInfoApi)[keyof typeof TypeActWebApiMetadataInfoApi]
  | (string & {});

export const typeActWebApiMetadataInfoApiSchema: EnumSchema<TypeActWebApiMetadataInfoApi> =
  s.enumOf<TypeActWebApiMetadataInfoApi>(TypeActWebApiMetadataInfoApi);
