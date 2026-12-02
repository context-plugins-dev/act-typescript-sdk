import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An identifier for the reason of the lock being applied. */
export const ReasonId = {
  General: "General",
  Restore: "Restore",
  Delete: "Delete",
  Repair: "Repair",
  SchemaChanges: "SchemaChanges",
  TierUpgrade: "TierUpgrade",
  SchemaUpdate: "SchemaUpdate",
  MoveDatabase: "MoveDatabase",
} as const;
export type ReasonId = (typeof ReasonId)[keyof typeof ReasonId] | (string & {});

export const reasonIdSchema: EnumSchema<ReasonId> = s.enumOf<ReasonId>(ReasonId);
