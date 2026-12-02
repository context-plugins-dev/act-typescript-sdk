import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action that will trigger the webhook. */
export const TriggerEvent1 = {
  Alarms: "Alarms",
  Created: "Created",
  Updated: "Updated",
} as const;
export type TriggerEvent1 = (typeof TriggerEvent1)[keyof typeof TriggerEvent1] | (string & {});

export const triggerEvent1Schema: EnumSchema<TriggerEvent1> = s.enumOf<TriggerEvent1>(TriggerEvent1);
