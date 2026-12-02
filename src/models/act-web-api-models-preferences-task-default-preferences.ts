import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsPreferencesTaskTypeDropDownFieldPreferencesSchema,
  type ActWebApiModelsPreferencesTaskTypeDropDownFieldPreferences,
} from "./act-web-api-models-preferences-task-type-drop-down-field-preferences.js";

export type ActWebApiModelsPreferencesTaskDefaultPreferences = {
  /** Tasks type priority. */
  priority?: number;
  /** The number of minutes before the tasks starts. */
  reminder?: number;
  /** The number of minutes which the task with exists or lasts. */
  duration?: number;
  /** All day event. */
  isAllDayEvent?: boolean;
  /** Allow auto roll over to today. */
  autoRollover?: boolean;
  /**
   * Calendar hex color for a given task type [Green = #00b19e, Orange = #fe5000, Purple = #566bee,
   * Plum = #9d04b8, Blue = #03b3ff, Yellow = #e5cd48, Raspberry = #be2951, Emerald = #26906f,
   * DarkBlue = #008cc5, Grape = #263690] | <b>GET: api/preferences/task-types/color-palette</b>.
   */
  color?: string;
  taskDropDownFields?: ActWebApiModelsPreferencesTaskTypeDropDownFieldPreferences[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsPreferencesTaskDefaultPreferencesSchema: Schema<ActWebApiModelsPreferencesTaskDefaultPreferences> =
  s.object<ActWebApiModelsPreferencesTaskDefaultPreferences>(
    {
      priority: s.optional(s.int()),
      reminder: s.optional(s.int()),
      duration: s.optional(s.int()),
      isAllDayEvent: s.optional(s.boolean()),
      autoRollover: s.optional(s.boolean()),
      color: s.optional(s.string()),
      taskDropDownFields: s.optional(
        s.array(s.lazy(() => actWebApiModelsPreferencesTaskTypeDropDownFieldPreferencesSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
