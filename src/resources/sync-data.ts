import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsSyncDataActivitySyncInfoSchema,
  type ActWebApiModelsSyncDataActivitySyncInfo,
} from "../models/act-web-api-models-sync-data-activity-sync-info.js";
import type { Servers } from "../servers.js";

export class SyncData {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Refresh email integration cache for current user
   *
   * @returns Created indicates that the request resulted in a new resource created for
   * non-authenticated user before the response was sent.
   *
   * @throws {@link SyncData.SyncDataPostRefreshEmailIntegarionCache480299E9Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  syncDataPostRefreshEmailIntegarionCache480299E9(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SyncData.SyncDataPostRefreshEmailIntegarionCache480299E9Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/email-integration-cache-refresh"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SyncData.SyncDataPostRefreshEmailIntegarionCache480299E9Error,
      },
      options,
    );
  }

  /**
   * Get contacts identifiers by business emails
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SyncData.SyncDataPostSearchContactsByBusinessEmail094Fd90DError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  syncDataPostSearchContactsByBusinessEmail094Fd90D(
    request: SyncData.SyncDataPostSearchContactsByBusinessEmail094Fd90DRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, string>, SyncData.SyncDataPostSearchContactsByBusinessEmail094Fd90DError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/sync-data/search-contacts-by-business-email"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.array(s.string()) },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.string()) },
        errorFactory: SyncData.SyncDataPostSearchContactsByBusinessEmail094Fd90DError,
      },
      options,
    );
  }

  /**
   * Find existed calendar identifiers with related external ids
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SyncData.SyncDataPostSearchSyncedCalendarUidsAc7119F4Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  syncDataPostSearchSyncedCalendarUidsAc7119F4(
    request: SyncData.SyncDataPostSearchSyncedCalendarUidsAc7119F4Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsSyncDataActivitySyncInfo[],
    SyncData.SyncDataPostSearchSyncedCalendarUidsAc7119F4Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/sync-data/search-synced-calendar-uids"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.array(s.string()) },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsSyncDataActivitySyncInfoSchema)),
        },
        errorFactory: SyncData.SyncDataPostSearchSyncedCalendarUidsAc7119F4Error,
      },
      options,
    );
  }

  /**
   * Find existed identifiers
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SyncData.SyncDataPostSearchSyncedExternalId8F2C702DError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  syncDataPostSearchSyncedExternalId8F2C702D(
    request: SyncData.SyncDataPostSearchSyncedExternalId8F2C702DRequest,
    options?: RequestOptions,
  ): ApiPromise<string[], SyncData.SyncDataPostSearchSyncedExternalId8F2C702DError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/sync-data/search-synced-external-ids"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.array(s.string()) },
      },
      {
        success: { kind: "json", schema: s.array(s.string()) },
        errorFactory: SyncData.SyncDataPostSearchSyncedExternalId8F2C702DError,
      },
      options,
    );
  }
}

export namespace SyncData {
  export class SyncDataPostRefreshEmailIntegarionCache480299E9Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SyncDataPostRefreshEmailIntegarionCache480299E9Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SyncDataPostSearchContactsByBusinessEmail094Fd90DRequest = {
    /** Array of business emails. */
    body: string[];
  };

  export class SyncDataPostSearchContactsByBusinessEmail094Fd90DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SyncDataPostSearchContactsByBusinessEmail094Fd90DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SyncDataPostSearchSyncedCalendarUidsAc7119F4Request = {
    /** Array of calendar uids. */
    body: string[];
  };

  export class SyncDataPostSearchSyncedCalendarUidsAc7119F4Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SyncDataPostSearchSyncedCalendarUidsAc7119F4Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SyncDataPostSearchSyncedExternalId8F2C702DRequest = {
    /** Array of external ids. */
    body: string[];
  };

  export class SyncDataPostSearchSyncedExternalId8F2C702DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SyncDataPostSearchSyncedExternalId8F2C702DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
