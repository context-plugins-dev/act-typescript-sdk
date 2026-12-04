import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsCustomEntitySchema,
  type ActWebApiModelsCustomEntity,
} from "../models/act-web-api-models-custom-entity.js";
import type { Servers } from "../servers.js";

export class CustomEntities {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing custom entity
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link CustomEntities.CustomEntitiesDeleteB426Ab4BError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  customEntitiesDeleteB426Ab4B(
    request: CustomEntities.CustomEntitiesDeleteB426Ab4BRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, CustomEntities.CustomEntitiesDeleteB426Ab4BError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/custom/entities/{entityName}/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "entityName", value: request.entityName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: CustomEntities.CustomEntitiesDeleteB426Ab4BError,
      },
      options,
    );
  }

  /**
   * Get all custom entity data matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link CustomEntities.CustomEntitiesGet534E3316Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  customEntitiesGet534E3316(
    request: CustomEntities.CustomEntitiesGet534E3316Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCustomEntity[], CustomEntities.CustomEntitiesGet534E3316Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/custom/entities/{entityName}"),
        auth: noneAuth,
        pathParams: [{ name: "entityName", value: request.entityName, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsCustomEntitySchema)) },
        errorFactory: CustomEntities.CustomEntitiesGet534E3316Error,
      },
      options,
    );
  }

  /**
   * Get a specific custom entity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link CustomEntities.CustomEntitiesGetE50407CcError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  customEntitiesGetE50407Cc(
    request: CustomEntities.CustomEntitiesGetE50407CcRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCustomEntity, CustomEntities.CustomEntitiesGetE50407CcError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/custom/entities/{entityName}/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "entityName", value: request.entityName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsCustomEntitySchema },
        errorFactory: CustomEntities.CustomEntitiesGetE50407CcError,
      },
      options,
    );
  }

  /**
   * Create a new custom entity
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link CustomEntities.CustomEntitiesPost4Be499F1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  customEntitiesPost4Be499F1(
    request: CustomEntities.CustomEntitiesPost4Be499F1Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCustomEntity, CustomEntities.CustomEntitiesPost4Be499F1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/custom/entities/{entityName}"),
        auth: noneAuth,
        pathParams: [{ name: "entityName", value: request.entityName, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.record(s.string(), s.record(s.string(), s.unknown())),
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsCustomEntitySchema },
        errorFactory: CustomEntities.CustomEntitiesPost4Be499F1Error,
      },
      options,
    );
  }

  /**
   * Create a new custom entity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link CustomEntities.CustomEntitiesPutE2Ee1D22Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  customEntitiesPutE2Ee1D22(
    request: CustomEntities.CustomEntitiesPutE2Ee1D22Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCustomEntity, CustomEntities.CustomEntitiesPutE2Ee1D22Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/custom/entities/{entityName}/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "entityName", value: request.entityName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.record(s.string(), s.record(s.string(), s.unknown())),
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsCustomEntitySchema },
        errorFactory: CustomEntities.CustomEntitiesPutE2Ee1D22Error,
      },
      options,
    );
  }
}

export namespace CustomEntities {
  export type CustomEntitiesDeleteB426Ab4BRequest = {
    /** The name of the custom entity. */
    entityName: string;
    /** The unique identifier (id) for a given custom entity. */
    id: string;
  };

  export class CustomEntitiesDeleteB426Ab4BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomEntitiesDeleteB426Ab4BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CustomEntitiesGet534E3316Request = {
    /** The name of the custom entity. */
    entityName: string;
  };

  export class CustomEntitiesGet534E3316Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomEntitiesGet534E3316Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CustomEntitiesGetE50407CcRequest = {
    /** The name of the custom entity. */
    entityName: string;
    /** The unique identifier (id) for a given custom entity. */
    id: string;
  };

  export class CustomEntitiesGetE50407CcError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomEntitiesGetE50407CcError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CustomEntitiesPost4Be499F1Request = {
    /** The name of the custom entity. */
    entityName: string;
    /** The company definition. */
    body: Record<string, Record<string, unknown>>;
  };

  export class CustomEntitiesPost4Be499F1Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomEntitiesPost4Be499F1Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CustomEntitiesPutE2Ee1D22Request = {
    /** The name of the custom entity. */
    entityName: string;
    /** The unique identifier (id) for a given custom entity. */
    id: string;
    /** The company definition. */
    body: Record<string, Record<string, unknown>>;
  };

  export class CustomEntitiesPutE2Ee1D22Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CustomEntitiesPutE2Ee1D22Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
