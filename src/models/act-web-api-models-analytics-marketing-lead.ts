import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsMarketingLead = {
  contactId?: string;
  contactName?: string;
  companyName?: string;
  businessPhone?: string;
  businessEmail?: string;
  amaScore?: number;
  sends?: number;
  totalClicks?: number;
  totalOpens?: number;
  uniqueClicks?: number;
  uniqueOpens?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsMarketingLeadSchema: Schema<ActWebApiModelsAnalyticsMarketingLead> =
  s.object<ActWebApiModelsAnalyticsMarketingLead>(
    {
      contactId: s.optional(s.string()),
      contactName: s.optional(s.string()),
      companyName: s.optional(s.string()),
      businessPhone: s.optional(s.string()),
      businessEmail: s.optional(s.string()),
      amaScore: s.optional(s.int()),
      sends: s.optional(s.int()),
      totalClicks: s.optional(s.int()),
      totalOpens: s.optional(s.int()),
      uniqueClicks: s.optional(s.int()),
      uniqueOpens: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
