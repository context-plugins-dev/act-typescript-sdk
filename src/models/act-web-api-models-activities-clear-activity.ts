import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema,
  type ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi,
} from "./act-web-api-models-attachments-attachment1-act-web-api-tasks-api.js";
import {
  actWebApiModelsHistoriesHistoryType1Schema,
  type ActWebApiModelsHistoriesHistoryType1,
} from "./act-web-api-models-histories-history-type1.js";

/** Creates a history when clearing an activity */
export type ActWebApiModelsActivitiesClearActivity = {
  /** Provides information about the history event. */
  historyType?: ActWebApiModelsHistoriesHistoryType1;
  /** The time the activity is to begin. */
  startTime: Date;
  /** The time the activity is to end. */
  endTime: Date;
  /** Indicates that shared history includes details. */
  includeDetailsToHistory?: boolean;
  /** Additional detailed information about the activity. */
  details?: string;
  /** A description of the action to be completed. */
  subject?: string;
  /** Indicates elevated security that only the creator/owner has access to this activity. */
  isPrivate?: boolean;
  /** Gets the attachment referenced by this note. */
  attachment?: ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsActivitiesClearActivitySchema: Schema<ActWebApiModelsActivitiesClearActivity> =
  s.object<ActWebApiModelsActivitiesClearActivity>(
    {
      historyType: s.optional(s.lazy(() => actWebApiModelsHistoriesHistoryType1Schema)),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      includeDetailsToHistory: s.optional(s.boolean()),
      details: s.optional(s.string()),
      subject: s.optional(s.string()),
      isPrivate: s.optional(s.boolean()),
      attachment: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema)),
    },
    { additionalProperties: s.json() },
  );
