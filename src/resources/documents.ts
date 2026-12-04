import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsAttachmentsAttachmentVariantCzfkdrSchema,
  type ActWebApiModelsAttachmentsAttachmentVariantCzfkdr,
} from "../models/act-web-api-models-attachments-attachment-variant-czfkdr.js";
import {
  actWebApiModelsCompaniesEmbeddedCompanySchema,
  type ActWebApiModelsCompaniesEmbeddedCompany,
} from "../models/act-web-api-models-companies-embedded-company.js";
import {
  actWebApiModelsContactsEmbeddedContactSchema,
  type ActWebApiModelsContactsEmbeddedContact,
} from "../models/act-web-api-models-contacts-embedded-contact.js";
import {
  actWebApiModelsGroupsEmbeddedGroupSchema,
  type ActWebApiModelsGroupsEmbeddedGroup,
} from "../models/act-web-api-models-groups-embedded-group.js";
import {
  actWebApiModelsHistoriesHistoryTypeSchema,
  type ActWebApiModelsHistoriesHistoryType,
} from "../models/act-web-api-models-histories-history-type.js";
import {
  actWebApiModelsHistoriesHistorySchema,
  type ActWebApiModelsHistoriesHistory,
} from "../models/act-web-api-models-histories-history.js";
import {
  actWebApiModelsOpportunitiesEmbeddedOpportunitySchema,
  type ActWebApiModelsOpportunitiesEmbeddedOpportunity,
} from "../models/act-web-api-models-opportunities-embedded-opportunity.js";
import { formatSchema, type Format } from "../models/format.js";
import {
  showForDocumentsGetByGroupEe07Fd6ESchema,
  type ShowForDocumentsGetByGroupEe07Fd6E,
} from "../models/show-for-documents-get-by-group-ee07-fd6-e.js";
import { showForSchema, type ShowFor } from "../models/show-for.js";
import type { Servers } from "../servers.js";

export class Documents {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing history document
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Documents.DocumentsDelete279427F5Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentsDelete279427F5(
    request: Documents.DocumentsDelete279427F5Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Documents.DocumentsDelete279427F5Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/Documents/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Documents.DocumentsDelete279427F5Error,
      },
      options,
    );
  }

  /**
   * Get all history documents for a given company matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Documents.DocumentsGetByCompanyC720909DError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentsGetByCompanyC720909D(
    request: Documents.DocumentsGetByCompanyC720909DRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetByCompanyC720909DError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/{id}/documents"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "showFor", value: request.showFor, schema: s.optional(s.lazy(() => showForSchema)) },
          { name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: Documents.DocumentsGetByCompanyC720909DError,
      },
      options,
    );
  }

  /**
   * Get all history documents for a given contact matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Documents.DocumentsGetByContact82B4A666Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentsGetByContact82B4A666(
    request: Documents.DocumentsGetByContact82B4A666Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetByContact82B4A666Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{id}/documents"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: Documents.DocumentsGetByContact82B4A666Error,
      },
      options,
    );
  }

  /**
   * Get all history documents for a given group matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Documents.DocumentsGetByGroupEe07Fd6EError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentsGetByGroupEe07Fd6E(
    request: Documents.DocumentsGetByGroupEe07Fd6ERequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetByGroupEe07Fd6EError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups/{id}/documents"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          {
            name: "showFor",
            value: request.showFor,
            schema: s.optional(s.lazy(() => showForDocumentsGetByGroupEe07Fd6ESchema)),
          },
          { name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: Documents.DocumentsGetByGroupEe07Fd6EError,
      },
      options,
    );
  }

  /**
   * Get all history documents for a given opportunity matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Documents.DocumentsGetByOpportunityFcf404D8Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentsGetByOpportunityFcf404D8(
    request: Documents.DocumentsGetByOpportunityFcf404D8Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetByOpportunityFcf404D8Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{id}/documents"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: Documents.DocumentsGetByOpportunityFcf404D8Error,
      },
      options,
    );
  }

  /**
   * Get a specific history document
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Documents.DocumentsGet7Bf30D0CError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentsGet7Bf30D0C(
    request: Documents.DocumentsGet7Bf30D0CRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory, Documents.DocumentsGet7Bf30D0CError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/Documents/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsHistoriesHistorySchema },
        errorFactory: Documents.DocumentsGet7Bf30D0CError,
      },
      options,
    );
  }

  /**
   * Get all history documents matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Documents.DocumentsGetB0F423DfError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentsGetB0F423Df(
    request: Documents.DocumentsGetB0F423DfRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetB0F423DfError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/Documents"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: Documents.DocumentsGetB0F423DfError,
      },
      options,
    );
  }

  /**
   * Create a new history document
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Documents.DocumentsPostEff22Da1Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentsPostEff22Da1(
    request: Documents.DocumentsPostEff22Da1Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory, Documents.DocumentsPostEff22Da1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/Documents"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
            { name: "createUserID", value: request.createUserId, schema: s.optional(s.string()) },
            { name: "createUserName", value: request.createUserName, schema: s.optional(s.string()) },
            { name: "editUserID", value: request.editUserId, schema: s.optional(s.string()) },
            { name: "editUserName", value: request.editUserName, schema: s.optional(s.string()) },
            { name: "contactEmail", value: request.contactEmail, schema: s.optional(s.string()) },
            { name: "contactPhone", value: request.contactPhone, schema: s.optional(s.string()) },
            { name: "contactPhoneExt", value: request.contactPhoneExt, schema: s.optional(s.string()) },
            { name: "contactCompany", value: request.contactCompany, schema: s.optional(s.string()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "regarding", value: request.regarding, schema: s.optional(s.string()) },
            { name: "duration", value: request.duration, schema: s.optional(s.string()) },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
            { name: "outlookID", value: request.outlookId, schema: s.optional(s.string()) },
            { name: "historyTypeID", value: request.historyTypeId, schema: s.optional(s.int()) },
            {
              name: "historyType",
              value: request.historyType,
              schema: s.optional(s.lazy(() => actWebApiModelsHistoriesHistoryTypeSchema)),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            {
              name: "companies",
              value: request.companies,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
            },
            {
              name: "contacts",
              value: request.contacts,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsContactsEmbeddedContactSchema))),
            },
            {
              name: "groups",
              value: request.groups,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
            },
            {
              name: "opportunities",
              value: request.opportunities,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsOpportunitiesEmbeddedOpportunitySchema)),
              ),
            },
            {
              name: "attachment",
              value: request.attachment,
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantCzfkdrSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsHistoriesHistorySchema },
        errorFactory: Documents.DocumentsPostEff22Da1Error,
      },
      options,
    );
  }

  /**
   * Update an already existing history
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Documents.DocumentsPut33A1Cd5BError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  documentsPut33A1Cd5B(
    request: Documents.DocumentsPut33A1Cd5BRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory, Documents.DocumentsPut33A1Cd5BError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/Documents/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
            { name: "createUserID", value: request.createUserId, schema: s.optional(s.string()) },
            { name: "createUserName", value: request.createUserName, schema: s.optional(s.string()) },
            { name: "editUserID", value: request.editUserId, schema: s.optional(s.string()) },
            { name: "editUserName", value: request.editUserName, schema: s.optional(s.string()) },
            { name: "contactEmail", value: request.contactEmail, schema: s.optional(s.string()) },
            { name: "contactPhone", value: request.contactPhone, schema: s.optional(s.string()) },
            { name: "contactPhoneExt", value: request.contactPhoneExt, schema: s.optional(s.string()) },
            { name: "contactCompany", value: request.contactCompany, schema: s.optional(s.string()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "regarding", value: request.regarding, schema: s.optional(s.string()) },
            { name: "duration", value: request.duration, schema: s.optional(s.string()) },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
            { name: "outlookID", value: request.outlookId, schema: s.optional(s.string()) },
            { name: "historyTypeID", value: request.historyTypeId, schema: s.optional(s.int()) },
            {
              name: "historyType",
              value: request.historyType,
              schema: s.optional(s.lazy(() => actWebApiModelsHistoriesHistoryTypeSchema)),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            {
              name: "companies",
              value: request.companies,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
            },
            {
              name: "contacts",
              value: request.contacts,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsContactsEmbeddedContactSchema))),
            },
            {
              name: "groups",
              value: request.groups,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
            },
            {
              name: "opportunities",
              value: request.opportunities,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsOpportunitiesEmbeddedOpportunitySchema)),
              ),
            },
            {
              name: "attachment",
              value: request.attachment,
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantCzfkdrSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsHistoriesHistorySchema },
        errorFactory: Documents.DocumentsPut33A1Cd5BError,
      },
      options,
    );
  }
}

export namespace Documents {
  export type DocumentsDelete279427F5Request = {
    /** The unique identifier (id) for a given history document. */
    id: string;
  };

  export class DocumentsDelete279427F5Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error423", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DocumentsDelete279427F5Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 423, kind: "error423", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DocumentsGetByCompanyC720909DRequest = {
    /** The unique identifier (id) for a given company. */
    id: string;
    /**
     * Filtering based on associations: 0 = All associations, 1 = Company associations, 2 = Company
     * contact associations.
     */
    showFor?: ShowFor;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class DocumentsGetByCompanyC720909DError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DocumentsGetByCompanyC720909DError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DocumentsGetByContact82B4A666Request = {
    /** The unique identifier (id) for a given contact. */
    id: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class DocumentsGetByContact82B4A666Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DocumentsGetByContact82B4A666Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DocumentsGetByGroupEe07Fd6ERequest = {
    /** The unique identifier (id) for a given group. */
    id: string;
    /**
     * Filtering based on associations: 0 = All associations, 1 = Company associations, 2 = Company
     * contact associations.
     */
    showFor?: ShowForDocumentsGetByGroupEe07Fd6E;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class DocumentsGetByGroupEe07Fd6EError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DocumentsGetByGroupEe07Fd6EError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DocumentsGetByOpportunityFcf404D8Request = {
    /** The unique identifier (id) for a given opportunity. */
    id: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class DocumentsGetByOpportunityFcf404D8Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DocumentsGetByOpportunityFcf404D8Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DocumentsGet7Bf30D0CRequest = {
    /** The unique identifier (id) for a given history document. */
    id: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class DocumentsGet7Bf30D0CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DocumentsGet7Bf30D0CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DocumentsGetB0F423DfRequest = {
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class DocumentsGetB0F423DfError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DocumentsGetB0F423DfError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DocumentsPostEff22Da1Request = {
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    id?: string;
    recordManagerId?: string;
    recordManager?: string;
    createUserId?: string;
    createUserName?: string;
    editUserId?: string;
    editUserName?: string;
    contactEmail?: string;
    contactPhone?: string;
    contactPhoneExt?: string;
    contactCompany?: string;
    isPrivate?: boolean;
    details?: string;
    regarding?: string;
    duration?: string;
    startTime?: Date;
    endTime?: Date;
    outlookId?: string;
    historyTypeId?: number;
    /** This class provides information about the history event. */
    historyType?: ActWebApiModelsHistoriesHistoryType;
    created?: Date;
    edited?: Date;
    /** List of companies that are associated to this history entity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** List of contacts that are associated to this history entity. */
    contacts?: ActWebApiModelsContactsEmbeddedContact[];
    /** List a groups that are associated to this history entity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** List a opportunities that are associated to this history entity. */
    opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
    /** Gets the attachment referenced by this history item. */
    attachment?: ActWebApiModelsAttachmentsAttachmentVariantCzfkdr;
  };

  export class DocumentsPostEff22Da1Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DocumentsPostEff22Da1Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DocumentsPut33A1Cd5BRequest = {
    /** The unique identifier (id) for a given history item. */
    idTemplate: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    id?: string;
    recordManagerId?: string;
    recordManager?: string;
    createUserId?: string;
    createUserName?: string;
    editUserId?: string;
    editUserName?: string;
    contactEmail?: string;
    contactPhone?: string;
    contactPhoneExt?: string;
    contactCompany?: string;
    isPrivate?: boolean;
    details?: string;
    regarding?: string;
    duration?: string;
    startTime?: Date;
    endTime?: Date;
    outlookId?: string;
    historyTypeId?: number;
    /** This class provides information about the history event. */
    historyType?: ActWebApiModelsHistoriesHistoryType;
    created?: Date;
    edited?: Date;
    /** List of companies that are associated to this history entity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** List of contacts that are associated to this history entity. */
    contacts?: ActWebApiModelsContactsEmbeddedContact[];
    /** List a groups that are associated to this history entity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** List a opportunities that are associated to this history entity. */
    opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
    /** Gets the attachment referenced by this history item. */
    attachment?: ActWebApiModelsAttachmentsAttachmentVariantCzfkdr;
  };

  export class DocumentsPut33A1Cd5BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DocumentsPut33A1Cd5BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
