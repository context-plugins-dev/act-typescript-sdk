import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusVariantHzilgy = {
  None: "None",
  Active: "Active",
  Inactive: "Inactive",
} as const;
export type StatusVariantHzilgy =
  | (typeof StatusVariantHzilgy)[keyof typeof StatusVariantHzilgy]
  | (string & {});

export const statusVariantHzilgySchema: EnumSchema<StatusVariantHzilgy> =
  s.enumOf<StatusVariantHzilgy>(StatusVariantHzilgy);
