import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Activity to display in user's analytics task list */
export type ActWebApiModelsAnalyticsTaskListActivity = {
  /** A unique identifier for the activity */
  id?: string;
  /** The unique id of the intersection between the accessor and the activity */
  accessorActivityId?: string;
  /** The number of contacts associated with this activity */
  contactCount?: number;
  /** The start time of the activity */
  startTime?: Date;
  /** The subject of the activity */
  regarding?: string;
  /** The type of the activity */
  type?: string;
  /** The numerical type of the activity */
  typeId?: number;
  /** The priority of the activity */
  priority?: string;
  /** One or more of the contacts associated with the activity */
  scheduledWith?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsTaskListActivitySchema: Schema<ActWebApiModelsAnalyticsTaskListActivity> =
  s.object<ActWebApiModelsAnalyticsTaskListActivity>(
    {
      id: s.optional(s.string()),
      accessorActivityId: s.optional(s.string()),
      contactCount: s.optional(s.int()),
      startTime: s.optional(s.dateTime()),
      regarding: s.optional(s.string()),
      type: s.optional(s.string()),
      typeId: s.optional(s.int()),
      priority: s.optional(s.string()),
      scheduledWith: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
