import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsMarketingAutomationCampaignResult = {
  campaignId?: string;
  campaignEmailId?: string;
  campaignName?: string;
  campaignResultsId?: string;
  clicks?: number;
  createDate?: Date;
  createUserId?: string;
  creatorName?: string;
  editDate?: Date;
  editorName?: string;
  editUserId?: string;
  hasComplained?: boolean;
  isBounced?: boolean;
  isPrivate?: boolean;
  isUnsubscribed?: boolean;
  jumpToUrl?: string;
  lastClickDate?: Date;
  managerName?: string;
  manageUserId?: string;
  openDate?: Date;
  opens?: number;
  recipientEmail?: string;
  sendDate?: Date;
  senderEmail?: string;
  subjectLine?: string;
  typeEnum?: number;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMarketingAutomationCampaignResultSchema: Schema<ActWebApiModelsMarketingAutomationCampaignResult> =
  s.object<ActWebApiModelsMarketingAutomationCampaignResult>(
    {
      campaignId: s.optional(s.string()),
      campaignEmailId: s.optional(s.string()),
      campaignName: s.optional(s.string()),
      campaignResultsId: s.optional(s.string()),
      clicks: s.optional(s.int()),
      createDate: s.optional(s.dateTime()),
      createUserId: s.optional(s.string()),
      creatorName: s.optional(s.string()),
      editDate: s.optional(s.dateTime()),
      editorName: s.optional(s.string()),
      editUserId: s.optional(s.string()),
      hasComplained: s.optional(s.boolean()),
      isBounced: s.optional(s.boolean()),
      isPrivate: s.optional(s.boolean()),
      isUnsubscribed: s.optional(s.boolean()),
      jumpToUrl: s.optional(s.string()),
      lastClickDate: s.optional(s.dateTime()),
      managerName: s.optional(s.string()),
      manageUserId: s.optional(s.string()),
      openDate: s.optional(s.dateTime()),
      opens: s.optional(s.int()),
      recipientEmail: s.optional(s.string()),
      sendDate: s.optional(s.dateTime()),
      senderEmail: s.optional(s.string()),
      subjectLine: s.optional(s.string()),
      typeEnum: s.optional(s.int()),
      url: s.optional(s.string()),
      _keysMap: {
        jumpToUrl: "jumpToURL",
      },
    },
    { additionalProperties: s.json() },
  );
