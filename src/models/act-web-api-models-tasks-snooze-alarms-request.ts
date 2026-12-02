import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request model for snoozing one or more activity alarms. */
export type ActWebApiModelsTasksSnoozeAlarmsRequest = {
  /**
   * The ActivityID values of the activities whose alarms should be snoozed. Corresponds to the
   * ActivityID field returned by the alarm endpoints.
   */
  activityIds?: string[];
  /** The number of minutes to snooze the alarms for. */
  snoozeMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTasksSnoozeAlarmsRequestSchema: Schema<ActWebApiModelsTasksSnoozeAlarmsRequest> =
  s.object<ActWebApiModelsTasksSnoozeAlarmsRequest>(
    {
      activityIds: s.optional(s.array(s.string())),
      snoozeMinutes: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
