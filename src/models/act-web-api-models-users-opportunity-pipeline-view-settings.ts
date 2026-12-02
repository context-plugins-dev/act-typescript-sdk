import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsUsersCurrencySettingsSchema,
  type ActWebApiModelsUsersCurrencySettings,
} from "./act-web-api-models-users-currency-settings.js";

export type ActWebApiModelsUsersOpportunityPipelineViewSettings = {
  userId?: string;
  fiscalYearStartMonth?: number;
  currencySettings?: ActWebApiModelsUsersCurrencySettings;
  filterPreferences?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersOpportunityPipelineViewSettingsSchema: Schema<ActWebApiModelsUsersOpportunityPipelineViewSettings> =
  s.object<ActWebApiModelsUsersOpportunityPipelineViewSettings>(
    {
      userId: s.optional(s.string()),
      fiscalYearStartMonth: s.optional(s.int()),
      currencySettings: s.optional(s.lazy(() => actWebApiModelsUsersCurrencySettingsSchema)),
      filterPreferences: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
