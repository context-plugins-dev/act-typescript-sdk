import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** WebhookRequest action on the monitored table. */
export const TriggerEvent = {
  Alarms: "Alarms",
  Created: "Created",
  Updated: "Updated",
} as const;
export type TriggerEvent = (typeof TriggerEvent)[keyof typeof TriggerEvent] | (string & {});

export const triggerEventSchema: EnumSchema<TriggerEvent> = s.enumOf<TriggerEvent>(TriggerEvent);
