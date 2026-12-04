import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsOpportunitiesStageInfoSchema,
  type ActWebApiModelsOpportunitiesStageInfo,
} from "./act-web-api-models-opportunities-stage-info.js";
import { statusVariantHzilgySchema, type StatusVariantHzilgy } from "./status-variant-hzilgy.js";

/** The current process for a given opportunity. */
export type ActWebApiModelsOpportunitiesProcessRequest = {
  /** The name of the process. */
  name?: string;
  status?: StatusVariantHzilgy;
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
      status: s.optional(s.lazy(() => statusVariantHzilgySchema)),
      description: s.optional(s.string()),
      stages: s.optional(s.array(s.lazy(() => actWebApiModelsOpportunitiesStageInfoSchema))),
    },
    { additionalProperties: s.json() },
  );
