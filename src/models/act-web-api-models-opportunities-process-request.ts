import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsOpportunitiesStageInfoSchema,
  type ActWebApiModelsOpportunitiesStageInfo,
} from "./act-web-api-models-opportunities-stage-info.js";
import {
  status1ActWebApiOpportunitiesApiSchema,
  type Status1ActWebApiOpportunitiesApi,
} from "./status1-act-web-api-opportunities-api.js";

/** The current process for a given opportunity. */
export type ActWebApiModelsOpportunitiesProcessRequest = {
  /** The name of the process. */
  name?: string;
  status?: Status1ActWebApiOpportunitiesApi;
  /** The description of the process. */
  description?: string;
  /** Customized stages for the new process. */
  stages?: ActWebApiModelsOpportunitiesStageInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsOpportunitiesProcessRequestSchema: Schema<ActWebApiModelsOpportunitiesProcessRequest> =
  s.object<ActWebApiModelsOpportunitiesProcessRequest>(
    {
      name: s.optional(s.string()),
      status: s.optional(s.lazy(() => status1ActWebApiOpportunitiesApiSchema)),
      description: s.optional(s.string()),
      stages: s.optional(s.array(s.lazy(() => actWebApiModelsOpportunitiesStageInfoSchema))),
    },
    { additionalProperties: s.json() },
  );
