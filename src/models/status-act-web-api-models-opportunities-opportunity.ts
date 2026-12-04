import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This gets/sets the opportunity status (0 = Open, 1 = Won, 2 = Lost, or 3 = inactive). */
export const StatusActWebApiModelsOpportunitiesOpportunity = {
  Open: "Open",
  Won: "Won",
  Lost: "Lost",
  Inactive: "Inactive",
} as const;
export type StatusActWebApiModelsOpportunitiesOpportunity =
  | (typeof StatusActWebApiModelsOpportunitiesOpportunity)[keyof typeof StatusActWebApiModelsOpportunitiesOpportunity]
  | (string & {});

export const statusActWebApiModelsOpportunitiesOpportunitySchema: EnumSchema<StatusActWebApiModelsOpportunitiesOpportunity> =
  s.enumOf<StatusActWebApiModelsOpportunitiesOpportunity>(StatusActWebApiModelsOpportunitiesOpportunity);
