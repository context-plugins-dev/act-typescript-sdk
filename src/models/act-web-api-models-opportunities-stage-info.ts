import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A class describes the stage of a particular {act.web.api.models.Opportunities.Opportunity}
 * object.
 */
export type ActWebApiModelsOpportunitiesStageInfo = {
  /** The name of the stage. */
  name?: string;
  /** The description of the stage. */
  description?: string;
  /** The probability of the stage. */
  probability?: number;
  /** The order of the stage progresses throw the process lifecycle. */
  number?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsOpportunitiesStageInfoSchema: Schema<ActWebApiModelsOpportunitiesStageInfo> =
  s.object<ActWebApiModelsOpportunitiesStageInfo>(
    {
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      probability: s.optional(s.int()),
      number: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
