import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema,
  type ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi,
} from "./act-web-api-models-opportunities-stage-act-web-api-opportunities-api.js";
import {
  statusActWebApiGroupsApiSchema,
  type StatusActWebApiGroupsApi,
} from "./status-act-web-api-groups-api.js";

/** The current process for a given opportunity. */
export type ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi = {
  /** Gets the unique identifier of the process. */
  id?: string;
  /** The name of the process. */
  name?: string;
  /** The description of the process. */
  description?: string;
  /** The description of the process. */
  status?: StatusActWebApiGroupsApi;
  /** Count of stages of current process */
  stagesCount?: number;
  /** Customized stages for the new process */
  stages?: ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema: Schema<ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi> =
  s.object<ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusActWebApiGroupsApiSchema)),
      stagesCount: s.optional(s.int()),
      stages: s.optional(
        s.array(s.lazy(() => actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
