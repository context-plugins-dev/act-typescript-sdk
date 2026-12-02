import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity the webhook will monitor. */
export const Monitor = {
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
export type Monitor = (typeof Monitor)[keyof typeof Monitor] | (string & {});

export const monitorSchema: EnumSchema<Monitor> = s.enumOf<Monitor>(Monitor);
