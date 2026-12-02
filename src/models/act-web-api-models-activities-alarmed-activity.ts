import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Represents an activity with an active alarm. */
export type ActWebApiModelsActivitiesAlarmedActivity = {
  /**
   * A composite identifier combining the activity ID and occurrence date (activityId + MMddyyyy).
   */
  id?: string;
  /** The unique identifier of the underlying activity. */
  activityId?: string;
  /** The unique identifier of the accessor-specific activity instance. */
  accessorId?: string;
  /** A description of the action to be completed. */
  subject?: string;
  /** The activity type identifier. */
  activityTypeId?: number;
  /** The activity type name (e.g. Call, Meeting, To-do). */
  activityTypeName?: string;
  /** The banner color associated with the activity type. */
  bannerColor?: string;
  /** The activity occurrence time in the server's local timezone. */
  startTime?: Date;
  /** The local time at which the alarm is due to fire. */
  alarmTime?: Date;
  /** The last time the activity was updated. */
  edited?: Date;
  /** True if activity is recurring, otherwise false. */
  isRecurring?: boolean;
  /** The activity priority identifier. */
  activityPriorityId?: number;
  /** Indicates whether this activity has no specific time (all-day). */
  isTimeless?: boolean;
  /** Indicates whether there is an active snooze that has not yet been acknowledged. */
  isUnreadSnooze?: boolean;
  /** Indicates whether the current user can edit this activity. */
  canEdit?: boolean;
  /** Indicates whether the current user can navigate to the activity's associated contacts. */
  canGoTo?: boolean;
  /** Display names of companies associated with this activity. */
  companies?: string[];
  /** Display names of relevant contacts associated with this activity. */
  contacts?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsActivitiesAlarmedActivitySchema: Schema<ActWebApiModelsActivitiesAlarmedActivity> =
  s.object<ActWebApiModelsActivitiesAlarmedActivity>(
    {
      id: s.optional(s.string()),
      activityId: s.optional(s.string()),
      accessorId: s.optional(s.string()),
      subject: s.optional(s.string()),
      activityTypeId: s.optional(s.int()),
      activityTypeName: s.optional(s.string()),
      bannerColor: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      alarmTime: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      isRecurring: s.optional(s.boolean()),
      activityPriorityId: s.optional(s.int()),
      isTimeless: s.optional(s.boolean()),
      isUnreadSnooze: s.optional(s.boolean()),
      canEdit: s.optional(s.boolean()),
      canGoTo: s.optional(s.boolean()),
      companies: s.optional(s.array(s.string())),
      contacts: s.optional(s.array(s.string())),
      _keysMap: {
        activityId: "activityID",
      },
    },
    { additionalProperties: s.json() },
  );
