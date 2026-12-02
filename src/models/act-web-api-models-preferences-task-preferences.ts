import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clearingTasksSchema, type ClearingTasks } from "./clearing-tasks.js";

/** Activity preferences model. */
export type ActWebApiModelsPreferencesTaskPreferences = {
  /** When clearing tasks. */
  clearingTasks?: ClearingTasks;
  /** Activity conflict checking. */
  taskConflictChecking?: boolean;
  /** Make new activity public. */
  makeNewTaskPublic?: boolean;
  /** Schedule separate activities. */
  schedulingSeparateTasks?: boolean;
  /** Prompt to schedule an task for new contact. */
  scheduleTaskForNewContact?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsPreferencesTaskPreferencesSchema: Schema<ActWebApiModelsPreferencesTaskPreferences> =
  s.object<ActWebApiModelsPreferencesTaskPreferences>(
    {
      clearingTasks: s.optional(s.lazy(() => clearingTasksSchema)),
      taskConflictChecking: s.optional(s.boolean()),
      makeNewTaskPublic: s.optional(s.boolean()),
      schedulingSeparateTasks: s.optional(s.boolean()),
      scheduleTaskForNewContact: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
