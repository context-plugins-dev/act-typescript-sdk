import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action that will trigger the webhook. */
export const TriggerEventActWebApiModelsWebHooksRegistrationViewModel = {
  Alarms: "Alarms",
  Created: "Created",
  Updated: "Updated",
} as const;
export type TriggerEventActWebApiModelsWebHooksRegistrationViewModel =
  | (typeof TriggerEventActWebApiModelsWebHooksRegistrationViewModel)[keyof typeof TriggerEventActWebApiModelsWebHooksRegistrationViewModel]
  | (string & {});

export const triggerEventActWebApiModelsWebHooksRegistrationViewModelSchema: EnumSchema<TriggerEventActWebApiModelsWebHooksRegistrationViewModel> =
  s.enumOf<TriggerEventActWebApiModelsWebHooksRegistrationViewModel>(
    TriggerEventActWebApiModelsWebHooksRegistrationViewModel,
  );
