import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A Breakdown of opportunities within a campaign (# of opportunities, total and weighted values).
 */
export type ActWebApiModelsAnalyticsCampaignLeadInfo = {
  campaignId?: string;
  campaignName?: string;
  leadCount?: number;
  totalValue?: number;
  weightedValue?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsCampaignLeadInfoSchema: Schema<ActWebApiModelsAnalyticsCampaignLeadInfo> =
  s.object<ActWebApiModelsAnalyticsCampaignLeadInfo>(
    {
      campaignId: s.optional(s.string()),
      campaignName: s.optional(s.string()),
      leadCount: s.optional(s.int()),
      totalValue: s.optional(s.float64()),
      weightedValue: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
