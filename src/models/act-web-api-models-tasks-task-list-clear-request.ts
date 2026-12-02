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
export type ActWebApiModelsTasksTaskListClearRequest = {
  result?: ActWebApiModelsTasksClearResultType;
  /** Creates a history when clearing an activity */
  history?: ActWebApiModelsTasksClearTaskHistory;
  /** List of tasks identifiers. */
  tasks?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTasksTaskListClearRequestSchema: Schema<ActWebApiModelsTasksTaskListClearRequest> =
  s.object<ActWebApiModelsTasksTaskListClearRequest>(
    {
      result: s.optional(s.lazy(() => actWebApiModelsTasksClearResultTypeSchema)),
      history: s.optional(s.lazy(() => actWebApiModelsTasksClearTaskHistorySchema)),
      tasks: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
