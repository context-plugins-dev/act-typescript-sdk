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
  showForHistoryGetByGroupB093613FSchema,
  type ShowForHistoryGetByGroupB093613F,
} from "../models/show-for-history-get-by-group-b093613-f.js";
import { showForSchema, type ShowFor } from "../models/show-for.js";
import type { Servers } from "../servers.js";

export class History {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Disassociate a contact (if it is present) from history item
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link History.HistoryDeleteContact20F52D44Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyDeleteContact20F52D44(
    request: History.HistoryDeleteContact20F52D44Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, History.HistoryDeleteContact20F52D44Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/history/{id}/contacts/{contactId}"),
        auth: noneAuth,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: History.HistoryDeleteContact20F52D44Error,
      },
      options,
    );
  }

  /**
   * Delete an existing history
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link History.HistoryDeleteBd3B55A2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyDeleteBd3B55A2(
    request: History.HistoryDeleteBd3B55A2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, History.HistoryDeleteBd3B55A2Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/History/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: History.HistoryDeleteBd3B55A2Error,
      },
      options,
    );
  }

  /**
   * Get all history items that are associated with a given activity and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link History.HistoryGetByActivity18775420Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyGetByActivity18775420(
    request: History.HistoryGetByActivity18775420Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByActivity18775420Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/activities/{id}/history"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: History.HistoryGetByActivity18775420Error,
      },
      options,
    );
  }

  /**
   * Get all history items for a given company and matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link History.HistoryGetByCompanyD8603D38Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyGetByCompanyD8603D38(
    request: History.HistoryGetByCompanyD8603D38Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByCompanyD8603D38Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/{id}/history"),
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
        errorFactory: History.HistoryGetByCompanyD8603D38Error,
      },
      options,
    );
  }

  /**
   * Get all history items for a given contact and matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link History.HistoryGetByContact6664D670Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyGetByContact6664D670(
    request: History.HistoryGetByContact6664D670Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByContact6664D670Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{id}/history"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: History.HistoryGetByContact6664D670Error,
      },
      options,
    );
  }

  /**
   * Get all history items for a given group and matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link History.HistoryGetByGroupB093613FError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyGetByGroupB093613F(
    request: History.HistoryGetByGroupB093613FRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByGroupB093613FError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups/{id}/history"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          {
            name: "showFor",
            value: request.showFor,
            schema: s.optional(s.lazy(() => showForHistoryGetByGroupB093613FSchema)),
          },
          { name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: History.HistoryGetByGroupB093613FError,
      },
      options,
    );
  }

  /**
   * Get all history items for a given opportunity and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link History.HistoryGetByOpportunityBc00064DError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyGetByOpportunityBc00064D(
    request: History.HistoryGetByOpportunityBc00064DRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByOpportunityBc00064DError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{id}/history"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: History.HistoryGetByOpportunityBc00064DError,
      },
      options,
    );
  }

  /**
   * Get a specific history entry
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link History.HistoryGetE89Efec9Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyGetE89Efec9(
    request: History.HistoryGetE89Efec9Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryGetE89Efec9Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/History/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsHistoriesHistorySchema },
        errorFactory: History.HistoryGetE89Efec9Error,
      },
      options,
    );
  }

  /**
   * Get all history items matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link History.HistoryGetF9Fa0741Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyGetF9Fa0741(
    request: History.HistoryGetF9Fa0741Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetF9Fa0741Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/History"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsHistoriesHistorySchema)) },
        errorFactory: History.HistoryGetF9Fa0741Error,
      },
      options,
    );
  }

  /**
   * Partially update an already existing history
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link History.HistoryPatchB2B2Dd81Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyPatchB2B2Dd81(
    request: History.HistoryPatchB2B2Dd81Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryPatchB2B2Dd81Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/History/{id}"),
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
        errorFactory: History.HistoryPatchB2B2Dd81Error,
      },
      options,
    );
  }

  /**
   * Create a new history item
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link History.HistoryPostE2B6CabdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyPostE2B6Cabd(
    request: History.HistoryPostE2B6CabdRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryPostE2B6CabdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/History"),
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
        errorFactory: History.HistoryPostE2B6CabdError,
      },
      options,
    );
  }

  /**
   * Associate the contact (if it is not already present) to history item
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link History.HistoryPutContactInHistory59F6F097Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyPutContactInHistory59F6F097(
    request: History.HistoryPutContactInHistory59F6F097Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryPutContactInHistory59F6F097Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/history/{id}/contacts/{contactId}"),
        auth: noneAuth,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsHistoriesHistorySchema },
        errorFactory: History.HistoryPutContactInHistory59F6F097Error,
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
   * @throws {@link History.HistoryPut5Ef99B3DError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  historyPut5Ef99B3D(
    request: History.HistoryPut5Ef99B3DRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryPut5Ef99B3DError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/History/{id}"),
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
        errorFactory: History.HistoryPut5Ef99B3DError,
      },
      options,
    );
  }
}

export namespace History {
  export type HistoryDeleteContact20F52D44Request = {
    /** The unique identifier (id) for a given history item. */
    id: string;
    /** The unique identifier (id) for a given contact that is associated with history item. */
    contactId: string;
  };

  export class HistoryDeleteContact20F52D44Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryDeleteContact20F52D44Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryDeleteBd3B55A2Request = {
    /** The unique identifier (id) for a given history entry. */
    id: string;
  };

  export class HistoryDeleteBd3B55A2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryDeleteBd3B55A2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryGetByActivity18775420Request = {
    /** The unique identifier (id) for a given activity. */
    id: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class HistoryGetByActivity18775420Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryGetByActivity18775420Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryGetByCompanyD8603D38Request = {
    /** The unique identifier (id) for a given company that is associated with a history item. */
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

  export class HistoryGetByCompanyD8603D38Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryGetByCompanyD8603D38Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryGetByContact6664D670Request = {
    /** The unique identifier (id) for a given contact that is associated with a history item. */
    id: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class HistoryGetByContact6664D670Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryGetByContact6664D670Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryGetByGroupB093613FRequest = {
    /** The unique identifier (id) for a given contact that is associated with a history item. */
    id: string;
    /**
     * Filtering based on associations: 0 = All associations, 1 = Company associations, 2 = Company
     * contact associations.
     */
    showFor?: ShowForHistoryGetByGroupB093613F;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class HistoryGetByGroupB093613FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryGetByGroupB093613FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryGetByOpportunityBc00064DRequest = {
    /**
     * The unique identifier (id) for a given opportunity that is associated with a history item.
     */
    id: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class HistoryGetByOpportunityBc00064DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryGetByOpportunityBc00064DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryGetE89Efec9Request = {
    /** The unique identifier (id) for a given history entry. */
    id: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class HistoryGetE89Efec9Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryGetE89Efec9Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryGetF9Fa0741Request = {
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class HistoryGetF9Fa0741Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<HistoryGetF9Fa0741Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryPatchB2B2Dd81Request = {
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

  export class HistoryPatchB2B2Dd81Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryPatchB2B2Dd81Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryPostE2B6CabdRequest = {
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

  export class HistoryPostE2B6CabdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryPostE2B6CabdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryPutContactInHistory59F6F097Request = {
    /** The unique identifier (id) for a given history item. */
    id: string;
    /** The unique identifier (id) for a given contact that is associated with a history item. */
    contactId: string;
  };

  export class HistoryPutContactInHistory59F6F097Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryPutContactInHistory59F6F097Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type HistoryPut5Ef99B3DRequest = {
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

  export class HistoryPut5Ef99B3DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<HistoryPut5Ef99B3DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
