import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ShowFor = {
  All: "All",
  Company: "Company",
  CompanyContact: "CompanyContact",
} as const;
export type ShowFor = (typeof ShowFor)[keyof typeof ShowFor] | (string & {});

export const showForSchema: EnumSchema<ShowFor> = s.enumOf<ShowFor>(ShowFor);
