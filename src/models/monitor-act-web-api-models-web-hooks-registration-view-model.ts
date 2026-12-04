import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The entity that the webhook will monitor and raise events for. */
export const MonitorActWebApiModelsWebHooksRegistrationViewModel = {
  Activities: "Activities",
  Companies: "Companies",
  Contacts: "Contacts",
  Fields: "Fields",
  Groups: "Groups",
  History: "History",
  Opportunities: "Opportunities",
  Products: "Products",
  Custom: "Custom",
} as const;
export type MonitorActWebApiModelsWebHooksRegistrationViewModel =
  | (typeof MonitorActWebApiModelsWebHooksRegistrationViewModel)[keyof typeof MonitorActWebApiModelsWebHooksRegistrationViewModel]
  | (string & {});

export const monitorActWebApiModelsWebHooksRegistrationViewModelSchema: EnumSchema<MonitorActWebApiModelsWebHooksRegistrationViewModel> =
  s.enumOf<MonitorActWebApiModelsWebHooksRegistrationViewModel>(
    MonitorActWebApiModelsWebHooksRegistrationViewModel,
  );
