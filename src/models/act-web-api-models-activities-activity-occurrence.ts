import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsActivitiesEmbededActivityContactSchema,
  type ActWebApiModelsActivitiesEmbededActivityContact,
} from "./act-web-api-models-activities-embeded-activity-contact.js";
import {
  actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema,
  type ActWebApiModelsActivitiesRecurSpecVariantVdwzqe,
} from "./act-web-api-models-activities-recur-spec-variant-vdwzqe.js";
import {
  actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema,
  type ActWebApiModelsAttachmentsAttachmentVariantEvjgva,
} from "./act-web-api-models-attachments-attachment-variant-evjgva.js";
import {
  actWebApiModelsCompaniesEmbeddedCompanySchema,
  type ActWebApiModelsCompaniesEmbeddedCompany,
} from "./act-web-api-models-companies-embedded-company.js";
import {
  actWebApiModelsGroupsEmbeddedGroupSchema,
  type ActWebApiModelsGroupsEmbeddedGroup,
} from "./act-web-api-models-groups-embedded-group.js";
import {
  actWebApiModelsOpportunitiesEmbeddedOpportunitySchema,
  type ActWebApiModelsOpportunitiesEmbeddedOpportunity,
} from "./act-web-api-models-opportunities-embedded-opportunity.js";

export type ActWebApiModelsActivitiesActivityOccurrence = {
  /** A unique identifier that represents the activity. */
  id?: string;
  /** Indicates that the activity has been cleared. */
  isCleared?: boolean;
  isAlarmCleared?: boolean;
  /** Turns on/off an alarm for this activity. */
  isAlarmed?: boolean;
  /**
   * Indicates the number of minutes the alarm will sounds before an activity is scheduled to start.
   */
  leadMinutes?: number;
  alarmDue?: string;
  /**
   * A unique identifier that represents the activity. The id that is returned is based on if it is
   * a recurring or not. Recurrent activity: RecurSourceActivityId or Single Occurence activity:
   * ActivityID
   */
  seriesId?: string;
  /** Gets the date and time for which this activity was originally scheduled. */
  originalTime?: Date;
  /** The time the activity is to begin */
  startTime?: Date;
  /** The time the activity is to end */
  endTime?: Date;
  /**
   * The difference between the start time and end time of the
   * {act.web.api.models.Activities.ActivityOccurrence}.
   */
  duration?: string;
  /** Provides a unique identifier to an external system. */
  externalId?: string;
  /** Provides a unique calendar uid, common for all invited users. */
  calendarUid?: string;
  /** The unique id of the activity accessor who's view of the this. */
  accessorId?: string;
  /** Describes the physical location that the activity is to take place. */
  location?: string;
  /** Indicates whether a specifies action is to be completed at a specific time-of-day. */
  isTimeless?: boolean;
  /** Indicates whether a specified activity takes up entire day. */
  isAllDay?: boolean;
  /** Indicates elevated security that only the creator/owner has access to this activity. */
  isPrivate?: boolean;
  /** True: if activity is recurring, otherwise false. */
  isRecurring?: boolean;
  /** Displays the type of the activity. */
  activityPriorityId?: number;
  /** Displays the priority of the activity. */
  activityPriorityName?: string;
  /** Displays the type of the activity. */
  activityTypeId?: number;
  /** Displays the type of the activity. */
  activityTypeName?: string;
  /** Gets the attachment referenced by this note. */
  attachment?: ActWebApiModelsAttachmentsAttachmentVariantEvjgva;
  /** The banner color. */
  bannerColor?: string;
  /** Additional detailed information about the activity. */
  details?: string;
  /** A description of the action to be completed. */
  subject?: string;
  /** The recurrence pattern for the activity. */
  recurSpec?: ActWebApiModelsActivitiesRecurSpecVariantVdwzqe;
  /** The date and time the activity was created. */
  created?: Date;
  /** The date and time the activity was last updated. */
  edited?: Date;
  /** The id of the activity's organizer. */
  scheduledById?: string;
  /** The contact who created this activity. */
  scheduledBy?: string;
  /** The id of the activity's organizer. */
  scheduledForId?: string;
  /** The name of the activity's organizer. */
  scheduledFor?: string;
  /**
   * Company name of the contact with whom this activity was scheduled. If more than one contact,
   * first encountered
   */
  scheduledWithCompany?: string;
  /**
   * Business Email address of the contact with whom this activity was scheduled. If more than one
   * contact, first encountered is used
   */
  scheduledWithEmail?: string;
  /**
   * Phone number of the contact with whom this activity was scheduled. If more than one contact,
   * first encountered is used
   */
  scheduledWithPhone?: string;
  /**
   * Phone number extension of the contact with whom this activity was scheduled. If more than one
   * contact, first encountered is used
   */
  scheduledWithPhoneExt?: string;
  /** List of companies that are associated to this activity. */
  companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
  /** The attendees scheduled for the activity. Note: at least one contact is required. */
  contacts?: ActWebApiModelsActivitiesEmbededActivityContact[];
  /** List a groups that are associated to this activity. */
  groups?: ActWebApiModelsGroupsEmbeddedGroup[];
  /** List a opportunities that are associated to this activity. */
  opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsActivitiesActivityOccurrenceSchema: Schema<ActWebApiModelsActivitiesActivityOccurrence> =
  s.object<ActWebApiModelsActivitiesActivityOccurrence>(
    {
      id: s.optional(s.string()),
      isCleared: s.optional(s.boolean()),
      isAlarmCleared: s.optional(s.boolean()),
      isAlarmed: s.optional(s.boolean()),
      leadMinutes: s.optional(s.int()),
      alarmDue: s.optional(s.string()),
      seriesId: s.optional(s.string()),
      originalTime: s.optional(s.dateTime()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      duration: s.optional(s.string()),
      externalId: s.optional(s.string()),
      calendarUid: s.optional(s.string()),
      accessorId: s.optional(s.string()),
      location: s.optional(s.string()),
      isTimeless: s.optional(s.boolean()),
      isAllDay: s.optional(s.boolean()),
      isPrivate: s.optional(s.boolean()),
      isRecurring: s.optional(s.boolean()),
      activityPriorityId: s.optional(s.int()),
      activityPriorityName: s.optional(s.string()),
      activityTypeId: s.optional(s.int()),
      activityTypeName: s.optional(s.string()),
      attachment: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema)),
      bannerColor: s.optional(s.string()),
      details: s.optional(s.string()),
      subject: s.optional(s.string()),
      recurSpec: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema)),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      scheduledById: s.optional(s.string()),
      scheduledBy: s.optional(s.string()),
      scheduledForId: s.optional(s.string()),
      scheduledFor: s.optional(s.string()),
      scheduledWithCompany: s.optional(s.string()),
      scheduledWithEmail: s.optional(s.string()),
      scheduledWithPhone: s.optional(s.string()),
      scheduledWithPhoneExt: s.optional(s.string()),
      companies: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
      contacts: s.optional(s.array(s.lazy(() => actWebApiModelsActivitiesEmbededActivityContactSchema))),
      groups: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
      opportunities: s.optional(s.array(s.lazy(() => actWebApiModelsOpportunitiesEmbeddedOpportunitySchema))),
      _keysMap: {
        seriesId: "seriesID",
      },
    },
    { additionalProperties: s.json() },
  );
