import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Creates a history when clearing an activity */
export type ActWebApiModelsTasksTaskListRequest = {
  /** List of tasks identifiers. */
  tasks?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTasksTaskListRequestSchema: Schema<ActWebApiModelsTasksTaskListRequest> =
  s.object<ActWebApiModelsTasksTaskListRequest>(
    {
      tasks: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
