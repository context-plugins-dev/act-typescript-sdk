import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsDatabaseCurrencySchema,
  type ActWebApiModelsDatabaseCurrency,
} from "../models/act-web-api-models-database-currency.js";
import {
  actWebApiModelsUtilitiesLicenseInfoSchema,
  type ActWebApiModelsUtilitiesLicenseInfo,
} from "../models/act-web-api-models-utilities-license-info.js";
import {
  actWebApiModelsUtilitiesSystemInfoSchema,
  type ActWebApiModelsUtilitiesSystemInfo,
} from "../models/act-web-api-models-utilities-system-info.js";
import type { Servers } from "../servers.js";

export class System {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get a list of currency symbol from system regional settings
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link System.SystemGetMultilanguageCurrencies56F2B4EdError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  systemGetMultilanguageCurrencies56F2B4Ed(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsDatabaseCurrency[], System.SystemGetMultilanguageCurrencies56F2B4EdError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/multilanguage/currencies"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsDatabaseCurrencySchema)) },
        errorFactory: System.SystemGetMultilanguageCurrencies56F2B4EdError,
      },
      options,
    );
  }

  /**
   * Deprecated (Please use 'api/multilanguage/currencies/current' instead)
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link System.SystemGetMultilanguageCurrencyDeprecatedF1F71F04Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  systemGetMultilanguageCurrencyDeprecatedF1F71F04(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsDatabaseCurrency,
    System.SystemGetMultilanguageCurrencyDeprecatedF1F71F04Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/multilanguage/currency"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsDatabaseCurrencySchema },
        errorFactory: System.SystemGetMultilanguageCurrencyDeprecatedF1F71F04Error,
      },
      options,
    );
  }

  /**
   * Gets the configured culture settings for the database
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link System.SystemGetMultilanguageCurrency403C990DError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  systemGetMultilanguageCurrency403C990D(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsDatabaseCurrency, System.SystemGetMultilanguageCurrency403C990DError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/multilanguage/currencies/current"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsDatabaseCurrencySchema },
        errorFactory: System.SystemGetMultilanguageCurrency403C990DError,
      },
      options,
    );
  }

  /**
   * Gets the registered Act!
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link System.SystemGetSerialNumberD9Ef7725Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  systemGetSerialNumberD9Ef7725(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUtilitiesLicenseInfo, System.SystemGetSerialNumberD9Ef7725Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/registration"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUtilitiesLicenseInfoSchema },
        errorFactory: System.SystemGetSerialNumberD9Ef7725Error,
      },
      options,
    );
  }

  /**
   * Gets version information for Act! and the Web API
   *
   * @returns OK
   *
   * @throws {@link System.SystemGetVersion2833248CError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  systemGetVersion2833248C(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUtilitiesSystemInfo, System.SystemGetVersion2833248CError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/system"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUtilitiesSystemInfoSchema },
        errorFactory: System.SystemGetVersion2833248CError,
      },
      options,
    );
  }
}

export namespace System {
  export class SystemGetMultilanguageCurrencies56F2B4EdError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SystemGetMultilanguageCurrencies56F2B4EdError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class SystemGetMultilanguageCurrencyDeprecatedF1F71F04Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemGetMultilanguageCurrencyDeprecatedF1F71F04Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class SystemGetMultilanguageCurrency403C990DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemGetMultilanguageCurrency403C990DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class SystemGetSerialNumberD9Ef7725Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SystemGetSerialNumberD9Ef7725Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class SystemGetVersion2833248CError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SystemGetVersion2833248CError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
