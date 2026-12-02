import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsAttachmentsAttachmentSchema,
  type ActWebApiModelsAttachmentsAttachment,
} from "../models/act-web-api-models-attachments-attachment.js";
import {
  actWebApiModelsSupplementalFilesLayoutSchema,
  type ActWebApiModelsSupplementalFilesLayout,
} from "../models/act-web-api-models-supplemental-files-layout.js";
import type { Servers } from "../servers.js";

export class SupplementalFiles {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing activity attachment
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesDeleteByActivity6E842025Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesDeleteByActivity6E842025(
    request: SupplementalFiles.SupplementalFilesDeleteByActivity6E842025Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesDeleteByActivity6E842025Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/attachments/activities/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesDeleteByActivity6E842025Error,
      },
      options,
    );
  }

  /**
   * Delete an existing document attachment
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesDeleteByDocumentD3D6Ec90Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesDeleteByDocumentD3D6Ec90(
    request: SupplementalFiles.SupplementalFilesDeleteByDocumentD3D6Ec90Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesDeleteByDocumentD3D6Ec90Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/attachments/documents/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesDeleteByDocumentD3D6Ec90Error,
      },
      options,
    );
  }

  /**
   * Delete an existing history attachment
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesDeleteByHistoryA660565DError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesDeleteByHistoryA660565D(
    request: SupplementalFiles.SupplementalFilesDeleteByHistoryA660565DRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesDeleteByHistoryA660565DError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/attachments/history/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesDeleteByHistoryA660565DError,
      },
      options,
    );
  }

  /**
   * Delete an existing note attachment
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesDeleteByNote6C96060FError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesDeleteByNote6C96060F(
    request: SupplementalFiles.SupplementalFilesDeleteByNote6C96060FRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesDeleteByNote6C96060FError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/attachments/notes/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesDeleteByNote6C96060FError,
      },
      options,
    );
  }

  /**
   * Get a specific activity attachment
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesGetByActivityCf24B225Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesGetByActivityCf24B225(
    request: SupplementalFiles.SupplementalFilesGetByActivityCf24B225Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetByActivityCf24B225Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/attachments/activities/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesGetByActivityCf24B225Error,
      },
      options,
    );
  }

  /**
   * Get a specific document attachment
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesGetByDocument969374C4Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesGetByDocument969374C4(
    request: SupplementalFiles.SupplementalFilesGetByDocument969374C4Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetByDocument969374C4Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/attachments/documents/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesGetByDocument969374C4Error,
      },
      options,
    );
  }

  /**
   * Get a specific history attachment
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesGetByHistoryC6Fd6D97Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesGetByHistoryC6Fd6D97(
    request: SupplementalFiles.SupplementalFilesGetByHistoryC6Fd6D97Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetByHistoryC6Fd6D97Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/attachments/history/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesGetByHistoryC6Fd6D97Error,
      },
      options,
    );
  }

  /**
   * Get a specific note attachment
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesGetByNoteE6495E1BError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesGetByNoteE6495E1B(
    request: SupplementalFiles.SupplementalFilesGetByNoteE6495E1BRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetByNoteE6495E1BError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/attachments/notes/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesGetByNoteE6495E1BError,
      },
      options,
    );
  }

  /**
   * Get a layout definitions
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesGetLayoutDefinitionB202Bfc9Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesGetLayoutDefinitionB202Bfc9(
    request: SupplementalFiles.SupplementalFilesGetLayoutDefinitionB202Bfc9Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    SupplementalFiles.SupplementalFilesGetLayoutDefinitionB202Bfc9Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/layouts/{filename}"),
        auth: noneAuth,
        pathParams: [{ name: "filename", value: request.filename, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesGetLayoutDefinitionB202Bfc9Error,
      },
      options,
    );
  }

  /**
   * Get a list of layout definitions
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesGetLayoutDefinitionsA76A2FacError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesGetLayoutDefinitionsA76A2Fac(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsSupplementalFilesLayout[],
    SupplementalFiles.SupplementalFilesGetLayoutDefinitionsA76A2FacError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/layouts"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsSupplementalFilesLayoutSchema)),
        },
        errorFactory: SupplementalFiles.SupplementalFilesGetLayoutDefinitionsA76A2FacError,
      },
      options,
    );
  }

  /**
   * Returns the upload status for the given entity, allowing clients to disable…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesGetUploadStatusA24Af9D4Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesGetUploadStatusA24Af9D4(
    request: SupplementalFiles.SupplementalFilesGetUploadStatusA24Af9D4Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetUploadStatusA24Af9D4Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/attachments/{id}/upload-status"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SupplementalFiles.SupplementalFilesGetUploadStatusA24Af9D4Error,
      },
      options,
    );
  }

  /**
   * Create a new activity attachment
   *
   * @returns Accepted indicates that the request has been accepted for processing, but the
   * processing may or may not been completed.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesPostActivityAttachment1E201089Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesPostActivityAttachment1E201089(
    request: SupplementalFiles.SupplementalFilesPostActivityAttachment1E201089Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAttachmentsAttachment,
    SupplementalFiles.SupplementalFilesPostActivityAttachment1E201089Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/attachments/activities/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsAttachmentsAttachmentSchema },
        errorFactory: SupplementalFiles.SupplementalFilesPostActivityAttachment1E201089Error,
      },
      options,
    );
  }

  /**
   * Create a new document attachment
   *
   * @returns Accepted indicates that the request has been accepted for processing, but the
   * processing may or may not been completed.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesPostDocumentAttachments32Fdfb20Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesPostDocumentAttachments32Fdfb20(
    request: SupplementalFiles.SupplementalFilesPostDocumentAttachments32Fdfb20Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAttachmentsAttachment,
    SupplementalFiles.SupplementalFilesPostDocumentAttachments32Fdfb20Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/attachments/documents/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsAttachmentsAttachmentSchema },
        errorFactory: SupplementalFiles.SupplementalFilesPostDocumentAttachments32Fdfb20Error,
      },
      options,
    );
  }

  /**
   * Create a new history attachment
   *
   * @returns Accepted indicates that the request has been accepted for processing, but the
   * processing may or may not been completed.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesPostHistoryAttachmentsB509Af9DError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesPostHistoryAttachmentsB509Af9D(
    request: SupplementalFiles.SupplementalFilesPostHistoryAttachmentsB509Af9DRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAttachmentsAttachment,
    SupplementalFiles.SupplementalFilesPostHistoryAttachmentsB509Af9DError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/attachments/history/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsAttachmentsAttachmentSchema },
        errorFactory: SupplementalFiles.SupplementalFilesPostHistoryAttachmentsB509Af9DError,
      },
      options,
    );
  }

  /**
   * Create a new note attachment
   *
   * @returns Accepted indicates that the request has been accepted for processing, but the
   * processing may or may not been completed.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesPostNoteAttachmentsAcc89468Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesPostNoteAttachmentsAcc89468(
    request: SupplementalFiles.SupplementalFilesPostNoteAttachmentsAcc89468Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAttachmentsAttachment,
    SupplementalFiles.SupplementalFilesPostNoteAttachmentsAcc89468Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/attachments/notes/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsAttachmentsAttachmentSchema },
        errorFactory: SupplementalFiles.SupplementalFilesPostNoteAttachmentsAcc89468Error,
      },
      options,
    );
  }

  /**
   * Upload a template
   *
   * @returns Accepted indicates that the request has been accepted for processing, but the
   * processing may or may not been completed.
   *
   * @throws {@link SupplementalFiles.SupplementalFilesPostTemplatesE92Ab914Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  supplementalFilesPostTemplatesE92Ab914(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAttachmentsAttachment,
    SupplementalFiles.SupplementalFilesPostTemplatesE92Ab914Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/templates"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsAttachmentsAttachmentSchema },
        errorFactory: SupplementalFiles.SupplementalFilesPostTemplatesE92Ab914Error,
      },
      options,
    );
  }
}

export namespace SupplementalFiles {
  export type SupplementalFilesDeleteByActivity6E842025Request = {
    /** The unique identifier (id) for a given activity. */
    id: string;
  };

  export class SupplementalFilesDeleteByActivity6E842025Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error423", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesDeleteByActivity6E842025Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 423, kind: "error423", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesDeleteByDocumentD3D6Ec90Request = {
    /** The unique identifier (id) for a given history item. */
    id: string;
  };

  export class SupplementalFilesDeleteByDocumentD3D6Ec90Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error423", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesDeleteByDocumentD3D6Ec90Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 423, kind: "error423", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesDeleteByHistoryA660565DRequest = {
    /** The unique identifier (id) for a given history item. */
    id: string;
  };

  export class SupplementalFilesDeleteByHistoryA660565DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesDeleteByHistoryA660565DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesDeleteByNote6C96060FRequest = {
    /** The unique identifier (id) for a given note. */
    id: string;
  };

  export class SupplementalFilesDeleteByNote6C96060FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error423", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesDeleteByNote6C96060FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 423, kind: "error423", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesGetByActivityCf24B225Request = {
    /** The unique identifier for the activity. */
    id: string;
  };

  export class SupplementalFilesGetByActivityCf24B225Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesGetByActivityCf24B225Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesGetByDocument969374C4Request = {
    /** The unique identifier for the history item. */
    id: string;
  };

  export class SupplementalFilesGetByDocument969374C4Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesGetByDocument969374C4Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesGetByHistoryC6Fd6D97Request = {
    /** The unique identifier for the history item. */
    id: string;
  };

  export class SupplementalFilesGetByHistoryC6Fd6D97Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesGetByHistoryC6Fd6D97Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesGetByNoteE6495E1BRequest = {
    /** The unique identifier for the note. */
    id: string;
  };

  export class SupplementalFilesGetByNoteE6495E1BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesGetByNoteE6495E1BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesGetLayoutDefinitionB202Bfc9Request = {
    /** The filename for the layout definition. */
    filename: string;
  };

  export class SupplementalFilesGetLayoutDefinitionB202Bfc9Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesGetLayoutDefinitionB202Bfc9Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class SupplementalFilesGetLayoutDefinitionsA76A2FacError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesGetLayoutDefinitionsA76A2FacError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesGetUploadStatusA24Af9D4Request = {
    /** The unique identifier of the entity being uploaded to. */
    id: string;
  };

  export class SupplementalFilesGetUploadStatusA24Af9D4Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error401", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesGetUploadStatusA24Af9D4Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesPostActivityAttachment1E201089Request = {
    /** The unique identifier (id) for a given activity. */
    id: string;
  };

  export class SupplementalFilesPostActivityAttachment1E201089Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error409", undefined>
      | Declared<"error415", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesPostActivityAttachment1E201089Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 415, kind: "error415", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesPostDocumentAttachments32Fdfb20Request = {
    /** The unique identifier (id) for a given history item. */
    id: string;
  };

  export class SupplementalFilesPostDocumentAttachments32Fdfb20Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error409", undefined>
      | Declared<"error415", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesPostDocumentAttachments32Fdfb20Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 415, kind: "error415", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesPostHistoryAttachmentsB509Af9DRequest = {
    /** The unique identifier (id) for a given history item. */
    id: string;
  };

  export class SupplementalFilesPostHistoryAttachmentsB509Af9DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error409", undefined>
      | Declared<"error415", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesPostHistoryAttachmentsB509Af9DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 415, kind: "error415", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SupplementalFilesPostNoteAttachmentsAcc89468Request = {
    /** The unique identifier (id) for a given note. */
    id: string;
  };

  export class SupplementalFilesPostNoteAttachmentsAcc89468Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error409", undefined>
      | Declared<"error415", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesPostNoteAttachmentsAcc89468Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 415, kind: "error415", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class SupplementalFilesPostTemplatesE92Ab914Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error409", undefined>
      | Declared<"error415", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SupplementalFilesPostTemplatesE92Ab914Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 415, kind: "error415", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
