import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsImportGenerateImportSchema,
  type ActWebApiModelsImportGenerateImport,
} from "../models/act-web-api-models-import-generate-import.js";
import {
  actWebApiModelsImportImportResultSchema,
  type ActWebApiModelsImportImportResult,
} from "../models/act-web-api-models-import-import-result.js";
import {
  actWebApiModelsImportMappingDataSchema,
  type ActWebApiModelsImportMappingData,
} from "../models/act-web-api-models-import-mapping-data.js";
import {
  actWebApiModelsImportResolvedMappingSchema,
  type ActWebApiModelsImportResolvedMapping,
} from "../models/act-web-api-models-import-resolved-mapping.js";
import { entityTypeSchema, type EntityType } from "../models/entity-type.js";
import type { Servers } from "../servers.js";

export class Import {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get import results
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Import.ImportGetImportResult0Bf82A0AError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  importGetImportResult0Bf82A0A(
    request: Import.ImportGetImportResult0Bf82A0ARequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsImportImportResult, Import.ImportGetImportResult0Bf82A0AError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/s3-import/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsImportImportResultSchema },
        errorFactory: Import.ImportGetImportResult0Bf82A0AError,
      },
      options,
    );
  }

  /**
   * Get list of target fields for mapping
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Import.ImportPostImportMappingC381049DError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  importPostImportMappingC381049D(
    request: Import.ImportPostImportMappingC381049DRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsImportMappingData, Import.ImportPostImportMappingC381049DError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/import/mapping/{entityType}"),
        auth: noneAuth,
        pathParams: [{ name: "entityType", value: request.entityType, schema: entityTypeSchema }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "headers", value: request.headers, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsImportMappingDataSchema },
        errorFactory: Import.ImportPostImportMappingC381049DError,
      },
      options,
    );
  }

  /**
   * Start import flow
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Import.ImportPostImportFf1F73F5Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  importPostImportFf1F73F5(
    request: Import.ImportPostImportFf1F73F5Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsImportGenerateImport, Import.ImportPostImportFf1F73F5Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/s3-import"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "mappings",
              value: request.mappings,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsImportResolvedMappingSchema))),
            },
            { name: "hasHeaders", value: request.hasHeaders, schema: s.optional(s.boolean()) },
            { name: "contentType", value: request.contentType, schema: s.optional(s.string()) },
            {
              name: "entityType",
              value: request.entityType,
              schema: s.optional(s.lazy(() => entityTypeSchema)),
            },
            { name: "tempFilePath", value: request.tempFilePath, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsImportGenerateImportSchema },
        errorFactory: Import.ImportPostImportFf1F73F5Error,
      },
      options,
    );
  }

  /**
   * Imports contact records from .csv file
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Import.ImportPostStartImport39Edcfd5Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  importPostStartImport39Edcfd5(
    request: Import.ImportPostStartImport39Edcfd5Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Import.ImportPostStartImport39Edcfd5Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/s3-import/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Import.ImportPostStartImport39Edcfd5Error,
      },
      options,
    );
  }
}

export namespace Import {
  export type ImportGetImportResult0Bf82A0ARequest = {
    /** Unique import identifier. */
    id: string;
  };

  export class ImportGetImportResult0Bf82A0AError extends ApiError {
    declare readonly payload:
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportGetImportResult0Bf82A0AError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ImportPostImportMappingC381049DRequest = {
    /** Type of entity (Contact, Company ectc.). */
    entityType: EntityType;
    /** Array of headers to map with fields */
    headers?: string[];
  };

  export class ImportPostImportMappingC381049DError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ImportPostImportMappingC381049DError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ImportPostImportFf1F73F5Request = {
    mappings?: ActWebApiModelsImportResolvedMapping[];
    hasHeaders?: boolean;
    contentType?: string;
    entityType?: EntityType;
    tempFilePath?: string;
  };

  export class ImportPostImportFf1F73F5Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ImportPostImportFf1F73F5Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ImportPostStartImport39Edcfd5Request = {
    /** Unique import identifier. */
    id: string;
  };

  export class ImportPostStartImport39Edcfd5Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ImportPostStartImport39Edcfd5Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
