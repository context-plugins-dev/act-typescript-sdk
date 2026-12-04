import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema,
  type ActWebApiModelsAttachmentsAttachmentVariantEvjgva,
} from "../models/act-web-api-models-attachments-attachment-variant-evjgva.js";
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
  actWebApiModelsNotesNoteSchema,
  type ActWebApiModelsNotesNote,
} from "../models/act-web-api-models-notes-note.js";
import {
  actWebApiModelsOpportunitiesEmbeddedOpportunitySchema,
  type ActWebApiModelsOpportunitiesEmbeddedOpportunity,
} from "../models/act-web-api-models-opportunities-embedded-opportunity.js";
import { formatSchema, type Format } from "../models/format.js";
import {
  showForNotesGetByGroup032215FfSchema,
  type ShowForNotesGetByGroup032215Ff,
} from "../models/show-for-notes-get-by-group032215-ff.js";
import { showForSchema, type ShowFor } from "../models/show-for.js";
import type { Servers } from "../servers.js";

export class Notes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * DEPRECATED: DELETE: api/notes/{id}/contacts/{contactID} instead
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Notes.NotesDeprecateDisassociateNoteFromContactA08A29EeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesDeprecateDisassociateNoteFromContactA08A29Ee(
    request: Notes.NotesDeprecateDisassociateNoteFromContactA08A29EeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Notes.NotesDeprecateDisassociateNoteFromContactA08A29EeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/notes/{id}/contacts/{contactId}"),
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
        errorFactory: Notes.NotesDeprecateDisassociateNoteFromContactA08A29EeError,
      },
      options,
    );
  }

  /**
   * Delete an existing contact note
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Notes.NotesDeleteNoteFromContact285Bfdc0Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesDeleteNoteFromContact285Bfdc0(
    request: Notes.NotesDeleteNoteFromContact285Bfdc0Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Notes.NotesDeleteNoteFromContact285Bfdc0Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/notes/{id}"),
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
        errorFactory: Notes.NotesDeleteNoteFromContact285Bfdc0Error,
      },
      options,
    );
  }

  /**
   * Delete an existing note
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Notes.NotesDelete158A8476Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesDelete158A8476(
    request: Notes.NotesDelete158A8476Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Notes.NotesDelete158A8476Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/notes/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Notes.NotesDelete158A8476Error,
      },
      options,
    );
  }

  /**
   * Disassociate a contact (if it is present) from a note
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Notes.NotesDisassociateNoteFromContact8Feb308DError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesDisassociateNoteFromContact8Feb308D(
    request: Notes.NotesDisassociateNoteFromContact8Feb308DRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Notes.NotesDisassociateNoteFromContact8Feb308DError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/notes/{id}/contacts/{contactId}"),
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
        errorFactory: Notes.NotesDisassociateNoteFromContact8Feb308DError,
      },
      options,
    );
  }

  /**
   * Get all notes that are associated with a given company and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesGetByCompaniesAfa93DffError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesGetByCompaniesAfa93Dff(
    request: Notes.NotesGetByCompaniesAfa93DffRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByCompaniesAfa93DffError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/{id}/notes"),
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
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsNotesNoteSchema)) },
        errorFactory: Notes.NotesGetByCompaniesAfa93DffError,
      },
      options,
    );
  }

  /**
   * Get all notes that are associated with a given contact and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesGetByContact0Ecbdd59Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesGetByContact0Ecbdd59(
    request: Notes.NotesGetByContact0Ecbdd59Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByContact0Ecbdd59Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{id}/notes"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsNotesNoteSchema)) },
        errorFactory: Notes.NotesGetByContact0Ecbdd59Error,
      },
      options,
    );
  }

  /**
   * This route has been deprecated use: api/groups/{id}/notes instead
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesGetByGroupDep998Be8AbError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  notesGetByGroupDep998Be8Ab(
    request: Notes.NotesGetByGroupDep998Be8AbRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByGroupDep998Be8AbError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/group/{id}/notes"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsNotesNoteSchema)) },
        errorFactory: Notes.NotesGetByGroupDep998Be8AbError,
      },
      options,
    );
  }

  /**
   * Get all notes that are associated with a given group and matching an (optional)…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesGetByGroup032215FfError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesGetByGroup032215Ff(
    request: Notes.NotesGetByGroup032215FfRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByGroup032215FfError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups/{id}/notes"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          {
            name: "showFor",
            value: request.showFor,
            schema: s.optional(s.lazy(() => showForNotesGetByGroup032215FfSchema)),
          },
          { name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsNotesNoteSchema)) },
        errorFactory: Notes.NotesGetByGroup032215FfError,
      },
      options,
    );
  }

  /**
   * deprecated: use this api/opportunities/{id}/notes
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesGetByOpportunityDeprecated8998Bfa6Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  notesGetByOpportunityDeprecated8998Bfa6(
    request: Notes.NotesGetByOpportunityDeprecated8998Bfa6Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByOpportunityDeprecated8998Bfa6Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/{id}/notes"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsNotesNoteSchema)) },
        errorFactory: Notes.NotesGetByOpportunityDeprecated8998Bfa6Error,
      },
      options,
    );
  }

  /**
   * Get all notes that are associated with a given opportunity and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesGetByOpportunityDb8Ccf05Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesGetByOpportunityDb8Ccf05(
    request: Notes.NotesGetByOpportunityDb8Ccf05Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByOpportunityDb8Ccf05Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{id}/notes"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsNotesNoteSchema)) },
        errorFactory: Notes.NotesGetByOpportunityDb8Ccf05Error,
      },
      options,
    );
  }

  /**
   * Get all notes matching an (optional) OData query and associated with a contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesGet2C9Bcb52Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesGet2C9Bcb52(
    request: Notes.NotesGet2C9Bcb52Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesGet2C9Bcb52Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/notes/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsNotesNoteSchema },
        errorFactory: Notes.NotesGet2C9Bcb52Error,
      },
      options,
    );
  }

  /**
   * Get all notes that are associated with a given company and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesGet82Ba5566Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesGet82Ba5566(
    request: Notes.NotesGet82Ba5566Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGet82Ba5566Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/notes"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsNotesNoteSchema)) },
        errorFactory: Notes.NotesGet82Ba5566Error,
      },
      options,
    );
  }

  /**
   * Update an already existing note
   *
   * @remarks
   * NoteTypeID is optional. If not supplied, the existing note type is preserved. Passing an
   * invalid NoteTypeID returns HTTP 400.
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesPatch5F3A0F8FError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesPatch5F3A0F8F(
    request: Notes.NotesPatch5F3A0F8FRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesPatch5F3A0F8FError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/notes/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
            { name: "createUserID", value: request.createUserId, schema: s.optional(s.string()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "noteText", value: request.noteText, schema: s.optional(s.string()) },
            { name: "noteTypeID", value: request.noteTypeId, schema: s.optional(s.int()) },
            { name: "displayDate", value: request.displayDate, schema: s.optional(s.dateTime()) },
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsNotesNoteSchema },
        errorFactory: Notes.NotesPatch5F3A0F8FError,
      },
      options,
    );
  }

  /**
   * Create a new note
   *
   * @remarks
   * NoteTypeID is optional. If not supplied, it defaults to 100 (General).
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Notes.NotesPostDe6D7616Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesPostDe6D7616(
    request: Notes.NotesPostDe6D7616Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesPostDe6D7616Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/notes"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
            { name: "createUserID", value: request.createUserId, schema: s.optional(s.string()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "noteText", value: request.noteText, schema: s.optional(s.string()) },
            { name: "noteTypeID", value: request.noteTypeId, schema: s.optional(s.int()) },
            { name: "displayDate", value: request.displayDate, schema: s.optional(s.dateTime()) },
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsNotesNoteSchema },
        errorFactory: Notes.NotesPostDe6D7616Error,
      },
      options,
    );
  }

  /**
   * Associate the contact (if it is not already present) to a note
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesPutContactInNoteE698D4D1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesPutContactInNoteE698D4D1(
    request: Notes.NotesPutContactInNoteE698D4D1Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesPutContactInNoteE698D4D1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/notes/{id}/contacts/{contactId}"),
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
        success: { kind: "json", schema: actWebApiModelsNotesNoteSchema },
        errorFactory: Notes.NotesPutContactInNoteE698D4D1Error,
      },
      options,
    );
  }

  /**
   * Update an already existing note
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Notes.NotesPut3281Df1BError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  notesPut3281Df1B(
    request: Notes.NotesPut3281Df1BRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesPut3281Df1BError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/notes/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
            { name: "createUserID", value: request.createUserId, schema: s.optional(s.string()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "noteText", value: request.noteText, schema: s.optional(s.string()) },
            { name: "noteTypeID", value: request.noteTypeId, schema: s.optional(s.int()) },
            { name: "displayDate", value: request.displayDate, schema: s.optional(s.dateTime()) },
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsNotesNoteSchema },
        errorFactory: Notes.NotesPut3281Df1BError,
      },
      options,
    );
  }
}

export namespace Notes {
  export type NotesDeprecateDisassociateNoteFromContactA08A29EeRequest = {
    /** The unique identifier (id) for a given note. */
    id: string;
    /** The unique identifier (id) for a given contact that is associated with history item. */
    contactId: string;
  };

  export class NotesDeprecateDisassociateNoteFromContactA08A29EeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesDeprecateDisassociateNoteFromContactA08A29EeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesDeleteNoteFromContact285Bfdc0Request = {
    /** The unique identifier (id) for a given note. */
    id: string;
    /** The unique identifier (id) for a given contact that is associated with a note. */
    contactId: string;
  };

  export class NotesDeleteNoteFromContact285Bfdc0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesDeleteNoteFromContact285Bfdc0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesDelete158A8476Request = {
    /** The unique identifier (id) for a given note. */
    id: string;
  };

  export class NotesDelete158A8476Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesDelete158A8476Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesDisassociateNoteFromContact8Feb308DRequest = {
    /** The unique identifier (id) for a given note. */
    id: string;
    /** The unique identifier (id) for a given contact that is associated with history item. */
    contactId: string;
  };

  export class NotesDisassociateNoteFromContact8Feb308DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesDisassociateNoteFromContact8Feb308DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesGetByCompaniesAfa93DffRequest = {
    /** The unique identifier (id) for a given company that is associated with a note. */
    id: string;
    /**
     * Filtering based on associations: 0 = All associations, 1 = Company associations, 2 = Company
     * contact associations.
     */
    showFor?: ShowFor;
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class NotesGetByCompaniesAfa93DffError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesGetByCompaniesAfa93DffError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesGetByContact0Ecbdd59Request = {
    /** The unique identifier (id) for a given contact that is associated with a note. */
    id: string;
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class NotesGetByContact0Ecbdd59Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesGetByContact0Ecbdd59Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesGetByGroupDep998Be8AbRequest = {
    /** The unique identifier (id) for a given group that is associated with a note. */
    id: string;
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class NotesGetByGroupDep998Be8AbError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesGetByGroupDep998Be8AbError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesGetByGroup032215FfRequest = {
    /** The unique identifier (id) for a given group that is associated with a note. */
    id: string;
    /**
     * Filtering based on associations: 0 = All associations, 1 = Company associations, 2 = Company
     * contact associations.
     */
    showFor?: ShowForNotesGetByGroup032215Ff;
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class NotesGetByGroup032215FfError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesGetByGroup032215FfError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesGetByOpportunityDeprecated8998Bfa6Request = {
    /** The unique identifier (id) for a given opportunity that is associated with a note. */
    id: string;
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class NotesGetByOpportunityDeprecated8998Bfa6Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesGetByOpportunityDeprecated8998Bfa6Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesGetByOpportunityDb8Ccf05Request = {
    /** The unique identifier (id) for a given opportunity that is associated with a note. */
    id: string;
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class NotesGetByOpportunityDb8Ccf05Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesGetByOpportunityDb8Ccf05Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesGet2C9Bcb52Request = {
    /** The unique identifier (id) for a given note. */
    id: string;
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class NotesGet2C9Bcb52Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesGet2C9Bcb52Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesGet82Ba5566Request = {
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class NotesGet82Ba5566Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesGet82Ba5566Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesPatch5F3A0F8FRequest = {
    /** The unique identifier (id) for a given note. */
    idTemplate: string;
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    id?: string;
    recordManager?: string;
    recordManagerId?: string;
    createUserId?: string;
    isPrivate?: boolean;
    noteText?: string;
    /**
     * The type of note. POST: optional — defaults to 100 (General) if omitted. PATCH: optional —
     * existing value preserved if omitted. PUT: required — omitting returns 400.
     */
    noteTypeId?: number;
    displayDate?: Date;
    created?: Date;
    edited?: Date;
    /** List of companies that are associated to this note entity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** List of companies that are associated to this note entity. */
    contacts?: ActWebApiModelsContactsEmbeddedContact[];
    /** List a groups that are associated to this note entity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** List a opportunities that are associated to this note entity. */
    opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
    /** Gets the attachment referenced by this note. */
    attachment?: ActWebApiModelsAttachmentsAttachmentVariantEvjgva;
  };

  export class NotesPatch5F3A0F8FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesPatch5F3A0F8FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesPostDe6D7616Request = {
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    id?: string;
    recordManager?: string;
    recordManagerId?: string;
    createUserId?: string;
    isPrivate?: boolean;
    noteText?: string;
    /**
     * The type of note. POST: optional — defaults to 100 (General) if omitted. PATCH: optional —
     * existing value preserved if omitted. PUT: required — omitting returns 400.
     */
    noteTypeId?: number;
    displayDate?: Date;
    created?: Date;
    edited?: Date;
    /** List of companies that are associated to this note entity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** List of companies that are associated to this note entity. */
    contacts?: ActWebApiModelsContactsEmbeddedContact[];
    /** List a groups that are associated to this note entity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** List a opportunities that are associated to this note entity. */
    opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
    /** Gets the attachment referenced by this note. */
    attachment?: ActWebApiModelsAttachmentsAttachmentVariantEvjgva;
  };

  export class NotesPostDe6D7616Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesPostDe6D7616Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesPutContactInNoteE698D4D1Request = {
    /** The unique identifier (id) for a given note. */
    id: string;
    /** The unique identifier (id) for a given contact that is associated with a history item. */
    contactId: string;
  };

  export class NotesPutContactInNoteE698D4D1Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesPutContactInNoteE698D4D1Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type NotesPut3281Df1BRequest = {
    /** The unique identifier (id) for a given note. */
    idTemplate: string;
    /**
     * Specifics different formats that the API can convert the noteText ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    id?: string;
    recordManager?: string;
    recordManagerId?: string;
    createUserId?: string;
    isPrivate?: boolean;
    noteText?: string;
    /**
     * The type of note. POST: optional — defaults to 100 (General) if omitted. PATCH: optional —
     * existing value preserved if omitted. PUT: required — omitting returns 400.
     */
    noteTypeId?: number;
    displayDate?: Date;
    created?: Date;
    edited?: Date;
    /** List of companies that are associated to this note entity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** List of companies that are associated to this note entity. */
    contacts?: ActWebApiModelsContactsEmbeddedContact[];
    /** List a groups that are associated to this note entity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** List a opportunities that are associated to this note entity. */
    opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
    /** Gets the attachment referenced by this note. */
    attachment?: ActWebApiModelsAttachmentsAttachmentVariantEvjgva;
  };

  export class NotesPut3281Df1BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<NotesPut3281Df1BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
