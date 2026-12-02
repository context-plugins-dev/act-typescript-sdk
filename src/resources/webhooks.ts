import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsWebHooksRegistrationViewModelSchema,
  type ActWebApiModelsWebHooksRegistrationViewModel,
} from "../models/act-web-api-models-web-hooks-registration-view-model.js";
import { monitorSchema, type Monitor } from "../models/monitor.js";
import { triggerEventSchema, type TriggerEvent } from "../models/trigger-event.js";
import type { Servers } from "../servers.js";

export class Webhooks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Continue a suspended webhook
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Webhooks.WebhooksContinue511537A0Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  webhooksContinue511537A0(
    request: Webhooks.WebhooksContinue511537A0Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Webhooks.WebhooksContinue511537A0Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/webhooks/{id}/continue"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Webhooks.WebhooksContinue511537A0Error,
      },
      options,
    );
  }

  /**
   * Delete an existing webhook
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Webhooks.WebhooksDelete649F8293Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  webhooksDelete649F8293(
    request: Webhooks.WebhooksDelete649F8293Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Webhooks.WebhooksDelete649F8293Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/webhooks/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Webhooks.WebhooksDelete649F8293Error,
      },
      options,
    );
  }

  /**
   * Get all webhooks matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Webhooks.WebhooksGet3F017Bc6Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  webhooksGet3F017Bc6(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel[], Webhooks.WebhooksGet3F017Bc6Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/webhooks"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsWebHooksRegistrationViewModelSchema)),
        },
        errorFactory: Webhooks.WebhooksGet3F017Bc6Error,
      },
      options,
    );
  }

  /**
   * Get a specific webhook
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Webhooks.WebhooksGet8857Fc56Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  webhooksGet8857Fc56(
    request: Webhooks.WebhooksGet8857Fc56Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksGet8857Fc56Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/webhooks/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsWebHooksRegistrationViewModelSchema },
        errorFactory: Webhooks.WebhooksGet8857Fc56Error,
      },
      options,
    );
  }

  /**
   * Update (Partial) an already existing webhook
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Webhooks.WebhooksPatchB8C243E8Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  webhooksPatchB8C243E8(
    request: Webhooks.WebhooksPatchB8C243E8Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksPatchB8C243E8Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/webhooks/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "monitor", value: request.monitor, schema: s.optional(s.lazy(() => monitorSchema)) },
            {
              name: "triggerEvent",
              value: request.triggerEvent,
              schema: s.optional(s.lazy(() => triggerEventSchema)),
            },
            { name: "monitorName", value: request.monitorName, schema: s.optional(s.string()) },
            { name: "queryOption", value: request.queryOption, schema: s.optional(s.string()) },
            { name: "callbackUrl", value: request.callbackUrl, schema: s.optional(s.string()) },
            { name: "callbackId", value: request.callbackId, schema: s.optional(s.string()) },
            { name: "callbackToken", value: request.callbackToken, schema: s.optional(s.string()) },
            { name: "certHashString", value: request.certHashString, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsWebHooksRegistrationViewModelSchema },
        errorFactory: Webhooks.WebhooksPatchB8C243E8Error,
      },
      options,
    );
  }

  /**
   * Create a webhook
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Webhooks.WebhooksPostEe3Ccfa8Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  webhooksPostEe3Ccfa8(
    request: Webhooks.WebhooksPostEe3Ccfa8Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksPostEe3Ccfa8Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/webhooks"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "monitor", value: request.monitor, schema: s.optional(s.lazy(() => monitorSchema)) },
            {
              name: "triggerEvent",
              value: request.triggerEvent,
              schema: s.optional(s.lazy(() => triggerEventSchema)),
            },
            { name: "monitorName", value: request.monitorName, schema: s.optional(s.string()) },
            { name: "queryOption", value: request.queryOption, schema: s.optional(s.string()) },
            { name: "callbackUrl", value: request.callbackUrl, schema: s.optional(s.string()) },
            { name: "callbackId", value: request.callbackId, schema: s.optional(s.string()) },
            { name: "callbackToken", value: request.callbackToken, schema: s.optional(s.string()) },
            { name: "certHashString", value: request.certHashString, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsWebHooksRegistrationViewModelSchema },
        errorFactory: Webhooks.WebhooksPostEe3Ccfa8Error,
      },
      options,
    );
  }

  /**
   * Update the current user's registrations with a new token
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Webhooks.WebhooksPutTokenResetC1A718D3Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  webhooksPutTokenResetC1A718D3(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksPutTokenResetC1A718D3Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/webhooks/reset-token"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsWebHooksRegistrationViewModelSchema },
        errorFactory: Webhooks.WebhooksPutTokenResetC1A718D3Error,
      },
      options,
    );
  }

  /**
   * Update a webhook
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Webhooks.WebhooksPut20B03A3CError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  webhooksPut20B03A3C(
    request: Webhooks.WebhooksPut20B03A3CRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksPut20B03A3CError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/webhooks/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "monitor", value: request.monitor, schema: s.optional(s.lazy(() => monitorSchema)) },
            {
              name: "triggerEvent",
              value: request.triggerEvent,
              schema: s.optional(s.lazy(() => triggerEventSchema)),
            },
            { name: "monitorName", value: request.monitorName, schema: s.optional(s.string()) },
            { name: "queryOption", value: request.queryOption, schema: s.optional(s.string()) },
            { name: "callbackUrl", value: request.callbackUrl, schema: s.optional(s.string()) },
            { name: "callbackId", value: request.callbackId, schema: s.optional(s.string()) },
            { name: "callbackToken", value: request.callbackToken, schema: s.optional(s.string()) },
            { name: "certHashString", value: request.certHashString, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsWebHooksRegistrationViewModelSchema },
        errorFactory: Webhooks.WebhooksPut20B03A3CError,
      },
      options,
    );
  }

  /**
   * Suspend webhook
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Webhooks.WebhooksSuspendA12B132DError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  webhooksSuspendA12B132D(
    request: Webhooks.WebhooksSuspendA12B132DRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Webhooks.WebhooksSuspendA12B132DError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/webhooks/{id}/suspend"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Webhooks.WebhooksSuspendA12B132DError,
      },
      options,
    );
  }
}

export namespace Webhooks {
  export type WebhooksContinue511537A0Request = {
    /** The unique identifier (id) for a given webhook. */
    id: string;
  };

  export class WebhooksContinue511537A0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<WebhooksContinue511537A0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type WebhooksDelete649F8293Request = {
    /** The unique identifier (id) for a given webhook. */
    id: string;
  };

  export class WebhooksDelete649F8293Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<WebhooksDelete649F8293Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class WebhooksGet3F017Bc6Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<WebhooksGet3F017Bc6Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type WebhooksGet8857Fc56Request = {
    /** The unique identifier (id) for a given webhook. */
    id: string;
  };

  export class WebhooksGet8857Fc56Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<WebhooksGet8857Fc56Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type WebhooksPatchB8C243E8Request = {
    /** The unique identifier (id) for a given webhook. */
    id: string;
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
  };

  export class WebhooksPatchB8C243E8Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<WebhooksPatchB8C243E8Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type WebhooksPostEe3Ccfa8Request = {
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
  };

  export class WebhooksPostEe3Ccfa8Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<WebhooksPostEe3Ccfa8Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class WebhooksPutTokenResetC1A718D3Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<WebhooksPutTokenResetC1A718D3Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type WebhooksPut20B03A3CRequest = {
    /** The unique identifier (id) for a given webhook. */
    id: string;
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
  };

  export class WebhooksPut20B03A3CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<WebhooksPut20B03A3CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type WebhooksSuspendA12B132DRequest = {
    /** The unique identifier (id) for a given webhook. */
    id: string;
  };

  export class WebhooksSuspendA12B132DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<WebhooksSuspendA12B132DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
