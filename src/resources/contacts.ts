import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsAddressVariantBhwthgSchema,
  type ActWebApiModelsAddressVariantBhwthg,
} from "../models/act-web-api-models-address-variant-bhwthg.js";
import {
  actWebApiModelsAddressVariantHnjfvwSchema,
  type ActWebApiModelsAddressVariantHnjfvw,
} from "../models/act-web-api-models-address-variant-hnjfvw.js";
import {
  actWebApiModelsContactsAccessLevelSchema,
  type ActWebApiModelsContactsAccessLevel,
} from "../models/act-web-api-models-contacts-access-level.js";
import {
  actWebApiModelsContactsContactActWebApiContactsApiSchema,
  type ActWebApiModelsContactsContactActWebApiContactsApi,
} from "../models/act-web-api-models-contacts-contact-act-web-api-contacts-api.js";
import {
  actWebApiModelsUsersAccessorSchema,
  type ActWebApiModelsUsersAccessor,
} from "../models/act-web-api-models-users-accessor.js";
import {
  actWebApiModelsUsersWebInfoSchema,
  type ActWebApiModelsUsersWebInfo,
} from "../models/act-web-api-models-users-web-info.js";
import { phoneFormatSchema, type PhoneFormat } from "../models/phone-format.js";
import { typeSchema, type Type } from "../models/type.js";
import type { Servers } from "../servers.js";

export class Contacts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Dissociate a list of contact from a specific company
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Contacts.ContactsDeleteAssociatedContactsFromCompany01636144Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsDeleteAssociatedContactsFromCompany01636144(
    request: Contacts.ContactsDeleteAssociatedContactsFromCompany01636144Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteAssociatedContactsFromCompany01636144Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/associated-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "contacts", value: request.contacts, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.ContactsDeleteAssociatedContactsFromCompany01636144Error,
      },
      options,
    );
  }

  /**
   * Dissociate a list of contact from a specific company
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Contacts.ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsDeleteAssociatedContactsFromCompanyBf82Bc0F(
    request: Contacts.ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/associated-contacts/{contactId}"),
        auth: noneAuth,
        pathParams: [
          { name: "companyId", value: request.companyId, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FError,
      },
      options,
    );
  }

  /**
   * Dissociate a contact from a specific group
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Contacts.ContactsDeleteAssociatedContactsFromGroup62F8F0FaError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsDeleteAssociatedContactsFromGroup62F8F0Fa(
    request: Contacts.ContactsDeleteAssociatedContactsFromGroup62F8F0FaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteAssociatedContactsFromGroup62F8F0FaError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-contacts/{contactId}"),
        auth: noneAuth,
        pathParams: [
          { name: "groupId", value: request.groupId, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.ContactsDeleteAssociatedContactsFromGroup62F8F0FaError,
      },
      options,
    );
  }

  /**
   * Dissociate a list of contact from a specific group
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Contacts.ContactsDeleteAssociatedContactsFromGroupAcb6D180Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsDeleteAssociatedContactsFromGroupAcb6D180(
    request: Contacts.ContactsDeleteAssociatedContactsFromGroupAcb6D180Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteAssociatedContactsFromGroupAcb6D180Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "contacts", value: request.contacts, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.ContactsDeleteAssociatedContactsFromGroupAcb6D180Error,
      },
      options,
    );
  }

  /**
   * Dissociate a list of contacts from a specific opportunity
   *
   * @returns OK
   *
   * @throws {@link Contacts.ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsDeleteAssociatedContactsFromOpportunity1D52Afd2(
    request: Contacts.ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "contacts", value: request.contacts, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Error,
      },
      options,
    );
  }

  /**
   * Dissociate a contact from a specific opportunity
   *
   * @returns OK
   *
   * @throws {@link Contacts.ContactsDeleteAssociatedContactsFromOpportunity474A1A27Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsDeleteAssociatedContactsFromOpportunity474A1A27(
    request: Contacts.ContactsDeleteAssociatedContactsFromOpportunity474A1A27Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsDeleteAssociatedContactsFromOpportunity474A1A27Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/opportunities/{opportunityId}/associated-contacts/{contactId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsDeleteAssociatedContactsFromOpportunity474A1A27Error,
      },
      options,
    );
  }

  /**
   * Delete a specific contact
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Contacts.ContactsDeleteContact59870332Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsDeleteContact59870332(
    request: Contacts.ContactsDeleteContact59870332Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteContact59870332Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Contacts.ContactsDeleteContact59870332Error,
      },
      options,
    );
  }

  /**
   * List of contacts from a specific company and matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetAssociatedContactsFromCompany34A1C438Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetAssociatedContactsFromCompany34A1C438(
    request: Contacts.ContactsGetAssociatedContactsFromCompany34A1C438Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsGetAssociatedContactsFromCompany34A1C438Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/associated-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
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
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsGetAssociatedContactsFromCompany34A1C438Error,
      },
      options,
    );
  }

  /**
   * List of contacts from a specific custom entity and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetAssociatedContactsFromCustomEntity6197F6E7Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetAssociatedContactsFromCustomEntity6197F6E7(
    request: Contacts.ContactsGetAssociatedContactsFromCustomEntity6197F6E7Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsGetAssociatedContactsFromCustomEntity6197F6E7Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/{entityName}/{id}/associated-contacts"),
        auth: noneAuth,
        pathParams: [
          { name: "entityName", value: request.entityName, schema: s.string() },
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
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsGetAssociatedContactsFromCustomEntity6197F6E7Error,
      },
      options,
    );
  }

  /**
   * List of contacts from a specific group and matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetAssociatedContactsFromGroup8Fb71684Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetAssociatedContactsFromGroup8Fb71684(
    request: Contacts.ContactsGetAssociatedContactsFromGroup8Fb71684Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsGetAssociatedContactsFromGroup8Fb71684Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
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
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsGetAssociatedContactsFromGroup8Fb71684Error,
      },
      options,
    );
  }

  /**
   * List of contacts from a specific opportunity and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetAssociatedContactsFromOpportunity25342Ca2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetAssociatedContactsFromOpportunity25342Ca2(
    request: Contacts.ContactsGetAssociatedContactsFromOpportunity25342Ca2Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsGetAssociatedContactsFromOpportunity25342Ca2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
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
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsGetAssociatedContactsFromOpportunity25342Ca2Error,
      },
      options,
    );
  }

  /**
   * Get all contact access levels matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetContactAccessLevel1Fd81CbeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetContactAccessLevel1Fd81Cbe(
    request: Contacts.ContactsGetContactAccessLevel1Fd81CbeRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsContactsAccessLevel, Contacts.ContactsGetContactAccessLevel1Fd81CbeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/access"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsAccessLevelSchema },
        errorFactory: Contacts.ContactsGetContactAccessLevel1Fd81CbeError,
      },
      options,
    );
  }

  /**
   * Get contact webinfo hyperlinks matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetContactWebInfo52862Aa8Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetContactWebInfo52862Aa8(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersWebInfo[], Contacts.ContactsGetContactWebInfo52862Aa8Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/webinfo"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsUsersWebInfoSchema)) },
        errorFactory: Contacts.ContactsGetContactWebInfo52862Aa8Error,
      },
      options,
    );
  }

  /**
   * Get a specific contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetContactE09Eb702Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetContactE09Eb702(
    request: Contacts.ContactsGetContactE09Eb702Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi,
    Contacts.ContactsGetContactE09Eb702Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}"),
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
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiContactsApiSchema },
        errorFactory: Contacts.ContactsGetContactE09Eb702Error,
      },
      options,
    );
  }

  /**
   * Get a distinct list of contact(s) within a comma-delimited group array matching…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetContactsByGroupArray1477F23BError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetContactsByGroupArray1477F23B(
    request: Contacts.ContactsGetContactsByGroupArray1477F23BRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsGetContactsByGroupArray1477F23BError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/group-contacts"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "ids", value: request.ids, schema: s.optional(s.array(s.string())) },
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
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsGetContactsByGroupArray1477F23BError,
      },
      options,
    );
  }

  /**
   * Get a specific contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetContactsByIds55F074BdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetContactsByIds55F074Bd(
    request: Contacts.ContactsGetContactsByIds55F074BdRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsGetContactsByIds55F074BdError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/by-ids"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "ids", value: request.ids, schema: s.array(s.string()) },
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
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsGetContactsByIds55F074BdError,
      },
      options,
    );
  }

  /**
   * Get all contact(s) that are nearby a given latitude and longitude and matching…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetContactsNearby79C9A6E2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetContactsNearby79C9A6E2(
    request: Contacts.ContactsGetContactsNearby79C9A6E2Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsGetContactsNearby79C9A6E2Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/nearby"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "latitude", value: request.latitude, schema: s.float64() },
          { name: "longitude", value: request.longitude, schema: s.float64() },
          { name: "radius", value: request.radius, schema: s.int() },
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
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsGetContactsNearby79C9A6E2Error,
      },
      options,
    );
  }

  /**
   * Get all contacts matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetContacts70C5959AError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetContacts70C5959A(
    request: Contacts.ContactsGetContacts70C5959ARequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsGetContacts70C5959AError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts"),
        auth: noneAuth,
        pathParams: [],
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
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsGetContacts70C5959AError,
      },
      options,
    );
  }

  /**
   * Get the current users contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsGetMyRecordA9Bca3EbError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsGetMyRecordA9Bca3Eb(
    request: Contacts.ContactsGetMyRecordA9Bca3EbRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi,
    Contacts.ContactsGetMyRecordA9Bca3EbError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/myrecord"),
        auth: noneAuth,
        pathParams: [],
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
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiContactsApiSchema },
        errorFactory: Contacts.ContactsGetMyRecordA9Bca3EbError,
      },
      options,
    );
  }

  /**
   * Update (partially) an already existing contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPatchContact7296Ff7DError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPatchContact7296Ff7D(
    request: Contacts.ContactsPatchContact7296Ff7DRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi,
    Contacts.ContactsPatchContact7296Ff7DError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}"),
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
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantHnjfvwSchema)),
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
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantBhwthgSchema)),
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
              schema: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            { name: "editedBy", value: request.editedBy, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiContactsApiSchema },
        errorFactory: Contacts.ContactsPatchContact7296Ff7DError,
      },
      options,
    );
  }

  /**
   * Create a new Contact
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Contacts.ContactsPostContact03914590Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPostContact03914590(
    request: Contacts.ContactsPostContact03914590Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi,
    Contacts.ContactsPostContact03914590Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/contacts"),
        auth: noneAuth,
        pathParams: [],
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
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantHnjfvwSchema)),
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
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantBhwthgSchema)),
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
              schema: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            { name: "editedBy", value: request.editedBy, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiContactsApiSchema },
        errorFactory: Contacts.ContactsPostContact03914590Error,
      },
      options,
    );
  }

  /**
   * Associate a contact to a specific company
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutAssociatedContactsToCompany621Af2E3Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutAssociatedContactsToCompany621Af2E3(
    request: Contacts.ContactsPutAssociatedContactsToCompany621Af2E3Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsPutAssociatedContactsToCompany621Af2E3Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/associated-contacts/{contactId}"),
        auth: noneAuth,
        pathParams: [
          { name: "companyId", value: request.companyId, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsPutAssociatedContactsToCompany621Af2E3Error,
      },
      options,
    );
  }

  /**
   * Associate a list of contact to a specific company
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutAssociatedContactsToCompanyAff2F533Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutAssociatedContactsToCompanyAff2F533(
    request: Contacts.ContactsPutAssociatedContactsToCompanyAff2F533Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsPutAssociatedContactsToCompanyAff2F533Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/associated-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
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
          value: [{ name: "contacts", value: request.contacts, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsPutAssociatedContactsToCompanyAff2F533Error,
      },
      options,
    );
  }

  /**
   * Assign the list of contacts to selected group
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutAssociatedContactsToGroup4264268CError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutAssociatedContactsToGroup4264268C(
    request: Contacts.ContactsPutAssociatedContactsToGroup4264268CRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsPutAssociatedContactsToGroup4264268CError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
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
          value: [{ name: "contacts", value: request.contacts, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsPutAssociatedContactsToGroup4264268CError,
      },
      options,
    );
  }

  /**
   * Assign a contacts to selected group
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutAssociatedContactsToGroupF1Ca97F7Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutAssociatedContactsToGroupF1Ca97F7(
    request: Contacts.ContactsPutAssociatedContactsToGroupF1Ca97F7Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsPutAssociatedContactsToGroupF1Ca97F7Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-contacts/{contactId}"),
        auth: noneAuth,
        pathParams: [
          { name: "groupId", value: request.groupId, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsPutAssociatedContactsToGroupF1Ca97F7Error,
      },
      options,
    );
  }

  /**
   * Associate a list of contacts to a specific opportunity
   *
   * @returns OK indicates that the request has been successfully processed and that the response
   * contain list of assigned contacts.
   *
   * @throws {@link Contacts.ContactsPutAssociatedContactsToOpportunity098F6405Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutAssociatedContactsToOpportunity098F6405(
    request: Contacts.ContactsPutAssociatedContactsToOpportunity098F6405Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsPutAssociatedContactsToOpportunity098F6405Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/opportunities/{opportunityId}/associated-contacts/{contactId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
          { name: "contactId", value: request.contactId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsPutAssociatedContactsToOpportunity098F6405Error,
      },
      options,
    );
  }

  /**
   * Associate a list of contacts to a specific opportunity
   *
   * @returns OK indicates that the request has been successfully processed and that the response
   * contain list of assigned contacts.
   *
   * @throws {@link Contacts.ContactsPutAssociatedContactsToOpportunityC1B26508Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutAssociatedContactsToOpportunityC1B26508(
    request: Contacts.ContactsPutAssociatedContactsToOpportunityC1B26508Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsPutAssociatedContactsToOpportunityC1B26508Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-contacts"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "contacts", value: request.contacts, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsPutAssociatedContactsToOpportunityC1B26508Error,
      },
      options,
    );
  }

  /**
   * Update an already existing contact access level accessors
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutContactAccessors626023E8Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutContactAccessors626023E8(
    request: Contacts.ContactsPutContactAccessors626023E8Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsContactsAccessLevel, Contacts.ContactsPutContactAccessors626023E8Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/access"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "type", value: request.type, schema: s.optional(s.lazy(() => typeSchema)) },
            {
              name: "accessors",
              value: request.accessors,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsUsersAccessorSchema))),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsAccessLevelSchema },
        errorFactory: Contacts.ContactsPutContactAccessors626023E8Error,
      },
      options,
    );
  }

  /**
   * Update an already existing contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutContact9B5285C5Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutContact9B5285C5(
    request: Contacts.ContactsPutContact9B5285C5Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi,
    Contacts.ContactsPutContact9B5285C5Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}"),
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
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantHnjfvwSchema)),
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
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantBhwthgSchema)),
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
              schema: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            { name: "editedBy", value: request.editedBy, schema: s.optional(s.string()) },
            { name: "recordManager", value: request.recordManager, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiContactsApiSchema },
        errorFactory: Contacts.ContactsPutContact9B5285C5Error,
      },
      options,
    );
  }

  /**
   * Duplicate an array of contacts
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutDuplicateContacts5Bfa5E9AError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutDuplicateContacts5Bfa5E9A(
    request: Contacts.ContactsPutDuplicateContacts5Bfa5E9ARequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsPutDuplicateContacts5Bfa5E9AError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/duplicate"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "primaryFields", value: request.primaryFields, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "contacts", value: request.contacts, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsPutDuplicateContacts5Bfa5E9AError,
      },
      options,
    );
  }

  /**
   * Duplicate a given contacts
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutDuplicateContactsA9B3D92AError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutDuplicateContactsA9B3D92A(
    request: Contacts.ContactsPutDuplicateContactsA9B3D92ARequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi[],
    Contacts.ContactsPutDuplicateContactsA9B3D92AError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/duplicate"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [{ name: "primaryFields", value: request.primaryFields, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiContactsApiSchema)),
        },
        errorFactory: Contacts.ContactsPutDuplicateContactsA9B3D92AError,
      },
      options,
    );
  }

  /**
   * Update an already existing contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutHotLeadSubscription2249F5F4Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutHotLeadSubscription2249F5F4(
    request: Contacts.ContactsPutHotLeadSubscription2249F5F4Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiContactsApi,
    Contacts.ContactsPutHotLeadSubscription2249F5F4Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/hotlead-subscription"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [{ name: "active", value: request.active, schema: s.optional(s.boolean()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsContactActWebApiContactsApiSchema },
        errorFactory: Contacts.ContactsPutHotLeadSubscription2249F5F4Error,
      },
      options,
    );
  }

  /**
   * Contacts put web info 802 BA403
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Contacts.ContactsPutWebInfo802Ba403Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  contactsPutWebInfo802Ba403(
    request: Contacts.ContactsPutWebInfo802Ba403Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsContactsAccessLevel, Contacts.ContactsPutWebInfo802Ba403Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/webinfo/{id}/HyperLink/{linkId}"),
        auth: noneAuth,
        pathParams: [
          { name: "id", value: request.idTemplate, schema: s.string() },
          { name: "linkId", value: request.linkId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "href", value: request.href, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsAccessLevelSchema },
        errorFactory: Contacts.ContactsPutWebInfo802Ba403Error,
      },
      options,
    );
  }
}

export namespace Contacts {
  export type ContactsDeleteAssociatedContactsFromCompany01636144Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** List of contact identifiers. */
    contacts?: string[];
  };

  export class ContactsDeleteAssociatedContactsFromCompany01636144Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsDeleteAssociatedContactsFromCompany01636144Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FRequest = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsDeleteAssociatedContactsFromGroup62F8F0FaRequest = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class ContactsDeleteAssociatedContactsFromGroup62F8F0FaError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsDeleteAssociatedContactsFromGroup62F8F0FaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsDeleteAssociatedContactsFromGroupAcb6D180Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    /** List of contact identifiers. */
    contacts?: string[];
  };

  export class ContactsDeleteAssociatedContactsFromGroupAcb6D180Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsDeleteAssociatedContactsFromGroupAcb6D180Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** List of contact identifiers. */
    contacts?: string[];
  };

  export class ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsDeleteAssociatedContactsFromOpportunity474A1A27Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class ContactsDeleteAssociatedContactsFromOpportunity474A1A27Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsDeleteAssociatedContactsFromOpportunity474A1A27Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsDeleteContact59870332Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class ContactsDeleteContact59870332Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsDeleteContact59870332Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetAssociatedContactsFromCompany34A1C438Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetAssociatedContactsFromCompany34A1C438Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetAssociatedContactsFromCompany34A1C438Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetAssociatedContactsFromCustomEntity6197F6E7Request = {
    /** The name of the custom entity. */
    entityName: string;
    /** The unique identifier (id) for a given entity row */
    id: string;
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetAssociatedContactsFromCustomEntity6197F6E7Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetAssociatedContactsFromCustomEntity6197F6E7Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetAssociatedContactsFromGroup8Fb71684Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetAssociatedContactsFromGroup8Fb71684Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetAssociatedContactsFromGroup8Fb71684Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetAssociatedContactsFromOpportunity25342Ca2Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetAssociatedContactsFromOpportunity25342Ca2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetAssociatedContactsFromOpportunity25342Ca2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetContactAccessLevel1Fd81CbeRequest = {
    /** The unique identifier for the contact. */
    contactId: string;
  };

  export class ContactsGetContactAccessLevel1Fd81CbeError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetContactAccessLevel1Fd81CbeError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class ContactsGetContactWebInfo52862Aa8Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetContactWebInfo52862Aa8Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetContactE09Eb702Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetContactE09Eb702Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetContactE09Eb702Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetContactsByGroupArray1477F23BRequest = {
    /** An comma-delimited string array of unique identifier (id) for a given group. */
    ids?: string[];
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetContactsByGroupArray1477F23BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetContactsByGroupArray1477F23BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetContactsByIds55F074BdRequest = {
    /** A list of unique identifier (id) for a given contact. */
    ids: string[];
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetContactsByIds55F074BdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetContactsByIds55F074BdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetContactsNearby79C9A6E2Request = {
    /**
     * The angular distance of a place north or south of the earth's equator, or of a celestial
     * object north or south of the celestial equator, usually expressed in degrees and minutes.
     */
    latitude: number;
    /**
     * The angular distance of a place east or west of the meridian at Greenwich, England, or west
     * of the standard meridian of a celestial object, usually expressed in degrees and minutes.
     */
    longitude: number;
    /** The circumference distance in kilometers from the given latitude and longitude. */
    radius: number;
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetContactsNearby79C9A6E2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetContactsNearby79C9A6E2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetContacts70C5959ARequest = {
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetContacts70C5959AError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetContacts70C5959AError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsGetMyRecordA9Bca3EbRequest = {
    phoneFormat?: PhoneFormat;
  };

  export class ContactsGetMyRecordA9Bca3EbError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsGetMyRecordA9Bca3EbError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPatchContact7296Ff7DRequest = {
    /** The unique identifier (id) for a given contact. */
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
    businessAddress?: ActWebApiModelsAddressVariantHnjfvw;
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
    homeAddress?: ActWebApiModelsAddressVariantBhwthg;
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
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class ContactsPatchContact7296Ff7DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPatchContact7296Ff7DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPostContact03914590Request = {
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
    businessAddress?: ActWebApiModelsAddressVariantHnjfvw;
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
    homeAddress?: ActWebApiModelsAddressVariantBhwthg;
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
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class ContactsPostContact03914590Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPostContact03914590Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutAssociatedContactsToCompany621Af2E3Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class ContactsPutAssociatedContactsToCompany621Af2E3Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutAssociatedContactsToCompany621Af2E3Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutAssociatedContactsToCompanyAff2F533Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    phoneFormat?: PhoneFormat;
    /** List of contact identifiers. */
    contacts?: string[];
  };

  export class ContactsPutAssociatedContactsToCompanyAff2F533Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutAssociatedContactsToCompanyAff2F533Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutAssociatedContactsToGroup4264268CRequest = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    phoneFormat?: PhoneFormat;
    /** List of contact identifiers. */
    contacts?: string[];
  };

  export class ContactsPutAssociatedContactsToGroup4264268CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutAssociatedContactsToGroup4264268CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutAssociatedContactsToGroupF1Ca97F7Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class ContactsPutAssociatedContactsToGroupF1Ca97F7Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutAssociatedContactsToGroupF1Ca97F7Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutAssociatedContactsToOpportunity098F6405Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class ContactsPutAssociatedContactsToOpportunity098F6405Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutAssociatedContactsToOpportunity098F6405Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutAssociatedContactsToOpportunityC1B26508Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** List of contact identifiers. */
    contacts?: string[];
  };

  export class ContactsPutAssociatedContactsToOpportunityC1B26508Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutAssociatedContactsToOpportunityC1B26508Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutContactAccessors626023E8Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** Defines the entity's access level. */
    type?: Type;
    /** The accessors that have been selected for limited access. */
    accessors?: ActWebApiModelsUsersAccessor[];
  };

  export class ContactsPutContactAccessors626023E8Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutContactAccessors626023E8Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutContact9B5285C5Request = {
    /** The unique identifier (id) for a given contact. */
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
    businessAddress?: ActWebApiModelsAddressVariantHnjfvw;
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
    homeAddress?: ActWebApiModelsAddressVariantBhwthg;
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
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class ContactsPutContact9B5285C5Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutContact9B5285C5Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutDuplicateContacts5Bfa5E9ARequest = {
    /** Duplicate contact will only primary fields: {Primary Fields: True | All Fields: false */
    primaryFields?: boolean;
    /** List of contact identifiers. */
    contacts?: string[];
  };

  export class ContactsPutDuplicateContacts5Bfa5E9AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutDuplicateContacts5Bfa5E9AError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutDuplicateContactsA9B3D92ARequest = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** Duplicate contact will only primary fields: {Primary Fields: True | All Fields: false */
    primaryFields?: boolean;
  };

  export class ContactsPutDuplicateContactsA9B3D92AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutDuplicateContactsA9B3D92AError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutHotLeadSubscription2249F5F4Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** If the contact will be subscribed to hot leads. */
    active?: boolean;
  };

  export class ContactsPutHotLeadSubscription2249F5F4Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutHotLeadSubscription2249F5F4Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ContactsPutWebInfo802Ba403Request = {
    /** The unique identifier (id) for a given WebInfo Group. */
    idTemplate: string;
    /** The unique identifier (id) for a WebInfo Group HyperLink. */
    linkId: string;
    id?: string;
    /** Name of the anchor link tag */
    name?: string;
    /** Specifies the URL of the page the link will redirect to. */
    href?: string;
  };

  export class ContactsPutWebInfo802Ba403Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ContactsPutWebInfo802Ba403Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
