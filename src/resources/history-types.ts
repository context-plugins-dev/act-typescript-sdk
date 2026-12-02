import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsMetaDataTypeCodesActivityTypeSchema,
  type ActWebApiModelsMetaDataTypeCodesActivityType,
} from "../models/act-web-api-models-meta-data-type-codes-activity-type.js";
import {
  actWebApiModelsMetaDataTypeCodesHistoryTypeSchema,
  type ActWebApiModelsMetaDataTypeCodesHistoryType,
} from "../models/act-web-api-models-meta-data-type-codes-history-type.js";
import type { Servers } from "../servers.js";

export class HistoryTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Deprecated (Please use '/api/history-types/{name}' instead)
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link HistoryTypes.HistoryTypesGetDeprecatedHistoryTypeByName3232927FError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  historyTypesGetDeprecatedHistoryTypeByName3232927F(
    request: HistoryTypes.HistoryTypesGetDeprecatedHistoryTypeByName3232927FRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesActivityType[],
    HistoryTypes.HistoryTypesGetDeprecatedHistoryTypeByName3232927FError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/historytypes/{name}"),
        auth: noneAuth,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMetaDataTypeCodesActivityTypeSchema)),
        },
        errorFactory: HistoryTypes.HistoryTypesGetDeprecatedHistoryTypeByName3232927FError,
      },
      options,
    );
  }

  /**
   * Deprecated (Please use '/api/history-types' instead)
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link HistoryTypes.HistoryTypesGetDeprecatedHistoryTypes76F493AbError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  historyTypesGetDeprecatedHistoryTypes76F493Ab(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesHistoryType[],
    HistoryTypes.HistoryTypesGetDeprecatedHistoryTypes76F493AbError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/historytypes"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMetaDataTypeCodesHistoryTypeSchema)),
        },
        errorFactory: HistoryTypes.HistoryTypesGetDeprecatedHistoryTypes76F493AbError,
      },
      options,
    );
  }

  /**
   * Get a specific history type
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link HistoryTypes.HistoryTypesGetHistoryTypeById4E0Af16EError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyTypesGetHistoryTypeById4E0Af16E(
    request: HistoryTypes.HistoryTypesGetHistoryTypeById4E0Af16ERequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesHistoryType,
    HistoryTypes.HistoryTypesGetHistoryTypeById4E0Af16EError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/history-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataTypeCodesHistoryTypeSchema },
        errorFactory: HistoryTypes.HistoryTypesGetHistoryTypeById4E0Af16EError,
      },
      options,
    );
  }

  /**
   * Gets all history types for a specific tasks type by id
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link HistoryTypes.HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyTypesGetHistoryTypesByTaskTypeIdC004Badf(
    request: HistoryTypes.HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesHistoryType[],
    HistoryTypes.HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/task-types/{id}/history-types"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMetaDataTypeCodesHistoryTypeSchema)),
        },
        errorFactory: HistoryTypes.HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfError,
      },
      options,
    );
  }

  /**
   * Gets all history types
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link HistoryTypes.HistoryTypesGetHistoryTypes2691B741Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyTypesGetHistoryTypes2691B741(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesHistoryType[],
    HistoryTypes.HistoryTypesGetHistoryTypes2691B741Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/history-types"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMetaDataTypeCodesHistoryTypeSchema)),
        },
        errorFactory: HistoryTypes.HistoryTypesGetHistoryTypes2691B741Error,
      },
      options,
    );
  }
}

export namespace HistoryTypes {
  export type HistoryTypesGetDeprecatedHistoryTypeByName3232927FRequest = {
    /** The name of the history document type. */
    name: string;
  };

  export class HistoryTypesGetDeprecatedHistoryTypeByName3232927FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryTypesGetDeprecatedHistoryTypeByName3232927FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class HistoryTypesGetDeprecatedHistoryTypes76F493AbError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<HistoryTypesGetDeprecatedHistoryTypes76F493AbError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryTypesGetHistoryTypeById4E0Af16ERequest = {
    /** The unique identifier (id) for a given history type. */
    id: number;
  };

  export class HistoryTypesGetHistoryTypeById4E0Af16EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryTypesGetHistoryTypeById4E0Af16EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfRequest = {
    /** The unique identifier (id) for a given activity type. */
    id: number;
  };

  export class HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class HistoryTypesGetHistoryTypes2691B741Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<HistoryTypesGetHistoryTypes2691B741Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
