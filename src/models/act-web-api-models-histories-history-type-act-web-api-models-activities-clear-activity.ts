import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Provides information about the history event. */
export type ActWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivity = {
  /** This unique identifier (HistoryTypeId) for a given history type. */
  id?: number;
  /** This defines the type of history event at which it will be known. */
  name?: string;
  /** This defines the type of activity event at which it will be known. */
  activityTypeId?: number;
  /** This defines the type of activity event at which it will be known. */
  activityTypeName?: string;
  /** A written representation or account of a history event. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivitySchema: Schema<ActWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivity> =
  s.object<ActWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivity>(
    {
      id: s.optional(s.int()),
      name: s.optional(s.string()),
      activityTypeId: s.optional(s.int()),
      activityTypeName: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
