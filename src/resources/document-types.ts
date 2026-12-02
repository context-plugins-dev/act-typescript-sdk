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

export class DocumentTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get a specific history document type by name
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link DocumentTypes.DocumentTypesGetHistoryTypesByDocumentType82E4F41AError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentTypesGetHistoryTypesByDocumentType82E4F41A(
    request: DocumentTypes.DocumentTypesGetHistoryTypesByDocumentType82E4F41ARequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesHistoryType,
    DocumentTypes.DocumentTypesGetHistoryTypesByDocumentType82E4F41AError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/documents/history-types/{name}"),
        auth: noneAuth,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataTypeCodesHistoryTypeSchema },
        errorFactory: DocumentTypes.DocumentTypesGetHistoryTypesByDocumentType82E4F41AError,
      },
      options,
    );
  }

  /**
   * Gets all document history types
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link DocumentTypes.DocumentTypesGetHistoryTypesByDocumentTypes9824C3CaError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentTypesGetHistoryTypesByDocumentTypes9824C3Ca(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesHistoryType[],
    DocumentTypes.DocumentTypesGetHistoryTypesByDocumentTypes9824C3CaError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/documents/history-types"),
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
        errorFactory: DocumentTypes.DocumentTypesGetHistoryTypesByDocumentTypes9824C3CaError,
      },
      options,
    );
  }

  /**
   * Deprecated (Please use '/api/documents/history-types/{name}' instead)
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  documentTypesGetLibraryDocumentHistoryTypeByName59C45724(
    request: DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesActivityType[],
    DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/documents/historytypes/{name}"),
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
        errorFactory: DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Error,
      },
      options,
    );
  }

  /**
   * Deprecated (Please use '/api/documents/history-types' instead)
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypes51035Bb4Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  documentTypesGetLibraryDocumentHistoryTypes51035Bb4(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesHistoryType[],
    DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypes51035Bb4Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/documents/historytypes"),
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
        errorFactory: DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypes51035Bb4Error,
      },
      options,
    );
  }
}

export namespace DocumentTypes {
  export type DocumentTypesGetHistoryTypesByDocumentType82E4F41ARequest = {
    /** The name of the history document type. */
    name: string;
  };

  export class DocumentTypesGetHistoryTypesByDocumentType82E4F41AError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DocumentTypesGetHistoryTypesByDocumentType82E4F41AError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DocumentTypesGetHistoryTypesByDocumentTypes9824C3CaError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DocumentTypesGetHistoryTypesByDocumentTypes9824C3CaError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Request = {
    /** The name of the history document type. */
    name: string;
  };

  export class DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DocumentTypesGetLibraryDocumentHistoryTypes51035Bb4Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DocumentTypesGetLibraryDocumentHistoryTypes51035Bb4Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
