import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsCampaignResult = {
  campaignDate?: Date;
  campaignName?: string;
  sends?: number;
  opens?: number;
  clicks?: number;
  uniqueClicks?: number;
  uniqueSends?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsCampaignResultSchema: Schema<ActWebApiModelsAnalyticsCampaignResult> =
  s.object<ActWebApiModelsAnalyticsCampaignResult>(
    {
      campaignDate: s.optional(s.dateTime()),
      campaignName: s.optional(s.string()),
      sends: s.optional(s.int()),
      opens: s.optional(s.int()),
      clicks: s.optional(s.int()),
      uniqueClicks: s.optional(s.int()),
      uniqueSends: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
