import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const PhoneFormat = {
  None: "None",
  E164: "E164",
} as const;
export type PhoneFormat = (typeof PhoneFormat)[keyof typeof PhoneFormat] | (string & {});

export const phoneFormatSchema: EnumSchema<PhoneFormat> = s.enumOf<PhoneFormat>(PhoneFormat);
