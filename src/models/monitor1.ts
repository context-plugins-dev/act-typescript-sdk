import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity that the webhook will monitor and raise events for. */
export const Monitor1 = {
  Activities: "Activities",
  Companies: "Companies",
  Contacts: "Contacts",
  Fields: "Fields",
  Groups: "Groups",
  History: "History",
  Opportunities: "Opportunities",
  Products: "Products",
  Custom: "Custom",
} as const;
export type Monitor1 = (typeof Monitor1)[keyof typeof Monitor1] | (string & {});

export const monitor1Schema: EnumSchema<Monitor1> = s.enumOf<Monitor1>(Monitor1);
