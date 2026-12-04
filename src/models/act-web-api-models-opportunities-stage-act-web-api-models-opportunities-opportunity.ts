import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsOpportunitiesProcessActWebApiModelsOpportunitiesStageSchema,
  type ActWebApiModelsOpportunitiesProcessActWebApiModelsOpportunitiesStage,
} from "./act-web-api-models-opportunities-process-act-web-api-models-opportunities-stage.js";

/** The stage of the opportunity. */
export type ActWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunity = {
  /** Gets the unique identifier of the stage. */
  id?: string;
  /** Gets/Sets the name of the stage. */
  name?: string;
  /** Gets/Sets the description of the stage. */
  description?: string;
  /** Gets/Sets the probability of the stage. */
  probability?: number;
  /** The order of the stage progresses throw the process lifecycle. */
  number?: number;
  /** Represents the current process for a given opportunity */
  process?: ActWebApiModelsOpportunitiesProcessActWebApiModelsOpportunitiesStage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunitySchema: Schema<ActWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunity> =
  s.object<ActWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunity>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      probability: s.optional(s.int()),
      number: s.optional(s.int()),
      process: s.optional(
        s.lazy(() => actWebApiModelsOpportunitiesProcessActWebApiModelsOpportunitiesStageSchema),
      ),
    },
    { additionalProperties: s.json() },
  );
