import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsCampaignInfo = {
  campaignId?: string;
  campaignName?: string;
  sendDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsCampaignInfoSchema: Schema<ActWebApiModelsAnalyticsCampaignInfo> =
  s.object<ActWebApiModelsAnalyticsCampaignInfo>(
    {
      campaignId: s.optional(s.string()),
      campaignName: s.optional(s.string()),
      sendDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
