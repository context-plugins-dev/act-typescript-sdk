import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsPreferencesTaskDefaultPreferencesSchema,
  type ActWebApiModelsPreferencesTaskDefaultPreferences,
} from "./act-web-api-models-preferences-task-default-preferences.js";
import {
  actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema,
  type ActWebApiModelsTaskTypesTaskTypesHistoryType,
} from "./act-web-api-models-task-types-task-types-history-type.js";

export type ActWebApiModelsTaskTypesTaskType = {
  id?: number;
  name?: string;
  description?: string;
  isActive?: boolean;
  isCustom?: boolean;
  /** Indicate that the task type can be deleted. */
  isDeletable?: boolean;
  taskTypeGuid?: string;
  historyTypes?: ActWebApiModelsTaskTypesTaskTypesHistoryType[];
  defaultPreferences?: ActWebApiModelsPreferencesTaskDefaultPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTaskTypesTaskTypeSchema: Schema<ActWebApiModelsTaskTypesTaskType> =
  s.object<ActWebApiModelsTaskTypesTaskType>(
    {
      id: s.optional(s.int()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      isActive: s.optional(s.boolean()),
      isCustom: s.optional(s.boolean()),
      isDeletable: s.optional(s.boolean()),
      taskTypeGuid: s.optional(s.string()),
      historyTypes: s.optional(s.array(s.lazy(() => actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema))),
      defaultPreferences: s.optional(s.lazy(() => actWebApiModelsPreferencesTaskDefaultPreferencesSchema)),
    },
    { additionalProperties: s.json() },
  );
