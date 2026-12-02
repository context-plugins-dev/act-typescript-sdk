import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsTasksClearResultTypeSchema,
  type ActWebApiModelsTasksClearResultType,
} from "./act-web-api-models-tasks-clear-result-type.js";
import {
  actWebApiModelsTasksClearTaskHistorySchema,
  type ActWebApiModelsTasksClearTaskHistory,
} from "./act-web-api-models-tasks-clear-task-history.js";

/** Creates a history when clearing an activity */
export type ActWebApiModelsTasksTaskClearRequest = {
  result?: ActWebApiModelsTasksClearResultType;
  /** Creates a history when clearing an activity */
  history?: ActWebApiModelsTasksClearTaskHistory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTasksTaskClearRequestSchema: Schema<ActWebApiModelsTasksTaskClearRequest> =
  s.object<ActWebApiModelsTasksTaskClearRequest>(
    {
      result: s.optional(s.lazy(() => actWebApiModelsTasksClearResultTypeSchema)),
      history: s.optional(s.lazy(() => actWebApiModelsTasksClearTaskHistorySchema)),
    },
    { additionalProperties: s.json() },
  );
