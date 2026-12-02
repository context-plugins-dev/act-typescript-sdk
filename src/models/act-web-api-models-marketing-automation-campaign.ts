import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsMarketingAutomationCampaign = {
  /** Unique identifier. */
  id?: string;
  /** The unique identifier (id) for this email. */
  emailId?: string;
  /** The unique identifier (id) for this campaign. */
  campaignId?: string;
  /** The friendly name of the campaign. */
  campaignName?: string;
  contacts?: string[];
  receiverEmail?: string;
  senderEmail?: string;
  sendDate?: Date;
  subject?: string;
  url?: string;
  jumpUrl?: string;
  clicks?: boolean;
  clickDate?: Date;
  opens?: boolean;
  openDate?: Date;
  /** When an email message cannot be delivered to an email address */
  bounced?: boolean;
  /** Cancel from an electronic mailing list. */
  unsubscribed?: boolean;
  /** A statement that a situation is unsatisfactory or unacceptable */
  complained?: boolean;
  isPrivate?: boolean;
  createDate?: Date;
  createUserId?: string;
  creatorName?: string;
  editDate?: Date;
  editUserId?: string;
  editorName?: string;
  manageUserId?: string;
  managerName?: string;
  recipientEmail?: string;
  typeEnum?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMarketingAutomationCampaignSchema: Schema<ActWebApiModelsMarketingAutomationCampaign> =
  s.object<ActWebApiModelsMarketingAutomationCampaign>(
    {
      id: s.optional(s.string()),
      emailId: s.optional(s.string()),
      campaignId: s.optional(s.string()),
      campaignName: s.optional(s.string()),
      contacts: s.optional(s.array(s.string())),
      receiverEmail: s.optional(s.string()),
      senderEmail: s.optional(s.string()),
      sendDate: s.optional(s.dateTime()),
      subject: s.optional(s.string()),
      url: s.optional(s.string()),
      jumpUrl: s.optional(s.string()),
      clicks: s.optional(s.boolean()),
      clickDate: s.optional(s.dateTime()),
      opens: s.optional(s.boolean()),
      openDate: s.optional(s.dateTime()),
      bounced: s.optional(s.boolean()),
      unsubscribed: s.optional(s.boolean()),
      complained: s.optional(s.boolean()),
      isPrivate: s.optional(s.boolean()),
      createDate: s.optional(s.dateTime()),
      createUserId: s.optional(s.string()),
      creatorName: s.optional(s.string()),
      editDate: s.optional(s.dateTime()),
      editUserId: s.optional(s.string()),
      editorName: s.optional(s.string()),
      manageUserId: s.optional(s.string()),
      managerName: s.optional(s.string()),
      recipientEmail: s.optional(s.string()),
      typeEnum: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
