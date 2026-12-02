import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request model for alarm operations that act on one or more activities. */
export type ActWebApiModelsTasksAlarmRequest = {
  /**
   * The ActivityID values of the activities to act on. Corresponds to the ActivityID field returned
   * by the alarm endpoints.
   */
  activityIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTasksAlarmRequestSchema: Schema<ActWebApiModelsTasksAlarmRequest> =
  s.object<ActWebApiModelsTasksAlarmRequest>(
    {
      activityIds: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
