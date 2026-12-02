import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Name = {
  Green: "Green",
  Orange: "Orange",
  Purple: "Purple",
  Plum: "Plum",
  Blue: "Blue",
  Yellow: "Yellow",
  Raspberry: "Raspberry",
  Emerald: "Emerald",
  DarkBlue: "DarkBlue",
  Grape: "Grape",
} as const;
export type Name = (typeof Name)[keyof typeof Name] | (string & {});

export const nameSchema: EnumSchema<Name> = s.enumOf<Name>(Name);
