import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This gets/sets the opportunity status (0 = Open, 1 = Won, 2 = Lost, or 3 = inactive). */
export const StatusOpen = {
  Open: "Open",
  Won: "Won",
  Lost: "Lost",
  Inactive: "Inactive",
} as const;
export type StatusOpen = (typeof StatusOpen)[keyof typeof StatusOpen] | (string & {});

export const statusOpenSchema: EnumSchema<StatusOpen> = s.enumOf<StatusOpen>(StatusOpen);
