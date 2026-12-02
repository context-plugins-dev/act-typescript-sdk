import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** An identifier for the type of lock being applied. */
export const LockTypeId = {
  Unlock: "UNLOCK",
  PendingLock: "PENDING_LOCK",
  Lock: "LOCK",
} as const;
export type LockTypeId = (typeof LockTypeId)[keyof typeof LockTypeId] | (string & {});

export const lockTypeIdSchema: EnumSchema<LockTypeId> = s.enumOf<LockTypeId>(LockTypeId);
