import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema,
  type ActWebApiModelsAttachmentsAttachmentVariantEvjgva,
} from "./act-web-api-models-attachments-attachment-variant-evjgva.js";
import {
  actWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivitySchema,
  type ActWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivity,
} from "./act-web-api-models-histories-history-type-act-web-api-models-activities-clear-activity.js";

/** Creates a history when clearing an activity */
export type ActWebApiModelsActivitiesClearActivity = {
  /** Provides information about the history event. */
  historyType?: ActWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivity;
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
  attachment?: ActWebApiModelsAttachmentsAttachmentVariantEvjgva;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsActivitiesClearActivitySchema: Schema<ActWebApiModelsActivitiesClearActivity> =
  s.object<ActWebApiModelsActivitiesClearActivity>(
    {
      historyType: s.optional(
        s.lazy(() => actWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivitySchema),
      ),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      includeDetailsToHistory: s.optional(s.boolean()),
      details: s.optional(s.string()),
      subject: s.optional(s.string()),
      isPrivate: s.optional(s.boolean()),
      attachment: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema)),
    },
    { additionalProperties: s.json() },
  );
