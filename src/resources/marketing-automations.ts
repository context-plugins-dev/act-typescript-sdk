import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsMarketingAutomationCampaignResultSchema,
  type ActWebApiModelsMarketingAutomationCampaignResult,
} from "../models/act-web-api-models-marketing-automation-campaign-result.js";
import {
  actWebApiModelsMarketingAutomationCampaignSchema,
  type ActWebApiModelsMarketingAutomationCampaign,
} from "../models/act-web-api-models-marketing-automation-campaign.js";
import {
  actWebApiModelsMarketingAutomationMarketingAutomationEmailSchema,
  type ActWebApiModelsMarketingAutomationMarketingAutomationEmail,
} from "../models/act-web-api-models-marketing-automation-marketing-automation-email.js";
import type { Servers } from "../servers.js";

export class MarketingAutomations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get all Campaign Results matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MarketingAutomations.MarketingAutomationsGetCampaignResults2Dd93C76Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  marketingAutomationsGetCampaignResults2Dd93C76(
    request: MarketingAutomations.MarketingAutomationsGetCampaignResults2Dd93C76Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMarketingAutomationCampaignResult[],
    MarketingAutomations.MarketingAutomationsGetCampaignResults2Dd93C76Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{id}/campaign-results"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMarketingAutomationCampaignResultSchema)),
        },
        errorFactory: MarketingAutomations.MarketingAutomationsGetCampaignResults2Dd93C76Error,
      },
      options,
    );
  }

  /**
   * Get all Campaign matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MarketingAutomations.MarketingAutomationsGetCampaign29De6BdcError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  marketingAutomationsGetCampaign29De6Bdc(
    request: MarketingAutomations.MarketingAutomationsGetCampaign29De6BdcRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMarketingAutomationCampaign[],
    MarketingAutomations.MarketingAutomationsGetCampaign29De6BdcError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{id}/campaigns"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMarketingAutomationCampaignSchema)),
        },
        errorFactory: MarketingAutomations.MarketingAutomationsGetCampaign29De6BdcError,
      },
      options,
    );
  }

  /**
   * Create a new Marketing Automation Email
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link MarketingAutomations.MarketingAutomationsPostEmail60Dbc5D7Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  marketingAutomationsPostEmail60Dbc5D7(
    request: MarketingAutomations.MarketingAutomationsPostEmail60Dbc5D7Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMarketingAutomationMarketingAutomationEmail,
    MarketingAutomations.MarketingAutomationsPostEmail60Dbc5D7Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/MarketingAutomations"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "emailId", value: request.emailId, schema: s.string() },
            { name: "campaignId", value: request.campaignId, schema: s.string() },
            { name: "campaignName", value: request.campaignName, schema: s.string() },
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "contacts", value: request.contacts, schema: s.optional(s.array(s.string())) },
            { name: "receiverEmail", value: request.receiverEmail, schema: s.optional(s.string()) },
            { name: "senderEmail", value: request.senderEmail, schema: s.optional(s.string()) },
            { name: "sendDate", value: request.sendDate, schema: s.optional(s.dateTime()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            { name: "url", value: request.url, schema: s.optional(s.string()) },
            { name: "jumpUrl", value: request.jumpUrl, schema: s.optional(s.string()) },
            { name: "clicks", value: request.clicks, schema: s.optional(s.boolean()) },
            { name: "clickDate", value: request.clickDate, schema: s.optional(s.dateTime()) },
            { name: "opens", value: request.opens, schema: s.optional(s.boolean()) },
            { name: "openDate", value: request.openDate, schema: s.optional(s.dateTime()) },
            { name: "bounced", value: request.bounced, schema: s.optional(s.boolean()) },
            { name: "unsubscribed", value: request.unsubscribed, schema: s.optional(s.boolean()) },
            { name: "complained", value: request.complained, schema: s.optional(s.boolean()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMarketingAutomationMarketingAutomationEmailSchema },
        errorFactory: MarketingAutomations.MarketingAutomationsPostEmail60Dbc5D7Error,
      },
      options,
    );
  }
}

export namespace MarketingAutomations {
  export type MarketingAutomationsGetCampaignResults2Dd93C76Request = {
    /** The unique identifier (id) for a given contact. */
    id: string;
  };

  export class MarketingAutomationsGetCampaignResults2Dd93C76Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MarketingAutomationsGetCampaignResults2Dd93C76Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MarketingAutomationsGetCampaign29De6BdcRequest = {
    /** The unique identifier (id) for a given contact. */
    id: string;
  };

  export class MarketingAutomationsGetCampaign29De6BdcError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MarketingAutomationsGetCampaign29De6BdcError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MarketingAutomationsPostEmail60Dbc5D7Request = {
    /** The unique identifier (id) for this email. */
    emailId: string;
    /** The unique identifier (id) for this campaign. */
    campaignId: string;
    /** The friendly name of the campaign. */
    campaignName: string;
    /** Unique identifier. */
    id?: string;
    contacts?: string[];
    receiverEmail?: string;
    senderEmail?: string;
    sendDate?: Date;
    subject?: string;
    url?: string;
    jumpUrl?: string;
    clicks?: boolean;
    clickDate?: Date;
    opens?: boolean;
    openDate?: Date;
    /** When an email message cannot be delivered to an email address */
    bounced?: boolean;
    /** Cancel from an electronic mailing list. */
    unsubscribed?: boolean;
    /** A statement that a situation is unsatisfactory or unacceptable */
    complained?: boolean;
    isPrivate?: boolean;
  };

  export class MarketingAutomationsPostEmail60Dbc5D7Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MarketingAutomationsPostEmail60Dbc5D7Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
