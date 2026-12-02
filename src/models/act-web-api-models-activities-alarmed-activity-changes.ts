import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsActivitiesAlarmedActivitySchema,
  type ActWebApiModelsActivitiesAlarmedActivity,
} from "./act-web-api-models-activities-alarmed-activity.js";

/**
 * Represents the result of a poll for alarm updates: activities whose alarm state has changed since
 * the client last checked.
 */
export type ActWebApiModelsActivitiesAlarmedActivityChanges = {
  /**
   * Activity IDs from the client's tracked set that are no longer alarmed (cleared, snoozed past
   * expiry, or deleted).
   */
  deletedIds?: string[];
  /** The current state of alarmed activities matching the requested IDs. */
  alarms?: ActWebApiModelsActivitiesAlarmedActivity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsActivitiesAlarmedActivityChangesSchema: Schema<ActWebApiModelsActivitiesAlarmedActivityChanges> =
  s.object<ActWebApiModelsActivitiesAlarmedActivityChanges>(
    {
      deletedIds: s.optional(s.array(s.string())),
      alarms: s.optional(s.array(s.lazy(() => actWebApiModelsActivitiesAlarmedActivitySchema))),
    },
    { additionalProperties: s.json() },
  );
