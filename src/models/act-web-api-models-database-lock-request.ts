import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

/** The request model when posting a database lock. */
export type ActWebApiModelsDatabaseLockRequest = {
  /** A brief description for the database lock. */
  comments?: string;
  /** The number of minutes to delay before a lock is placed on the database. */
  delayUntilLock?: number;
  /** The reason for the lock. */
  reason?: Reason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsDatabaseLockRequestSchema: Schema<ActWebApiModelsDatabaseLockRequest> =
  s.object<ActWebApiModelsDatabaseLockRequest>(
    {
      comments: s.optional(s.string()),
      delayUntilLock: s.optional(s.int()),
      reason: s.optional(s.lazy(() => reasonSchema)),
    },
    { additionalProperties: s.json() },
  );
