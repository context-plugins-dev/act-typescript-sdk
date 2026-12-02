import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsGeographicsContactCountByLocationSchema,
  type ActWebApiModelsGeographicsContactCountByLocation,
} from "../models/act-web-api-models-geographics-contact-count-by-location.js";
import {
  actWebApiModelsGeographicsCountrySchema,
  type ActWebApiModelsGeographicsCountry,
} from "../models/act-web-api-models-geographics-country.js";
import {
  actWebApiModelsGeographicsMaskSchema,
  type ActWebApiModelsGeographicsMask,
} from "../models/act-web-api-models-geographics-mask.js";
import type { Servers } from "../servers.js";

export class Geographics {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete the phone number mask
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Geographics.GeographicsDeletePhoneMask6E1968FcError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  geographicsDeletePhoneMask6E1968Fc(
    request: Geographics.GeographicsDeletePhoneMask6E1968FcRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Geographics.GeographicsDeletePhoneMask6E1968FcError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/geographics/phonenumber/masks/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Geographics.GeographicsDeletePhoneMask6E1968FcError,
      },
      options,
    );
  }

  /**
   * Get all geolocation codes for a given contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Geographics.GeographicsGetContactGeolocations88Fa78BaError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  geographicsGetContactGeolocations88Fa78Ba(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsGeographicsContactCountByLocation[],
    Geographics.GeographicsGetContactGeolocations88Fa78BaError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/geographics/contact-geolocation"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsGeographicsContactCountByLocationSchema)),
        },
        errorFactory: Geographics.GeographicsGetContactGeolocations88Fa78BaError,
      },
      options,
    );
  }

  /**
   * Get all countries with phone format masks matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Geographics.GeographicsGetCountries36346831Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  geographicsGetCountries36346831(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGeographicsCountry[], Geographics.GeographicsGetCountries36346831Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/geographics/phonenumber/countries"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsGeographicsCountrySchema)) },
        errorFactory: Geographics.GeographicsGetCountries36346831Error,
      },
      options,
    );
  }

  /**
   * Get all phone format mask matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Geographics.GeographicsGetPhoneFormatsDf3Dde31Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  geographicsGetPhoneFormatsDf3Dde31(
    request: Geographics.GeographicsGetPhoneFormatsDf3Dde31Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGeographicsMask[], Geographics.GeographicsGetPhoneFormatsDf3Dde31Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/geographics/phonenumber/masks"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "refresh", value: request.refresh, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsGeographicsMaskSchema)) },
        errorFactory: Geographics.GeographicsGetPhoneFormatsDf3Dde31Error,
      },
      options,
    );
  }

  /**
   * Set the phone number mask to be the default
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Geographics.GeographicsPutDefaultPhoneMaskB645F864Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  geographicsPutDefaultPhoneMaskB645F864(
    request: Geographics.GeographicsPutDefaultPhoneMaskB645F864Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGeographicsMask, Geographics.GeographicsPutDefaultPhoneMaskB645F864Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/geographics/phonenumber/default-masks/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsGeographicsMaskSchema },
        errorFactory: Geographics.GeographicsPutDefaultPhoneMaskB645F864Error,
      },
      options,
    );
  }
}

export namespace Geographics {
  export type GeographicsDeletePhoneMask6E1968FcRequest = {
    /** The unique identifier (id) for a given mask. */
    id: string;
  };

  export class GeographicsDeletePhoneMask6E1968FcError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GeographicsDeletePhoneMask6E1968FcError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class GeographicsGetContactGeolocations88Fa78BaError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GeographicsGetContactGeolocations88Fa78BaError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class GeographicsGetCountries36346831Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GeographicsGetCountries36346831Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GeographicsGetPhoneFormatsDf3Dde31Request = {
    /** Refreshing the Act! phone format mask cache. */
    refresh?: boolean;
  };

  export class GeographicsGetPhoneFormatsDf3Dde31Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GeographicsGetPhoneFormatsDf3Dde31Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GeographicsPutDefaultPhoneMaskB645F864Request = {
    /** The unique identifier (id) for a given mask. */
    id: string;
  };

  export class GeographicsPutDefaultPhoneMaskB645F864Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GeographicsPutDefaultPhoneMaskB645F864Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
