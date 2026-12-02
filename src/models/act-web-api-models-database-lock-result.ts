import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lockTypeIdSchema, type LockTypeId } from "./lock-type-id.js";
import { reasonIdSchema, type ReasonId } from "./reason-id.js";

export type ActWebApiModelsDatabaseLockResult = {
  /** The user identifier that is requesting a database lock. */
  userId?: string;
  /** The user's name. */
  username?: string;
  /** An identifier for the type of lock being applied. */
  lockTypeId?: LockTypeId;
  /** The name of the locking type. */
  lockType?: string;
  /** An identifier for the reason of the lock being applied. */
  reasonId?: ReasonId;
  /** The name of the locking reason. */
  reason?: string;
  /** The datetime that the database lock was requested. */
  issued?: Date;
  /** The datetime that the database lock was applied or will be applied. */
  effective?: Date;
  /** Amount of time until a database lock is applied. */
  applyLockIn?: string;
  /** A brief description for the database lock. */
  comments?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsDatabaseLockResultSchema: Schema<ActWebApiModelsDatabaseLockResult> =
  s.object<ActWebApiModelsDatabaseLockResult>(
    {
      userId: s.optional(s.string()),
      username: s.optional(s.string()),
      lockTypeId: s.optional(s.lazy(() => lockTypeIdSchema)),
      lockType: s.optional(s.string()),
      reasonId: s.optional(s.lazy(() => reasonIdSchema)),
      reason: s.optional(s.string()),
      issued: s.optional(s.dateTime()),
      effective: s.optional(s.dateTime()),
      applyLockIn: s.optional(s.string()),
      comments: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
