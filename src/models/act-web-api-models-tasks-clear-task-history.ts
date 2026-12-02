import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Creates a history when clearing an activity */
export type ActWebApiModelsTasksClearTaskHistory = {
  /** The time the activity is to begin. */
  startTime?: Date;
  /** The time the activity is to end. */
  endTime?: Date;
  /** Indicates that shared history includes details. */
  includeDetailsToHistory?: boolean;
  /** Additional detailed information about the activity. */
  details?: string;
  /** A description of the action to be completed. */
  subject?: string;
  /** Indicates elevated security that only the creator/owner has access to this activity. */
  isPrivate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTasksClearTaskHistorySchema: Schema<ActWebApiModelsTasksClearTaskHistory> =
  s.object<ActWebApiModelsTasksClearTaskHistory>(
    {
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      includeDetailsToHistory: s.optional(s.boolean()),
      details: s.optional(s.string()),
      subject: s.optional(s.string()),
      isPrivate: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
