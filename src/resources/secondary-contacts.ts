import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsAddress1ActWebApiSecondaryContactsApiSchema,
  type ActWebApiModelsAddress1ActWebApiSecondaryContactsApi,
} from "../models/act-web-api-models-address1-act-web-api-secondary-contacts-api.js";
import {
  actWebApiModelsAddress2ActWebApiSecondaryContactsApiSchema,
  type ActWebApiModelsAddress2ActWebApiSecondaryContactsApi,
} from "../models/act-web-api-models-address2-act-web-api-secondary-contacts-api.js";
import {
  actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema,
  type ActWebApiModelsContactsContactActWebApiSecondaryContactsApi,
} from "../models/act-web-api-models-contacts-contact-act-web-api-secondary-contacts-api.js";
import { phoneFormatSchema, type PhoneFormat } from "../models/phone-format.js";
import type { Servers } from "../servers.js";

export class SecondaryContacts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing secondary contact
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link SecondaryContacts.SecondaryContactsDelete33369209Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  secondaryContactsDelete33369209(
    request: SecondaryContacts.SecondaryContactsDelete33369209Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SecondaryContacts.SecondaryContactsDelete33369209Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/secondary-contacts/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SecondaryContacts.SecondaryContactsDelete33369209Error,
      },
      options,
    );
  }

  /**
   * Get a specific secondary contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SecondaryContacts.SecondaryContactsGet5Ae7C09DError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  secondaryContactsGet5Ae7C09D(
    request: SecondaryContacts.SecondaryContactsGet5Ae7C09DRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiSecondaryContactsApi,
    SecondaryContacts.SecondaryContactsGet5Ae7C09DError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/secondary-contacts/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [
          {
            name: "phoneFormat",
            value: request.phoneFormat,
            schema: s.optional(s.lazy(() => phoneFormatSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema },
        errorFactory: SecondaryContacts.SecondaryContactsGet5Ae7C09DError,
      },
      options,
    );
  }

  /**
   * Get all secondary contacts matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SecondaryContacts.SecondaryContactsGetCd9Bb980Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  secondaryContactsGetCd9Bb980(
    request: SecondaryContacts.SecondaryContactsGetCd9Bb980Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiSecondaryContactsApi[],
    SecondaryContacts.SecondaryContactsGetCd9Bb980Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/secondary-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [
          {
            name: "phoneFormat",
            value: request.phoneFormat,
            schema: s.optional(s.lazy(() => phoneFormatSchema)),
          },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema)),
        },
        errorFactory: SecondaryContacts.SecondaryContactsGetCd9Bb980Error,
      },
      options,
    );
  }

  /**
   * Update (partially) an already existing secondary contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SecondaryContacts.SecondaryContactsPatch29Cc2E85Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  secondaryContactsPatch29Cc2E85(
    request: SecondaryContacts.SecondaryContactsPatch29Cc2E85Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiSecondaryContactsApi,
    SecondaryContacts.SecondaryContactsPatch29Cc2E85Error
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/secondary-contacts/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "id", value: request.idTemplate, schema: s.string() },
        ],
        query: [
          {
            name: "phoneFormat",
            value: request.phoneFormat,
            schema: s.optional(s.lazy(() => phoneFormatSchema)),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "idStatus", value: request.idStatus, schema: s.optional(s.string()) },
            { name: "isUser", value: request.isUser, schema: s.optional(s.boolean()) },
            { name: "company", value: request.company, schema: s.optional(s.string()) },
            { name: "department", value: request.department, schema: s.optional(s.string()) },
            { name: "companyID", value: request.companyId, schema: s.optional(s.string()) },
            { name: "contactType", value: request.contactType, schema: s.optional(s.string()) },
            { name: "namePrefix", value: request.namePrefix, schema: s.optional(s.string()) },
            { name: "firstName", value: request.firstName, schema: s.optional(s.string()) },
            { name: "middleName", value: request.middleName, schema: s.optional(s.string()) },
            { name: "lastName", value: request.lastName, schema: s.optional(s.string()) },
            { name: "nameSuffix", value: request.nameSuffix, schema: s.optional(s.string()) },
            { name: "fullName", value: request.fullName, schema: s.optional(s.string()) },
            { name: "isFavorite", value: request.isFavorite, schema: s.optional(s.boolean()) },
            { name: "isImported", value: request.isImported, schema: s.optional(s.boolean()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "lastResults", value: request.lastResults, schema: s.optional(s.string()) },
            { name: "lastEmail", value: request.lastEmail, schema: s.optional(s.dateTime()) },
            { name: "lastAttempt", value: request.lastAttempt, schema: s.optional(s.dateTime()) },
            { name: "lastReach", value: request.lastReach, schema: s.optional(s.dateTime()) },
            { name: "lastMeeting", value: request.lastMeeting, schema: s.optional(s.dateTime()) },
            { name: "lastLetterSent", value: request.lastLetterSent, schema: s.optional(s.dateTime()) },
            { name: "messengerID", value: request.messengerId, schema: s.optional(s.string()) },
            { name: "referredBy", value: request.referredBy, schema: s.optional(s.string()) },
            { name: "salutation", value: request.salutation, schema: s.optional(s.string()) },
            { name: "jobTitle", value: request.jobTitle, schema: s.optional(s.string()) },
            { name: "amaScore", value: request.amaScore, schema: s.optional(s.int()) },
            { name: "emailAddress", value: request.emailAddress, schema: s.optional(s.string()) },
            { name: "altEmailAddress", value: request.altEmailAddress, schema: s.optional(s.string()) },
            {
              name: "personalEmailAddress",
              value: request.personalEmailAddress,
              schema: s.optional(s.string()),
            },
            { name: "website", value: request.website, schema: s.optional(s.string()) },
            { name: "birthday", value: request.birthday, schema: s.optional(s.dateTime()) },
            {
              name: "businessAddress",
              value: request.businessAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddress1ActWebApiSecondaryContactsApiSchema)),
            },
            { name: "businessPhone", value: request.businessPhone, schema: s.optional(s.string()) },
            { name: "businessExtension", value: request.businessExtension, schema: s.optional(s.string()) },
            { name: "businessCountryCode", value: request.businessCountryCode, schema: s.optional(s.int()) },
            { name: "businessMaskFormat", value: request.businessMaskFormat, schema: s.optional(s.string()) },
            { name: "mobilePhone", value: request.mobilePhone, schema: s.optional(s.string()) },
            { name: "mobileExtension", value: request.mobileExtension, schema: s.optional(s.string()) },
            { name: "mobileCountryCode", value: request.mobileCountryCode, schema: s.optional(s.int()) },
            { name: "mobileMaskFormat", value: request.mobileMaskFormat, schema: s.optional(s.string()) },
            { name: "faxPhone", value: request.faxPhone, schema: s.optional(s.string()) },
            { name: "faxExtension", value: request.faxExtension, schema: s.optional(s.string()) },
            { name: "faxCountryCode", value: request.faxCountryCode, schema: s.optional(s.int()) },
            { name: "faxMaskFormat", value: request.faxMaskFormat, schema: s.optional(s.string()) },
            {
              name: "homeAddress",
              value: request.homeAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddress2ActWebApiSecondaryContactsApiSchema)),
            },
            { name: "homePhone", value: request.homePhone, schema: s.optional(s.string()) },
            { name: "homeExtension", value: request.homeExtension, schema: s.optional(s.string()) },
            { name: "homeCountryCode", value: request.homeCountryCode, schema: s.optional(s.int()) },
            { name: "homeMaskFormat", value: request.homeMaskFormat, schema: s.optional(s.string()) },
            { name: "alternatePhone", value: request.alternatePhone, schema: s.optional(s.string()) },
            { name: "alternateExtension", value: request.alternateExtension, schema: s.optional(s.string()) },
            {
              name: "alternateCountryCode",
              value: request.alternateCountryCode,
              schema: s.optional(s.int()),
            },
            {
              name: "alternateMaskFormat",
              value: request.alternateMaskFormat,
              schema: s.optional(s.string()),
            },
            { name: "pagerPhone", value: request.pagerPhone, schema: s.optional(s.string()) },
            { name: "pagerExtension", value: request.pagerExtension, schema: s.optional(s.string()) },
            { name: "pagerCountryCode", value: request.pagerCountryCode, schema: s.optional(s.int()) },
            { name: "pagerMaskFormat", value: request.pagerMaskFormat, schema: s.optional(s.string()) },
            { name: "aemOptOut", value: request.aemOptOut, schema: s.optional(s.boolean()) },
            { name: "aemBounceBack", value: request.aemBounceBack, schema: s.optional(s.boolean()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
            { name: "quickbooksId", value: request.quickbooksId, schema: s.optional(s.string()) },
            { name: "nylasContactId", value: request.nylasContactId, schema: s.optional(s.string()) },
            {
              name: "customFields",
              value: request.customFields,
              schema: s.optional(s.record(s.string(), s.unknown())),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            { name: "editedBy", value: request.editedBy, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema },
        errorFactory: SecondaryContacts.SecondaryContactsPatch29Cc2E85Error,
      },
      options,
    );
  }

  /**
   * Create a new secondary contact
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link SecondaryContacts.SecondaryContactsPostC7Cbe102Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  secondaryContactsPostC7Cbe102(
    request: SecondaryContacts.SecondaryContactsPostC7Cbe102Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiSecondaryContactsApi,
    SecondaryContacts.SecondaryContactsPostC7Cbe102Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/secondary-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [
          {
            name: "phoneFormat",
            value: request.phoneFormat,
            schema: s.optional(s.lazy(() => phoneFormatSchema)),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "idStatus", value: request.idStatus, schema: s.optional(s.string()) },
            { name: "isUser", value: request.isUser, schema: s.optional(s.boolean()) },
            { name: "company", value: request.company, schema: s.optional(s.string()) },
            { name: "department", value: request.department, schema: s.optional(s.string()) },
            { name: "companyID", value: request.companyId, schema: s.optional(s.string()) },
            { name: "contactType", value: request.contactType, schema: s.optional(s.string()) },
            { name: "namePrefix", value: request.namePrefix, schema: s.optional(s.string()) },
            { name: "firstName", value: request.firstName, schema: s.optional(s.string()) },
            { name: "middleName", value: request.middleName, schema: s.optional(s.string()) },
            { name: "lastName", value: request.lastName, schema: s.optional(s.string()) },
            { name: "nameSuffix", value: request.nameSuffix, schema: s.optional(s.string()) },
            { name: "fullName", value: request.fullName, schema: s.optional(s.string()) },
            { name: "isFavorite", value: request.isFavorite, schema: s.optional(s.boolean()) },
            { name: "isImported", value: request.isImported, schema: s.optional(s.boolean()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "lastResults", value: request.lastResults, schema: s.optional(s.string()) },
            { name: "lastEmail", value: request.lastEmail, schema: s.optional(s.dateTime()) },
            { name: "lastAttempt", value: request.lastAttempt, schema: s.optional(s.dateTime()) },
            { name: "lastReach", value: request.lastReach, schema: s.optional(s.dateTime()) },
            { name: "lastMeeting", value: request.lastMeeting, schema: s.optional(s.dateTime()) },
            { name: "lastLetterSent", value: request.lastLetterSent, schema: s.optional(s.dateTime()) },
            { name: "messengerID", value: request.messengerId, schema: s.optional(s.string()) },
            { name: "referredBy", value: request.referredBy, schema: s.optional(s.string()) },
            { name: "salutation", value: request.salutation, schema: s.optional(s.string()) },
            { name: "jobTitle", value: request.jobTitle, schema: s.optional(s.string()) },
            { name: "amaScore", value: request.amaScore, schema: s.optional(s.int()) },
            { name: "emailAddress", value: request.emailAddress, schema: s.optional(s.string()) },
            { name: "altEmailAddress", value: request.altEmailAddress, schema: s.optional(s.string()) },
            {
              name: "personalEmailAddress",
              value: request.personalEmailAddress,
              schema: s.optional(s.string()),
            },
            { name: "website", value: request.website, schema: s.optional(s.string()) },
            { name: "birthday", value: request.birthday, schema: s.optional(s.dateTime()) },
            {
              name: "businessAddress",
              value: request.businessAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddress1ActWebApiSecondaryContactsApiSchema)),
            },
            { name: "businessPhone", value: request.businessPhone, schema: s.optional(s.string()) },
            { name: "businessExtension", value: request.businessExtension, schema: s.optional(s.string()) },
            { name: "businessCountryCode", value: request.businessCountryCode, schema: s.optional(s.int()) },
            { name: "businessMaskFormat", value: request.businessMaskFormat, schema: s.optional(s.string()) },
            { name: "mobilePhone", value: request.mobilePhone, schema: s.optional(s.string()) },
            { name: "mobileExtension", value: request.mobileExtension, schema: s.optional(s.string()) },
            { name: "mobileCountryCode", value: request.mobileCountryCode, schema: s.optional(s.int()) },
            { name: "mobileMaskFormat", value: request.mobileMaskFormat, schema: s.optional(s.string()) },
            { name: "faxPhone", value: request.faxPhone, schema: s.optional(s.string()) },
            { name: "faxExtension", value: request.faxExtension, schema: s.optional(s.string()) },
            { name: "faxCountryCode", value: request.faxCountryCode, schema: s.optional(s.int()) },
            { name: "faxMaskFormat", value: request.faxMaskFormat, schema: s.optional(s.string()) },
            {
              name: "homeAddress",
              value: request.homeAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddress2ActWebApiSecondaryContactsApiSchema)),
            },
            { name: "homePhone", value: request.homePhone, schema: s.optional(s.string()) },
            { name: "homeExtension", value: request.homeExtension, schema: s.optional(s.string()) },
            { name: "homeCountryCode", value: request.homeCountryCode, schema: s.optional(s.int()) },
            { name: "homeMaskFormat", value: request.homeMaskFormat, schema: s.optional(s.string()) },
            { name: "alternatePhone", value: request.alternatePhone, schema: s.optional(s.string()) },
            { name: "alternateExtension", value: request.alternateExtension, schema: s.optional(s.string()) },
            {
              name: "alternateCountryCode",
              value: request.alternateCountryCode,
              schema: s.optional(s.int()),
            },
            {
              name: "alternateMaskFormat",
              value: request.alternateMaskFormat,
              schema: s.optional(s.string()),
            },
            { name: "pagerPhone", value: request.pagerPhone, schema: s.optional(s.string()) },
            { name: "pagerExtension", value: request.pagerExtension, schema: s.optional(s.string()) },
            { name: "pagerCountryCode", value: request.pagerCountryCode, schema: s.optional(s.int()) },
            { name: "pagerMaskFormat", value: request.pagerMaskFormat, schema: s.optional(s.string()) },
            { name: "aemOptOut", value: request.aemOptOut, schema: s.optional(s.boolean()) },
            { name: "aemBounceBack", value: request.aemBounceBack, schema: s.optional(s.boolean()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
            { name: "quickbooksId", value: request.quickbooksId, schema: s.optional(s.string()) },
            { name: "nylasContactId", value: request.nylasContactId, schema: s.optional(s.string()) },
            {
              name: "customFields",
              value: request.customFields,
              schema: s.optional(s.record(s.string(), s.unknown())),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            { name: "editedBy", value: request.editedBy, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema },
        errorFactory: SecondaryContacts.SecondaryContactsPostC7Cbe102Error,
      },
      options,
    );
  }

  /**
   * Promote secondary contact to primary
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SecondaryContacts.SecondaryContactsPutPromoteBaf24408Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  secondaryContactsPutPromoteBaf24408(
    request: SecondaryContacts.SecondaryContactsPutPromoteBaf24408Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, SecondaryContacts.SecondaryContactsPutPromoteBaf24408Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/secondary-contacts/{id}/promote"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: SecondaryContacts.SecondaryContactsPutPromoteBaf24408Error,
      },
      options,
    );
  }

  /**
   * Update an already existing secondary contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link SecondaryContacts.SecondaryContactsPut5975Aaf3Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  secondaryContactsPut5975Aaf3(
    request: SecondaryContacts.SecondaryContactsPut5975Aaf3Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiSecondaryContactsApi,
    SecondaryContacts.SecondaryContactsPut5975Aaf3Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/secondary-contacts/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "id", value: request.idTemplate, schema: s.string() },
        ],
        query: [
          {
            name: "phoneFormat",
            value: request.phoneFormat,
            schema: s.optional(s.lazy(() => phoneFormatSchema)),
          },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "idStatus", value: request.idStatus, schema: s.optional(s.string()) },
            { name: "isUser", value: request.isUser, schema: s.optional(s.boolean()) },
            { name: "company", value: request.company, schema: s.optional(s.string()) },
            { name: "department", value: request.department, schema: s.optional(s.string()) },
            { name: "companyID", value: request.companyId, schema: s.optional(s.string()) },
            { name: "contactType", value: request.contactType, schema: s.optional(s.string()) },
            { name: "namePrefix", value: request.namePrefix, schema: s.optional(s.string()) },
            { name: "firstName", value: request.firstName, schema: s.optional(s.string()) },
            { name: "middleName", value: request.middleName, schema: s.optional(s.string()) },
            { name: "lastName", value: request.lastName, schema: s.optional(s.string()) },
            { name: "nameSuffix", value: request.nameSuffix, schema: s.optional(s.string()) },
            { name: "fullName", value: request.fullName, schema: s.optional(s.string()) },
            { name: "isFavorite", value: request.isFavorite, schema: s.optional(s.boolean()) },
            { name: "isImported", value: request.isImported, schema: s.optional(s.boolean()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "lastResults", value: request.lastResults, schema: s.optional(s.string()) },
            { name: "lastEmail", value: request.lastEmail, schema: s.optional(s.dateTime()) },
            { name: "lastAttempt", value: request.lastAttempt, schema: s.optional(s.dateTime()) },
            { name: "lastReach", value: request.lastReach, schema: s.optional(s.dateTime()) },
            { name: "lastMeeting", value: request.lastMeeting, schema: s.optional(s.dateTime()) },
            { name: "lastLetterSent", value: request.lastLetterSent, schema: s.optional(s.dateTime()) },
            { name: "messengerID", value: request.messengerId, schema: s.optional(s.string()) },
            { name: "referredBy", value: request.referredBy, schema: s.optional(s.string()) },
            { name: "salutation", value: request.salutation, schema: s.optional(s.string()) },
            { name: "jobTitle", value: request.jobTitle, schema: s.optional(s.string()) },
            { name: "amaScore", value: request.amaScore, schema: s.optional(s.int()) },
            { name: "emailAddress", value: request.emailAddress, schema: s.optional(s.string()) },
            { name: "altEmailAddress", value: request.altEmailAddress, schema: s.optional(s.string()) },
            {
              name: "personalEmailAddress",
              value: request.personalEmailAddress,
              schema: s.optional(s.string()),
            },
            { name: "website", value: request.website, schema: s.optional(s.string()) },
            { name: "birthday", value: request.birthday, schema: s.optional(s.dateTime()) },
            {
              name: "businessAddress",
              value: request.businessAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddress1ActWebApiSecondaryContactsApiSchema)),
            },
            { name: "businessPhone", value: request.businessPhone, schema: s.optional(s.string()) },
            { name: "businessExtension", value: request.businessExtension, schema: s.optional(s.string()) },
            { name: "businessCountryCode", value: request.businessCountryCode, schema: s.optional(s.int()) },
            { name: "businessMaskFormat", value: request.businessMaskFormat, schema: s.optional(s.string()) },
            { name: "mobilePhone", value: request.mobilePhone, schema: s.optional(s.string()) },
            { name: "mobileExtension", value: request.mobileExtension, schema: s.optional(s.string()) },
            { name: "mobileCountryCode", value: request.mobileCountryCode, schema: s.optional(s.int()) },
            { name: "mobileMaskFormat", value: request.mobileMaskFormat, schema: s.optional(s.string()) },
            { name: "faxPhone", value: request.faxPhone, schema: s.optional(s.string()) },
            { name: "faxExtension", value: request.faxExtension, schema: s.optional(s.string()) },
            { name: "faxCountryCode", value: request.faxCountryCode, schema: s.optional(s.int()) },
            { name: "faxMaskFormat", value: request.faxMaskFormat, schema: s.optional(s.string()) },
            {
              name: "homeAddress",
              value: request.homeAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddress2ActWebApiSecondaryContactsApiSchema)),
            },
            { name: "homePhone", value: request.homePhone, schema: s.optional(s.string()) },
            { name: "homeExtension", value: request.homeExtension, schema: s.optional(s.string()) },
            { name: "homeCountryCode", value: request.homeCountryCode, schema: s.optional(s.int()) },
            { name: "homeMaskFormat", value: request.homeMaskFormat, schema: s.optional(s.string()) },
            { name: "alternatePhone", value: request.alternatePhone, schema: s.optional(s.string()) },
            { name: "alternateExtension", value: request.alternateExtension, schema: s.optional(s.string()) },
            {
              name: "alternateCountryCode",
              value: request.alternateCountryCode,
              schema: s.optional(s.int()),
            },
            {
              name: "alternateMaskFormat",
              value: request.alternateMaskFormat,
              schema: s.optional(s.string()),
            },
            { name: "pagerPhone", value: request.pagerPhone, schema: s.optional(s.string()) },
            { name: "pagerExtension", value: request.pagerExtension, schema: s.optional(s.string()) },
            { name: "pagerCountryCode", value: request.pagerCountryCode, schema: s.optional(s.int()) },
            { name: "pagerMaskFormat", value: request.pagerMaskFormat, schema: s.optional(s.string()) },
            { name: "aemOptOut", value: request.aemOptOut, schema: s.optional(s.boolean()) },
            { name: "aemBounceBack", value: request.aemBounceBack, schema: s.optional(s.boolean()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
            { name: "quickbooksId", value: request.quickbooksId, schema: s.optional(s.string()) },
            { name: "nylasContactId", value: request.nylasContactId, schema: s.optional(s.string()) },
            {
              name: "customFields",
              value: request.customFields,
              schema: s.optional(s.record(s.string(), s.unknown())),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            { name: "editedBy", value: request.editedBy, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema },
        errorFactory: SecondaryContacts.SecondaryContactsPut5975Aaf3Error,
      },
      options,
    );
  }
}

export namespace SecondaryContacts {
  export type SecondaryContactsDelete33369209Request = {
    /** The unique identifier for the primary contact. */
    contactId: string;
    /** The unique identifier (id) for a given secondary contact. */
    id: string;
  };

  export class SecondaryContactsDelete33369209Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SecondaryContactsDelete33369209Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SecondaryContactsGet5Ae7C09DRequest = {
    /** The unique identifier for the primary contact. */
    contactId: string;
    /** The unique identifier (id) for a given contact. */
    id: string;
    phoneFormat?: PhoneFormat;
  };

  export class SecondaryContactsGet5Ae7C09DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SecondaryContactsGet5Ae7C09DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SecondaryContactsGetCd9Bb980Request = {
    /** The unique identifier for the primary contact. */
    contactId: string;
    phoneFormat?: PhoneFormat;
  };

  export class SecondaryContactsGetCd9Bb980Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SecondaryContactsGetCd9Bb980Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SecondaryContactsPatch29Cc2E85Request = {
    /** The unique identifier for the primary contact. */
    contactId: string;
    /** The unique identifier (id) for a given secondary contact. */
    idTemplate: string;
    phoneFormat?: PhoneFormat;
    /** The unique identifier (id) for this contact. */
    id?: string;
    /**
     * The relative social or professional position of an individual within a group or organization.
     */
    idStatus?: string;
    /** An indicator if this contact is also a user within the system. */
    isUser?: boolean;
    /** The organization that this contact is associated with. */
    company?: string;
    /** An area of special expertise or responsibility. */
    department?: string;
    /** The unique identifier (companyID) for a given companies. */
    companyId?: string;
    /** The type of contact: Contact, Secondary, or User. */
    contactType?: string;
    /** A patronymic prefix. */
    namePrefix?: string;
    /** A personal given name. */
    firstName?: string;
    /** A name between one's first name and surname. */
    middleName?: string;
    /** The family name or surname. */
    lastName?: string;
    /**
     * Provides additional information about the person that identifies an individual position,
     * educational degree, accreditation, orffice, or honors.
     */
    nameSuffix?: string;
    /**
     * The first name, any middle names, and surname of a contact. This may also include name
     * prefixes and sufixes that are defined within Act!
     */
    fullName?: string;
    /** Assign this contact as a favorite. */
    isFavorite?: boolean;
    /** Identifies last communication or action with a contact. */
    isImported?: boolean;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /** Identifies last communication or action with a contact. */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /** Identifies last communication or action with a contact. */
    lastResults?: string;
    lastEmail?: Date;
    lastAttempt?: Date;
    lastReach?: Date;
    lastMeeting?: Date;
    lastLetterSent?: Date;
    /** An online identifier alias. */
    messengerId?: string;
    /** Indicates how this contact came about. */
    referredBy?: string;
    /** A gesture or utterance made as a greeting or acknowledgment. */
    salutation?: string;
    /** The title or position this contact holds. */
    jobTitle?: string;
    /** The contact's */
    amaScore?: number;
    /** A unique electronic address that an individual can be contacted. */
    emailAddress?: string;
    /** A unique electronic address that an individual can be contacted. */
    altEmailAddress?: string;
    /** A unique electronic address that an individual can be contacted. */
    personalEmailAddress?: string;
    /** The contact's web site. */
    website?: string;
    /** The anniversary of the day on which a person was born. */
    birthday?: Date;
    /** The contact's business address. */
    businessAddress?: ActWebApiModelsAddress1ActWebApiSecondaryContactsApi;
    /** The contact's business phone number. */
    businessPhone?: string;
    /** The contact's business phone number extension. */
    businessExtension?: string;
    /** The contact's business phone country code. */
    businessCountryCode?: number;
    /** The contact's business phone mask format. */
    businessMaskFormat?: string;
    /** The contact's mobile phone number. */
    mobilePhone?: string;
    /** The contact's mobile phone extension. */
    mobileExtension?: string;
    /** The contact's mobile phone country code. */
    mobileCountryCode?: number;
    /** The contact's mobile phone mask format. */
    mobileMaskFormat?: string;
    /** The contact's fax phone number. */
    faxPhone?: string;
    /** The contact's fax phone number extension. */
    faxExtension?: string;
    /** The contact's fax phone country code. */
    faxCountryCode?: number;
    /** The contact's fax phone mask format. */
    faxMaskFormat?: string;
    /** The contact's home address. */
    homeAddress?: ActWebApiModelsAddress2ActWebApiSecondaryContactsApi;
    /** The contact's home phone number. */
    homePhone?: string;
    /** The contact's home phone extension. */
    homeExtension?: string;
    /** The contact's home phone country code. */
    homeCountryCode?: number;
    /** The contact's home phone mask format. */
    homeMaskFormat?: string;
    /** The contact's alternate phone number. */
    alternatePhone?: string;
    /** The contact's alternate phone number extension. */
    alternateExtension?: string;
    /** The contact's alternate phone country code. */
    alternateCountryCode?: number;
    /** The contact's alternate phone mask. */
    alternateMaskFormat?: string;
    /** The contact's pager phone number. */
    pagerPhone?: string;
    /** The contact's pager phone number extension */
    pagerExtension?: string;
    /** The contact's pager phone country code. */
    pagerCountryCode?: number;
    /** The contact's pager phone mask. */
    pagerMaskFormat?: string;
    aemOptOut?: boolean;
    aemBounceBack?: boolean;
    /** The record manager. */
    recordManagerId?: string;
    /** Quickbooks external Id to match record with quickbooks contact */
    quickbooksId?: string;
    /** Nylas contact Id to match record with a contact */
    nylasContactId?: string;
    customFields?: Record<string, unknown>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class SecondaryContactsPatch29Cc2E85Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SecondaryContactsPatch29Cc2E85Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SecondaryContactsPostC7Cbe102Request = {
    /** The unique identifier for the primary contact. */
    contactId: string;
    phoneFormat?: PhoneFormat;
    /** The unique identifier (id) for this contact. */
    id?: string;
    /**
     * The relative social or professional position of an individual within a group or organization.
     */
    idStatus?: string;
    /** An indicator if this contact is also a user within the system. */
    isUser?: boolean;
    /** The organization that this contact is associated with. */
    company?: string;
    /** An area of special expertise or responsibility. */
    department?: string;
    /** The unique identifier (companyID) for a given companies. */
    companyId?: string;
    /** The type of contact: Contact, Secondary, or User. */
    contactType?: string;
    /** A patronymic prefix. */
    namePrefix?: string;
    /** A personal given name. */
    firstName?: string;
    /** A name between one's first name and surname. */
    middleName?: string;
    /** The family name or surname. */
    lastName?: string;
    /**
     * Provides additional information about the person that identifies an individual position,
     * educational degree, accreditation, orffice, or honors.
     */
    nameSuffix?: string;
    /**
     * The first name, any middle names, and surname of a contact. This may also include name
     * prefixes and sufixes that are defined within Act!
     */
    fullName?: string;
    /** Assign this contact as a favorite. */
    isFavorite?: boolean;
    /** Identifies last communication or action with a contact. */
    isImported?: boolean;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /** Identifies last communication or action with a contact. */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /** Identifies last communication or action with a contact. */
    lastResults?: string;
    lastEmail?: Date;
    lastAttempt?: Date;
    lastReach?: Date;
    lastMeeting?: Date;
    lastLetterSent?: Date;
    /** An online identifier alias. */
    messengerId?: string;
    /** Indicates how this contact came about. */
    referredBy?: string;
    /** A gesture or utterance made as a greeting or acknowledgment. */
    salutation?: string;
    /** The title or position this contact holds. */
    jobTitle?: string;
    /** The contact's */
    amaScore?: number;
    /** A unique electronic address that an individual can be contacted. */
    emailAddress?: string;
    /** A unique electronic address that an individual can be contacted. */
    altEmailAddress?: string;
    /** A unique electronic address that an individual can be contacted. */
    personalEmailAddress?: string;
    /** The contact's web site. */
    website?: string;
    /** The anniversary of the day on which a person was born. */
    birthday?: Date;
    /** The contact's business address. */
    businessAddress?: ActWebApiModelsAddress1ActWebApiSecondaryContactsApi;
    /** The contact's business phone number. */
    businessPhone?: string;
    /** The contact's business phone number extension. */
    businessExtension?: string;
    /** The contact's business phone country code. */
    businessCountryCode?: number;
    /** The contact's business phone mask format. */
    businessMaskFormat?: string;
    /** The contact's mobile phone number. */
    mobilePhone?: string;
    /** The contact's mobile phone extension. */
    mobileExtension?: string;
    /** The contact's mobile phone country code. */
    mobileCountryCode?: number;
    /** The contact's mobile phone mask format. */
    mobileMaskFormat?: string;
    /** The contact's fax phone number. */
    faxPhone?: string;
    /** The contact's fax phone number extension. */
    faxExtension?: string;
    /** The contact's fax phone country code. */
    faxCountryCode?: number;
    /** The contact's fax phone mask format. */
    faxMaskFormat?: string;
    /** The contact's home address. */
    homeAddress?: ActWebApiModelsAddress2ActWebApiSecondaryContactsApi;
    /** The contact's home phone number. */
    homePhone?: string;
    /** The contact's home phone extension. */
    homeExtension?: string;
    /** The contact's home phone country code. */
    homeCountryCode?: number;
    /** The contact's home phone mask format. */
    homeMaskFormat?: string;
    /** The contact's alternate phone number. */
    alternatePhone?: string;
    /** The contact's alternate phone number extension. */
    alternateExtension?: string;
    /** The contact's alternate phone country code. */
    alternateCountryCode?: number;
    /** The contact's alternate phone mask. */
    alternateMaskFormat?: string;
    /** The contact's pager phone number. */
    pagerPhone?: string;
    /** The contact's pager phone number extension */
    pagerExtension?: string;
    /** The contact's pager phone country code. */
    pagerCountryCode?: number;
    /** The contact's pager phone mask. */
    pagerMaskFormat?: string;
    aemOptOut?: boolean;
    aemBounceBack?: boolean;
    /** The record manager. */
    recordManagerId?: string;
    /** Quickbooks external Id to match record with quickbooks contact */
    quickbooksId?: string;
    /** Nylas contact Id to match record with a contact */
    nylasContactId?: string;
    customFields?: Record<string, unknown>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class SecondaryContactsPostC7Cbe102Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SecondaryContactsPostC7Cbe102Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SecondaryContactsPutPromoteBaf24408Request = {
    /** The unique identifier for the primary contact. */
    contactId: string;
    /** The unique identifier (id) for a given secondary contact. */
    id: string;
  };

  export class SecondaryContactsPutPromoteBaf24408Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SecondaryContactsPutPromoteBaf24408Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type SecondaryContactsPut5975Aaf3Request = {
    /** The unique identifier for the primary contact. */
    contactId: string;
    /** The unique identifier (id) for a given secondary contact. */
    idTemplate: string;
    phoneFormat?: PhoneFormat;
    /** The unique identifier (id) for this contact. */
    id?: string;
    /**
     * The relative social or professional position of an individual within a group or organization.
     */
    idStatus?: string;
    /** An indicator if this contact is also a user within the system. */
    isUser?: boolean;
    /** The organization that this contact is associated with. */
    company?: string;
    /** An area of special expertise or responsibility. */
    department?: string;
    /** The unique identifier (companyID) for a given companies. */
    companyId?: string;
    /** The type of contact: Contact, Secondary, or User. */
    contactType?: string;
    /** A patronymic prefix. */
    namePrefix?: string;
    /** A personal given name. */
    firstName?: string;
    /** A name between one's first name and surname. */
    middleName?: string;
    /** The family name or surname. */
    lastName?: string;
    /**
     * Provides additional information about the person that identifies an individual position,
     * educational degree, accreditation, orffice, or honors.
     */
    nameSuffix?: string;
    /**
     * The first name, any middle names, and surname of a contact. This may also include name
     * prefixes and sufixes that are defined within Act!
     */
    fullName?: string;
    /** Assign this contact as a favorite. */
    isFavorite?: boolean;
    /** Identifies last communication or action with a contact. */
    isImported?: boolean;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /** Identifies last communication or action with a contact. */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /** Identifies last communication or action with a contact. */
    lastResults?: string;
    lastEmail?: Date;
    lastAttempt?: Date;
    lastReach?: Date;
    lastMeeting?: Date;
    lastLetterSent?: Date;
    /** An online identifier alias. */
    messengerId?: string;
    /** Indicates how this contact came about. */
    referredBy?: string;
    /** A gesture or utterance made as a greeting or acknowledgment. */
    salutation?: string;
    /** The title or position this contact holds. */
    jobTitle?: string;
    /** The contact's */
    amaScore?: number;
    /** A unique electronic address that an individual can be contacted. */
    emailAddress?: string;
    /** A unique electronic address that an individual can be contacted. */
    altEmailAddress?: string;
    /** A unique electronic address that an individual can be contacted. */
    personalEmailAddress?: string;
    /** The contact's web site. */
    website?: string;
    /** The anniversary of the day on which a person was born. */
    birthday?: Date;
    /** The contact's business address. */
    businessAddress?: ActWebApiModelsAddress1ActWebApiSecondaryContactsApi;
    /** The contact's business phone number. */
    businessPhone?: string;
    /** The contact's business phone number extension. */
    businessExtension?: string;
    /** The contact's business phone country code. */
    businessCountryCode?: number;
    /** The contact's business phone mask format. */
    businessMaskFormat?: string;
    /** The contact's mobile phone number. */
    mobilePhone?: string;
    /** The contact's mobile phone extension. */
    mobileExtension?: string;
    /** The contact's mobile phone country code. */
    mobileCountryCode?: number;
    /** The contact's mobile phone mask format. */
    mobileMaskFormat?: string;
    /** The contact's fax phone number. */
    faxPhone?: string;
    /** The contact's fax phone number extension. */
    faxExtension?: string;
    /** The contact's fax phone country code. */
    faxCountryCode?: number;
    /** The contact's fax phone mask format. */
    faxMaskFormat?: string;
    /** The contact's home address. */
    homeAddress?: ActWebApiModelsAddress2ActWebApiSecondaryContactsApi;
    /** The contact's home phone number. */
    homePhone?: string;
    /** The contact's home phone extension. */
    homeExtension?: string;
    /** The contact's home phone country code. */
    homeCountryCode?: number;
    /** The contact's home phone mask format. */
    homeMaskFormat?: string;
    /** The contact's alternate phone number. */
    alternatePhone?: string;
    /** The contact's alternate phone number extension. */
    alternateExtension?: string;
    /** The contact's alternate phone country code. */
    alternateCountryCode?: number;
    /** The contact's alternate phone mask. */
    alternateMaskFormat?: string;
    /** The contact's pager phone number. */
    pagerPhone?: string;
    /** The contact's pager phone number extension */
    pagerExtension?: string;
    /** The contact's pager phone country code. */
    pagerCountryCode?: number;
    /** The contact's pager phone mask. */
    pagerMaskFormat?: string;
    aemOptOut?: boolean;
    aemBounceBack?: boolean;
    /** The record manager. */
    recordManagerId?: string;
    /** Quickbooks external Id to match record with quickbooks contact */
    quickbooksId?: string;
    /** Nylas contact Id to match record with a contact */
    nylasContactId?: string;
    customFields?: Record<string, unknown>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class SecondaryContactsPut5975Aaf3Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SecondaryContactsPut5975Aaf3Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
