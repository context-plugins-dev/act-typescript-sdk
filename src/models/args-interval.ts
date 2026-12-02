import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ArgsInterval = {
  Daily: "Daily",
  Weekly: "Weekly",
  Monthly: "Monthly",
  Quarterly: "Quarterly",
  Yearly: "Yearly",
} as const;
export type ArgsInterval = (typeof ArgsInterval)[keyof typeof ArgsInterval] | (string & {});

export const argsIntervalSchema: EnumSchema<ArgsInterval> = s.enumOf<ArgsInterval>(ArgsInterval);
