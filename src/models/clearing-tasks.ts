import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** When clearing tasks. */
export const ClearingTasks = {
  Grey: "Grey",
  Strikeout: "Strikeout",
} as const;
export type ClearingTasks = (typeof ClearingTasks)[keyof typeof ClearingTasks] | (string & {});

export const clearingTasksSchema: EnumSchema<ClearingTasks> = s.enumOf<ClearingTasks>(ClearingTasks);
