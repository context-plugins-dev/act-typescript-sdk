import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request model for the bulk clear-alarms operation. */
export type ActWebApiModelsTasksClearAlarmsRequest = {
  /**
   * IDs of the alarms to clear. Accepts either the 44-character composite format (activityId +
   * MMddyyyy, as returned by the alarms endpoint) or a plain 36-character GUID (activityId only).
   * When a GUID-only ID is provided, all occurrences of that activity within the configured search
   * range are cleared.
   */
  ids?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTasksClearAlarmsRequestSchema: Schema<ActWebApiModelsTasksClearAlarmsRequest> =
  s.object<ActWebApiModelsTasksClearAlarmsRequest>(
    {
      ids: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
