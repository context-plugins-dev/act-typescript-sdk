import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  monitorActWebApiModelsWebHooksRegistrationViewModelSchema,
  type MonitorActWebApiModelsWebHooksRegistrationViewModel,
} from "./monitor-act-web-api-models-web-hooks-registration-view-model.js";
import {
  triggerEventActWebApiModelsWebHooksRegistrationViewModelSchema,
  type TriggerEventActWebApiModelsWebHooksRegistrationViewModel,
} from "./trigger-event-act-web-api-models-web-hooks-registration-view-model.js";

/** Provides information about the registered webhook. */
export type ActWebApiModelsWebHooksRegistrationViewModel = {
  /** The unique identifier (id) for this webhook. */
  id?: string;
  /** Gets the name of the webhook. */
  name?: string;
  /** The entity that the webhook will monitor and raise events for. */
  monitor?: MonitorActWebApiModelsWebHooksRegistrationViewModel;
  /** The action that will trigger the webhook. */
  triggerEvent?: TriggerEventActWebApiModelsWebHooksRegistrationViewModel;
  /** The entity name that the webhook will monitor and raise events for. */
  monitorName?: string;
  /**
   * This defines a composite OData query options that can be used to perform query composition.
   * Currently this only supports $filter, $orderby, $top, $skip, and $count
   */
  queryOption?: string;
  /** The unique identifier (id) for the user that this webhooks is registered. */
  userId?: string;
  /** The username that this webhook will broadcast triggered events. */
  username?: string;
  /** The database name where the webhook is monitoring for activity. */
  database?: string;
  /** The database server name where the webhook is monitoring for activity. */
  server?: string;
  /** The address of the authentication server issuing the token. */
  authority?: string;
  /** The resource URL that the webhook will monitor. */
  resourceUrl?: string;
  /** The callback url that the webhook will send the response. */
  callbackUrl?: string;
  /** Client defined unique identifier (id) for this webhook. */
  callbackId?: string;
  /** The date that the webhook was created. */
  created?: Date;
  /** The date that the webhook was modified. */
  edited?: Date;
  /** The date that the webhook was suspended. */
  suspended?: Date;
  /** The number of failed attempts that has occured. */
  failedAttempts?: number;
  /** The number of failed restarts that have occured after registration has been suspended. */
  failedRestarts?: number;
  /** The date of the last notification sent. */
  lastNotificationSent?: Date;
  /** A brief description of why this webhook is being created. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsWebHooksRegistrationViewModelSchema: Schema<ActWebApiModelsWebHooksRegistrationViewModel> =
  s.object<ActWebApiModelsWebHooksRegistrationViewModel>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      monitor: s.optional(s.lazy(() => monitorActWebApiModelsWebHooksRegistrationViewModelSchema)),
      triggerEvent: s.optional(s.lazy(() => triggerEventActWebApiModelsWebHooksRegistrationViewModelSchema)),
      monitorName: s.optional(s.string()),
      queryOption: s.optional(s.string()),
      userId: s.optional(s.string()),
      username: s.optional(s.string()),
      database: s.optional(s.string()),
      server: s.optional(s.string()),
      authority: s.optional(s.string()),
      resourceUrl: s.optional(s.string()),
      callbackUrl: s.optional(s.string()),
      callbackId: s.optional(s.string()),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      suspended: s.optional(s.dateTime()),
      failedAttempts: s.optional(s.int()),
      failedRestarts: s.optional(s.int()),
      lastNotificationSent: s.optional(s.dateTime()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
