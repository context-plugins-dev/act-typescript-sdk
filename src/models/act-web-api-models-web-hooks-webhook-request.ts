import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monitorSchema, type Monitor } from "./monitor.js";
import { triggerEventSchema, type TriggerEvent } from "./trigger-event.js";

/** WebhookRequest URL parameters */
export type ActWebApiModelsWebHooksWebhookRequest = {
  /** The entity the webhook will monitor. */
  monitor?: Monitor;
  /** WebhookRequest action on the monitored table. */
  triggerEvent?: TriggerEvent;
  /** The entity name the webhook will monitor (only need to set for custom tables. */
  monitorName?: string;
  /**
   * This defines a composite OData query options that can be used to perform query composition.
   * Currently this only supports $filter, $orderby, $top, $skip, and $count
   */
  queryOption?: string;
  /** The callback url that the webhook will send the response. */
  callbackUrl?: string;
  /** Client defined unique identifier (id) for this webhook. */
  callbackId?: string;
  /** The callback client secret. */
  callbackToken?: string;
  /**
   * The SHA1 hash value for the X.509v3 certificate as a hexadecimal string to verify https calls
   * to callback URL.
   */
  certHashString?: string;
  /** A brief description of why this webhook is being created. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsWebHooksWebhookRequestSchema: Schema<ActWebApiModelsWebHooksWebhookRequest> =
  s.object<ActWebApiModelsWebHooksWebhookRequest>(
    {
      monitor: s.optional(s.lazy(() => monitorSchema)),
      triggerEvent: s.optional(s.lazy(() => triggerEventSchema)),
      monitorName: s.optional(s.string()),
      queryOption: s.optional(s.string()),
      callbackUrl: s.optional(s.string()),
      callbackId: s.optional(s.string()),
      callbackToken: s.optional(s.string()),
      certHashString: s.optional(s.string()),
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
