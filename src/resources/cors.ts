import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Servers } from "../servers.js";

export class Cors {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Remove a cors entry from the cors customer config (web.customer.config)
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Cors.CorsDeleteAllowedCorsOriginC0A842D5Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  corsDeleteAllowedCorsOriginC0A842D5(
    request: Cors.CorsDeleteAllowedCorsOriginC0A842D5Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Cors.CorsDeleteAllowedCorsOriginC0A842D5Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/Cors/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Cors.CorsDeleteAllowedCorsOriginC0A842D5Error,
      },
      options,
    );
  }

  /**
   * Cors get allowed cors 656 A6DCA
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Cors.CorsGetAllowedCors656A6DcaError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  corsGetAllowedCors656A6Dca(
    options?: RequestOptions,
  ): ApiPromise<string, Cors.CorsGetAllowedCors656A6DcaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/Cors"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Cors.CorsGetAllowedCors656A6DcaError,
      },
      options,
    );
  }

  /**
   * Cors get allowed cors 949584 D1
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Cors.CorsGetAllowedCors949584D1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  corsGetAllowedCors949584D1(
    request: Cors.CorsGetAllowedCors949584D1Request,
    options?: RequestOptions,
  ): ApiPromise<string, Cors.CorsGetAllowedCors949584D1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/Cors/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Cors.CorsGetAllowedCors949584D1Error,
      },
      options,
    );
  }

  /**
   * Add a cors entry to the cors customer config (web.customer.config)
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Cors.CorsPutAllowedCorsOriginFd355C2FError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  corsPutAllowedCorsOriginFd355C2F(
    request: Cors.CorsPutAllowedCorsOriginFd355C2FRequest,
    options?: RequestOptions,
  ): ApiPromise<string, Cors.CorsPutAllowedCorsOriginFd355C2FError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/Cors/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.string() },
        errorFactory: Cors.CorsPutAllowedCorsOriginFd355C2FError,
      },
      options,
    );
  }
}

export namespace Cors {
  export type CorsDeleteAllowedCorsOriginC0A842D5Request = {
    /** The cors domain entry. sample( http://mydomain:8080) */
    id: string;
  };

  export class CorsDeleteAllowedCorsOriginC0A842D5Error extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CorsDeleteAllowedCorsOriginC0A842D5Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class CorsGetAllowedCors656A6DcaError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CorsGetAllowedCors656A6DcaError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CorsGetAllowedCors949584D1Request = {
    id: string;
  };

  export class CorsGetAllowedCors949584D1Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CorsGetAllowedCors949584D1Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CorsPutAllowedCorsOriginFd355C2FRequest = {
    /** The cors domain entry. sample( http://mydomain:8080) */
    id: string;
  };

  export class CorsPutAllowedCorsOriginFd355C2FError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CorsPutAllowedCorsOriginFd355C2FError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
