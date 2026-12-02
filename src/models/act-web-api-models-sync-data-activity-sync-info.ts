import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Activty sync info */
export type ActWebApiModelsSyncDataActivitySyncInfo = {
  /** Activity identifier. */
  activityId?: string;
  /** External id */
  externalId?: string;
  /** Calendar Uid */
  calendarUid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsSyncDataActivitySyncInfoSchema: Schema<ActWebApiModelsSyncDataActivitySyncInfo> =
  s.object<ActWebApiModelsSyncDataActivitySyncInfo>(
    {
      activityId: s.optional(s.string()),
      externalId: s.optional(s.string()),
      calendarUid: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
