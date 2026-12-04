import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsAddressVariantSuwimiSchema,
  type ActWebApiModelsAddressVariantSuwimi,
} from "../models/act-web-api-models-address-variant-suwimi.js";
import {
  actWebApiModelsAddressVariantUbgfaaSchema,
  type ActWebApiModelsAddressVariantUbgfaa,
} from "../models/act-web-api-models-address-variant-ubgfaa.js";
import {
  actWebApiModelsAddressVariantWxdvxvSchema,
  type ActWebApiModelsAddressVariantWxdvxv,
} from "../models/act-web-api-models-address-variant-wxdvxv.js";
import {
  actWebApiModelsCompaniesCompanySchema,
  type ActWebApiModelsCompaniesCompany,
} from "../models/act-web-api-models-companies-company.js";
import {
  actWebApiModelsCompaniesSubCompanySchema,
  type ActWebApiModelsCompaniesSubCompany,
} from "../models/act-web-api-models-companies-sub-company.js";
import {
  actWebApiModelsContactsAccessLevelSchema,
  type ActWebApiModelsContactsAccessLevel,
} from "../models/act-web-api-models-contacts-access-level.js";
import {
  actWebApiModelsContactsContactSchema,
  type ActWebApiModelsContactsContact,
} from "../models/act-web-api-models-contacts-contact.js";
import {
  actWebApiModelsUsersAccessorSchema,
  type ActWebApiModelsUsersAccessor,
} from "../models/act-web-api-models-users-accessor.js";
import {
  actWebApiModelsUsersWebInfoSchema,
  type ActWebApiModelsUsersWebInfo,
} from "../models/act-web-api-models-users-web-info.js";
import { typeSchema, type Type } from "../models/type.js";
import type { Servers } from "../servers.js";

export class Companies {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Dissociate a list of companies from a specific contact
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Companies.CompaniesDeleteAssociatedCompaniesFromContactE46F5427Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesDeleteAssociatedCompaniesFromContactE46F5427(
    request: Companies.CompaniesDeleteAssociatedCompaniesFromContactE46F5427Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Companies.CompaniesDeleteAssociatedCompaniesFromContactE46F5427Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-companies"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "companies", value: request.companies, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Companies.CompaniesDeleteAssociatedCompaniesFromContactE46F5427Error,
      },
      options,
    );
  }

  /**
   * Dissociate a company from a specific contact
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Companies.CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesDeleteAssociatedCompaniesFromContactF2Baec23(
    request: Companies.CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Companies.CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-companies/{companyId}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "companyId", value: request.companyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Companies.CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Error,
      },
      options,
    );
  }

  /**
   * Dissociate a company from a specific opportunity
   *
   * @returns OK
   *
   * @throws {@link Companies.CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesDeleteAssociatedCompaniesFromOpportunity5A36C037(
    request: Companies.CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Companies.CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/opportunities/{opportunityId}/associated-companies/{companyId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
          { name: "companyId", value: request.companyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Companies.CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Error,
      },
      options,
    );
  }

  /**
   * Dissociate a list of companies from a specific opportunity
   *
   * @returns OK
   *
   * @throws {@link Companies.CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesDeleteAssociatedCompaniesFromOpportunityC7536000(
    request: Companies.CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Companies.CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-companies"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "companies", value: request.companies, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Companies.CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Error,
      },
      options,
    );
  }

  /**
   * Delete an existing company
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Companies.CompaniesDeleteCompanyB5D7C6B0Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesDeleteCompanyB5D7C6B0(
    request: Companies.CompaniesDeleteCompanyB5D7C6B0Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Companies.CompaniesDeleteCompanyB5D7C6B0Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/companies/{companyId}"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Companies.CompaniesDeleteCompanyB5D7C6B0Error,
      },
      options,
    );
  }

  /**
   * List of companies from a specific contact and matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesGetAssociatedCompaniesByContact87388C7AError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesGetAssociatedCompaniesByContact87388C7A(
    request: Companies.CompaniesGetAssociatedCompaniesByContact87388C7ARequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsCompaniesCompany[],
    Companies.CompaniesGetAssociatedCompaniesByContact87388C7AError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-companies"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsCompaniesCompanySchema)) },
        errorFactory: Companies.CompaniesGetAssociatedCompaniesByContact87388C7AError,
      },
      options,
    );
  }

  /**
   * List of companies from a specific activity and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesGetAssociatedCompaniesFromActivity67Cdae40Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesGetAssociatedCompaniesFromActivity67Cdae40(
    request: Companies.CompaniesGetAssociatedCompaniesFromActivity67Cdae40Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsCompaniesCompany[],
    Companies.CompaniesGetAssociatedCompaniesFromActivity67Cdae40Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/activities/{activityId}/associated-companies"),
        auth: noneAuth,
        pathParams: [{ name: "activityId", value: request.activityId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsCompaniesCompanySchema)) },
        errorFactory: Companies.CompaniesGetAssociatedCompaniesFromActivity67Cdae40Error,
      },
      options,
    );
  }

  /**
   * List of companies from a specific custom entity and matching an (optional)…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesGetAssociatedCompaniesFromCustomEntity86Bb9475(
    request: Companies.CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsCompaniesCompany[],
    Companies.CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/{entityName}/{id}/associated-companies"),
        auth: noneAuth,
        pathParams: [
          { name: "entityName", value: request.entityName, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsCompaniesCompanySchema)) },
        errorFactory: Companies.CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Error,
      },
      options,
    );
  }

  /**
   * List of companies from a specific opportunity and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesGetAssociatedCompaniesFromOpportunity2E5B3F85(
    request: Companies.CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsCompaniesCompany[],
    Companies.CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-companies"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsCompaniesCompanySchema)) },
        errorFactory: Companies.CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Error,
      },
      options,
    );
  }

  /**
   * Get all companies matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesGetCompaniesBf3259E6Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesGetCompaniesBf3259E6(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCompaniesCompany[], Companies.CompaniesGetCompaniesBf3259E6Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsCompaniesCompanySchema)) },
        errorFactory: Companies.CompaniesGetCompaniesBf3259E6Error,
      },
      options,
    );
  }

  /**
   * Get a company access levels
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesGetCompanyAccessLevelBbd21BbeError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesGetCompanyAccessLevelBbd21Bbe(
    request: Companies.CompaniesGetCompanyAccessLevelBbd21BbeRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsContactsAccessLevel, Companies.CompaniesGetCompanyAccessLevelBbd21BbeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/access"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsAccessLevelSchema },
        errorFactory: Companies.CompaniesGetCompanyAccessLevelBbd21BbeError,
      },
      options,
    );
  }

  /**
   * Companies get company divisions E369 E41 D
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesGetCompanyDivisionsE369E41DError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesGetCompanyDivisionsE369E41D(
    request: Companies.CompaniesGetCompanyDivisionsE369E41DRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCompaniesSubCompany[], Companies.CompaniesGetCompanyDivisionsE369E41DError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/divisions"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsCompaniesSubCompanySchema)) },
        errorFactory: Companies.CompaniesGetCompanyDivisionsE369E41DError,
      },
      options,
    );
  }

  /**
   * Get company web information hyperlinks matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesGetCompanyWebInfo45513234Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesGetCompanyWebInfo45513234(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersWebInfo[], Companies.CompaniesGetCompanyWebInfo45513234Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/webinfo"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsUsersWebInfoSchema)) },
        errorFactory: Companies.CompaniesGetCompanyWebInfo45513234Error,
      },
      options,
    );
  }

  /**
   * Get a specific company
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesGetCompanyAc884Df5Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesGetCompanyAc884Df5(
    request: Companies.CompaniesGetCompanyAc884Df5Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCompaniesCompany, Companies.CompaniesGetCompanyAc884Df5Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/{companyId}"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsCompaniesCompanySchema },
        errorFactory: Companies.CompaniesGetCompanyAc884Df5Error,
      },
      options,
    );
  }

  /**
   * Update (partially) an already existing company
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesPatchCompany316D8304Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesPatchCompany316D8304(
    request: Companies.CompaniesPatchCompany316D8304Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCompaniesCompany, Companies.CompaniesPatchCompany316D8304Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/companies/{companyId}"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            {
              name: "address",
              value: request.address,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantSuwimiSchema)),
            },
            {
              name: "billingAddress",
              value: request.billingAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantWxdvxvSchema)),
            },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "division", value: request.division, schema: s.optional(s.string()) },
            { name: "fax", value: request.fax, schema: s.optional(s.string()) },
            { name: "faxExtension", value: request.faxExtension, schema: s.optional(s.string()) },
            { name: "hasDivisions", value: request.hasDivisions, schema: s.optional(s.boolean()) },
            { name: "hierarchyLevel", value: request.hierarchyLevel, schema: s.optional(s.int()) },
            { name: "idStatus", value: request.idStatus, schema: s.optional(s.string()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            { name: "industry", value: request.industry, schema: s.optional(s.string()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "numberOfEmployees", value: request.numberOfEmployees, schema: s.optional(s.int()) },
            { name: "rootParentID", value: request.rootParentId, schema: s.optional(s.string()) },
            { name: "parentID", value: request.parentId, schema: s.optional(s.string()) },
            { name: "phone", value: request.phone, schema: s.optional(s.string()) },
            { name: "phoneExtension", value: request.phoneExtension, schema: s.optional(s.string()) },
            { name: "referredBy", value: request.referredBy, schema: s.optional(s.string()) },
            { name: "region", value: request.region, schema: s.optional(s.string()) },
            { name: "revenue", value: request.revenue, schema: s.optional(s.float64()) },
            {
              name: "shippingAddress",
              value: request.shippingAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantUbgfaaSchema)),
            },
            { name: "sicCode", value: request.sicCode, schema: s.optional(s.string()) },
            { name: "territory", value: request.territory, schema: s.optional(s.string()) },
            { name: "tickerSymbol", value: request.tickerSymbol, schema: s.optional(s.string()) },
            { name: "tollFreePhone", value: request.tollFreePhone, schema: s.optional(s.string()) },
            { name: "tollFreeExtension", value: request.tollFreeExtension, schema: s.optional(s.string()) },
            { name: "website", value: request.website, schema: s.optional(s.string()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: actWebApiModelsCompaniesCompanySchema },
        errorFactory: Companies.CompaniesPatchCompany316D8304Error,
      },
      options,
    );
  }

  /**
   * Create a new company
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Companies.CompaniesPostCompany6941Acd1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesPostCompany6941Acd1(
    request: Companies.CompaniesPostCompany6941Acd1Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCompaniesCompany, Companies.CompaniesPostCompany6941Acd1Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/companies"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            {
              name: "address",
              value: request.address,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantSuwimiSchema)),
            },
            {
              name: "billingAddress",
              value: request.billingAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantWxdvxvSchema)),
            },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "division", value: request.division, schema: s.optional(s.string()) },
            { name: "fax", value: request.fax, schema: s.optional(s.string()) },
            { name: "faxExtension", value: request.faxExtension, schema: s.optional(s.string()) },
            { name: "hasDivisions", value: request.hasDivisions, schema: s.optional(s.boolean()) },
            { name: "hierarchyLevel", value: request.hierarchyLevel, schema: s.optional(s.int()) },
            { name: "idStatus", value: request.idStatus, schema: s.optional(s.string()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            { name: "industry", value: request.industry, schema: s.optional(s.string()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "numberOfEmployees", value: request.numberOfEmployees, schema: s.optional(s.int()) },
            { name: "rootParentID", value: request.rootParentId, schema: s.optional(s.string()) },
            { name: "parentID", value: request.parentId, schema: s.optional(s.string()) },
            { name: "phone", value: request.phone, schema: s.optional(s.string()) },
            { name: "phoneExtension", value: request.phoneExtension, schema: s.optional(s.string()) },
            { name: "referredBy", value: request.referredBy, schema: s.optional(s.string()) },
            { name: "region", value: request.region, schema: s.optional(s.string()) },
            { name: "revenue", value: request.revenue, schema: s.optional(s.float64()) },
            {
              name: "shippingAddress",
              value: request.shippingAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantUbgfaaSchema)),
            },
            { name: "sicCode", value: request.sicCode, schema: s.optional(s.string()) },
            { name: "territory", value: request.territory, schema: s.optional(s.string()) },
            { name: "tickerSymbol", value: request.tickerSymbol, schema: s.optional(s.string()) },
            { name: "tollFreePhone", value: request.tollFreePhone, schema: s.optional(s.string()) },
            { name: "tollFreeExtension", value: request.tollFreeExtension, schema: s.optional(s.string()) },
            { name: "website", value: request.website, schema: s.optional(s.string()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: actWebApiModelsCompaniesCompanySchema },
        errorFactory: Companies.CompaniesPostCompany6941Acd1Error,
      },
      options,
    );
  }

  /**
   * Associate a company to a specific contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesPutAssociatedCompaniesToContact49B35Db0Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesPutAssociatedCompaniesToContact49B35Db0(
    request: Companies.CompaniesPutAssociatedCompaniesToContact49B35Db0Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContact[],
    Companies.CompaniesPutAssociatedCompaniesToContact49B35Db0Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-companies/{companyId}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "companyId", value: request.companyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsContactsContactSchema)) },
        errorFactory: Companies.CompaniesPutAssociatedCompaniesToContact49B35Db0Error,
      },
      options,
    );
  }

  /**
   * Associate a list of companies to a specific contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesPutAssociatedCompaniesToContactB13F22EfError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesPutAssociatedCompaniesToContactB13F22Ef(
    request: Companies.CompaniesPutAssociatedCompaniesToContactB13F22EfRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContact[],
    Companies.CompaniesPutAssociatedCompaniesToContactB13F22EfError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-companies"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "companies", value: request.companies, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsContactsContactSchema)) },
        errorFactory: Companies.CompaniesPutAssociatedCompaniesToContactB13F22EfError,
      },
      options,
    );
  }

  /**
   * Associate a list of companies to a specific opportunity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesPutAssociatedCompaniesToOpportunityD1Eda1D2(
    request: Companies.CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContact[],
    Companies.CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-companies"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "companies", value: request.companies, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsContactsContactSchema)) },
        errorFactory: Companies.CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Error,
      },
      options,
    );
  }

  /**
   * Associate a company to a specific opportunity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesPutAssociatedCompaniesToOpportunityD9F284C2(
    request: Companies.CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContact[],
    Companies.CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/opportunities/{opportunityId}/associated-companies/{companyId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
          { name: "companyId", value: request.companyId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsContactsContactSchema)) },
        errorFactory: Companies.CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Error,
      },
      options,
    );
  }

  /**
   * Update an already existing company access levels accessors
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesPutCompanyAccessorsF48F95CaError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesPutCompanyAccessorsF48F95Ca(
    request: Companies.CompaniesPutCompanyAccessorsF48F95CaRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsContactsAccessLevel, Companies.CompaniesPutCompanyAccessorsF48F95CaError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/access"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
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
        errorFactory: Companies.CompaniesPutCompanyAccessorsF48F95CaError,
      },
      options,
    );
  }

  /**
   * Companies put company web info 3631 ACF6
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesPutCompanyWebInfo3631Acf6Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesPutCompanyWebInfo3631Acf6(
    request: Companies.CompaniesPutCompanyWebInfo3631Acf6Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsContactsAccessLevel, Companies.CompaniesPutCompanyWebInfo3631Acf6Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/companies/webinfo/{id}/HyperLink/{linkId}"),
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
        errorFactory: Companies.CompaniesPutCompanyWebInfo3631Acf6Error,
      },
      options,
    );
  }

  /**
   * Update an already existing company
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Companies.CompaniesPutCompanyA1350C65Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  companiesPutCompanyA1350C65(
    request: Companies.CompaniesPutCompanyA1350C65Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCompaniesCompany, Companies.CompaniesPutCompanyA1350C65Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/companies/{companyId}"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            {
              name: "address",
              value: request.address,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantSuwimiSchema)),
            },
            {
              name: "billingAddress",
              value: request.billingAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantWxdvxvSchema)),
            },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "division", value: request.division, schema: s.optional(s.string()) },
            { name: "fax", value: request.fax, schema: s.optional(s.string()) },
            { name: "faxExtension", value: request.faxExtension, schema: s.optional(s.string()) },
            { name: "hasDivisions", value: request.hasDivisions, schema: s.optional(s.boolean()) },
            { name: "hierarchyLevel", value: request.hierarchyLevel, schema: s.optional(s.int()) },
            { name: "idStatus", value: request.idStatus, schema: s.optional(s.string()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            { name: "industry", value: request.industry, schema: s.optional(s.string()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "numberOfEmployees", value: request.numberOfEmployees, schema: s.optional(s.int()) },
            { name: "rootParentID", value: request.rootParentId, schema: s.optional(s.string()) },
            { name: "parentID", value: request.parentId, schema: s.optional(s.string()) },
            { name: "phone", value: request.phone, schema: s.optional(s.string()) },
            { name: "phoneExtension", value: request.phoneExtension, schema: s.optional(s.string()) },
            { name: "referredBy", value: request.referredBy, schema: s.optional(s.string()) },
            { name: "region", value: request.region, schema: s.optional(s.string()) },
            { name: "revenue", value: request.revenue, schema: s.optional(s.float64()) },
            {
              name: "shippingAddress",
              value: request.shippingAddress,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantUbgfaaSchema)),
            },
            { name: "sicCode", value: request.sicCode, schema: s.optional(s.string()) },
            { name: "territory", value: request.territory, schema: s.optional(s.string()) },
            { name: "tickerSymbol", value: request.tickerSymbol, schema: s.optional(s.string()) },
            { name: "tollFreePhone", value: request.tollFreePhone, schema: s.optional(s.string()) },
            { name: "tollFreeExtension", value: request.tollFreeExtension, schema: s.optional(s.string()) },
            { name: "website", value: request.website, schema: s.optional(s.string()) },
            { name: "recordManagerID", value: request.recordManagerId, schema: s.optional(s.string()) },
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
        success: { kind: "json", schema: actWebApiModelsCompaniesCompanySchema },
        errorFactory: Companies.CompaniesPutCompanyA1350C65Error,
      },
      options,
    );
  }
}

export namespace Companies {
  export type CompaniesDeleteAssociatedCompaniesFromContactE46F5427Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** List of contact identifiers. */
    companies?: string[];
  };

  export class CompaniesDeleteAssociatedCompaniesFromContactE46F5427Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesDeleteAssociatedCompaniesFromContactE46F5427Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** The unique identifier (id) for a given company. */
    companyId: string;
  };

  export class CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** The unique identifier (id) for a given company. */
    companyId: string;
  };

  export class CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** List of contact identifiers. */
    companies?: string[];
  };

  export class CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesDeleteCompanyB5D7C6B0Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
  };

  export class CompaniesDeleteCompanyB5D7C6B0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesDeleteCompanyB5D7C6B0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesGetAssociatedCompaniesByContact87388C7ARequest = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class CompaniesGetAssociatedCompaniesByContact87388C7AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesGetAssociatedCompaniesByContact87388C7AError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesGetAssociatedCompaniesFromActivity67Cdae40Request = {
    /** The unique identifier (id) for a given contact. */
    activityId: string;
  };

  export class CompaniesGetAssociatedCompaniesFromActivity67Cdae40Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesGetAssociatedCompaniesFromActivity67Cdae40Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Request = {
    /** The name of the custom entity. */
    entityName: string;
    /** The unique identifier (id) for a given entity row */
    id: string;
  };

  export class CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class CompaniesGetCompaniesBf3259E6Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesGetCompaniesBf3259E6Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesGetCompanyAccessLevelBbd21BbeRequest = {
    /** The unique identifier for the company. */
    companyId: string;
  };

  export class CompaniesGetCompanyAccessLevelBbd21BbeError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesGetCompanyAccessLevelBbd21BbeError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesGetCompanyDivisionsE369E41DRequest = {
    /** The unique identifier (id) for the company. */
    companyId: string;
  };

  export class CompaniesGetCompanyDivisionsE369E41DError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesGetCompanyDivisionsE369E41DError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class CompaniesGetCompanyWebInfo45513234Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesGetCompanyWebInfo45513234Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesGetCompanyAc884Df5Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
  };

  export class CompaniesGetCompanyAc884Df5Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesGetCompanyAc884Df5Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesPatchCompany316D8304Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** The unique identifier (id) for this company. */
    id?: string;
    /** The company's given name. */
    name?: string;
    /** The company's business address. */
    address?: ActWebApiModelsAddressVariantSuwimi;
    /** The company's billing address. */
    billingAddress?: ActWebApiModelsAddressVariantWxdvxv;
    /** A brief written representation or account of this company. */
    description?: string;
    /**
     * The name of a smaller part of a parent company tasked with overseeing different types of
     * products or services than those offered by the parent company.
     */
    division?: string;
    /** The company's fax phone number. */
    fax?: string;
    /** The company's fax phone number extension. */
    faxExtension?: string;
    /** This readonly property indicates that this company has divisions. */
    hasDivisions?: boolean;
    /** The positional level of where this company lays within a company hierarchy. */
    hierarchyLevel?: number;
    /**
     * The relative social or professional position of an individual within a group or organization.
     */
    idStatus?: string;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /**
     * Economic activity concerned with the processing of raw materials and manufacture of goods in
     * factories.
     */
    industry?: string;
    /** Indicates elevated security that only the creator/owner has access to this company. */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /** The total number of employees that this company operates with. */
    numberOfEmployees?: number;
    /** The unique identifier (id) of the parent company. */
    rootParentId?: string;
    /** The unique identifier (id) of the parent company. */
    parentId?: string;
    /** The company's phone number. */
    phone?: string;
    /** The company's phone number extension. */
    phoneExtension?: string;
    /** Mention or allude to. */
    referredBy?: string;
    /**
     * A part of a country, of the world, etc., that is different or separate from other parts in
     * some way.
     */
    region?: string;
    /**
     * The amount of money that this company actually receives during a specific period, including
     * discounts and deductions for returned merchandise.
     */
    revenue?: number;
    /** The company's shipping address. */
    shippingAddress?: ActWebApiModelsAddressVariantUbgfaa;
    /**
     * Standard Industrial Classification (SIC) codes are four-digit numerical codes assigned by the
     * U.S. government to business establishments to identify the primary business of the
     * establishment.
     */
    sicCode?: string;
    /** Geographical area. */
    territory?: string;
    /**
     * An arrangement of characters (usually letters) representing a particular security listed on
     * an exchange or otherwise traded publicly.
     */
    tickerSymbol?: string;
    /** The company's toll free phone number. */
    tollFreePhone?: string;
    /** The company's toll free phone number. */
    tollFreeExtension?: string;
    /** The company's website. */
    website?: string;
    /** The record manager. */
    recordManagerId?: string;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class CompaniesPatchCompany316D8304Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesPatchCompany316D8304Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesPostCompany6941Acd1Request = {
    /** The unique identifier (id) for this company. */
    id?: string;
    /** The company's given name. */
    name?: string;
    /** The company's business address. */
    address?: ActWebApiModelsAddressVariantSuwimi;
    /** The company's billing address. */
    billingAddress?: ActWebApiModelsAddressVariantWxdvxv;
    /** A brief written representation or account of this company. */
    description?: string;
    /**
     * The name of a smaller part of a parent company tasked with overseeing different types of
     * products or services than those offered by the parent company.
     */
    division?: string;
    /** The company's fax phone number. */
    fax?: string;
    /** The company's fax phone number extension. */
    faxExtension?: string;
    /** This readonly property indicates that this company has divisions. */
    hasDivisions?: boolean;
    /** The positional level of where this company lays within a company hierarchy. */
    hierarchyLevel?: number;
    /**
     * The relative social or professional position of an individual within a group or organization.
     */
    idStatus?: string;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /**
     * Economic activity concerned with the processing of raw materials and manufacture of goods in
     * factories.
     */
    industry?: string;
    /** Indicates elevated security that only the creator/owner has access to this company. */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /** The total number of employees that this company operates with. */
    numberOfEmployees?: number;
    /** The unique identifier (id) of the parent company. */
    rootParentId?: string;
    /** The unique identifier (id) of the parent company. */
    parentId?: string;
    /** The company's phone number. */
    phone?: string;
    /** The company's phone number extension. */
    phoneExtension?: string;
    /** Mention or allude to. */
    referredBy?: string;
    /**
     * A part of a country, of the world, etc., that is different or separate from other parts in
     * some way.
     */
    region?: string;
    /**
     * The amount of money that this company actually receives during a specific period, including
     * discounts and deductions for returned merchandise.
     */
    revenue?: number;
    /** The company's shipping address. */
    shippingAddress?: ActWebApiModelsAddressVariantUbgfaa;
    /**
     * Standard Industrial Classification (SIC) codes are four-digit numerical codes assigned by the
     * U.S. government to business establishments to identify the primary business of the
     * establishment.
     */
    sicCode?: string;
    /** Geographical area. */
    territory?: string;
    /**
     * An arrangement of characters (usually letters) representing a particular security listed on
     * an exchange or otherwise traded publicly.
     */
    tickerSymbol?: string;
    /** The company's toll free phone number. */
    tollFreePhone?: string;
    /** The company's toll free phone number. */
    tollFreeExtension?: string;
    /** The company's website. */
    website?: string;
    /** The record manager. */
    recordManagerId?: string;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class CompaniesPostCompany6941Acd1Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesPostCompany6941Acd1Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesPutAssociatedCompaniesToContact49B35Db0Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** The unique identifier (id) for a given contact. */
    companyId: string;
  };

  export class CompaniesPutAssociatedCompaniesToContact49B35Db0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesPutAssociatedCompaniesToContact49B35Db0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesPutAssociatedCompaniesToContactB13F22EfRequest = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** List of contact identifiers. */
    companies?: string[];
  };

  export class CompaniesPutAssociatedCompaniesToContactB13F22EfError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesPutAssociatedCompaniesToContactB13F22EfError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** List of contact identifiers. */
    companies?: string[];
  };

  export class CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** The unique identifier (id) for a given company. */
    companyId: string;
  };

  export class CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesPutCompanyAccessorsF48F95CaRequest = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** Defines the entity's access level. */
    type?: Type;
    /** The accessors that have been selected for limited access. */
    accessors?: ActWebApiModelsUsersAccessor[];
  };

  export class CompaniesPutCompanyAccessorsF48F95CaError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesPutCompanyAccessorsF48F95CaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesPutCompanyWebInfo3631Acf6Request = {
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

  export class CompaniesPutCompanyWebInfo3631Acf6Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesPutCompanyWebInfo3631Acf6Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CompaniesPutCompanyA1350C65Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** The unique identifier (id) for this company. */
    id?: string;
    /** The company's given name. */
    name?: string;
    /** The company's business address. */
    address?: ActWebApiModelsAddressVariantSuwimi;
    /** The company's billing address. */
    billingAddress?: ActWebApiModelsAddressVariantWxdvxv;
    /** A brief written representation or account of this company. */
    description?: string;
    /**
     * The name of a smaller part of a parent company tasked with overseeing different types of
     * products or services than those offered by the parent company.
     */
    division?: string;
    /** The company's fax phone number. */
    fax?: string;
    /** The company's fax phone number extension. */
    faxExtension?: string;
    /** This readonly property indicates that this company has divisions. */
    hasDivisions?: boolean;
    /** The positional level of where this company lays within a company hierarchy. */
    hierarchyLevel?: number;
    /**
     * The relative social or professional position of an individual within a group or organization.
     */
    idStatus?: string;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /**
     * Economic activity concerned with the processing of raw materials and manufacture of goods in
     * factories.
     */
    industry?: string;
    /** Indicates elevated security that only the creator/owner has access to this company. */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /** The total number of employees that this company operates with. */
    numberOfEmployees?: number;
    /** The unique identifier (id) of the parent company. */
    rootParentId?: string;
    /** The unique identifier (id) of the parent company. */
    parentId?: string;
    /** The company's phone number. */
    phone?: string;
    /** The company's phone number extension. */
    phoneExtension?: string;
    /** Mention or allude to. */
    referredBy?: string;
    /**
     * A part of a country, of the world, etc., that is different or separate from other parts in
     * some way.
     */
    region?: string;
    /**
     * The amount of money that this company actually receives during a specific period, including
     * discounts and deductions for returned merchandise.
     */
    revenue?: number;
    /** The company's shipping address. */
    shippingAddress?: ActWebApiModelsAddressVariantUbgfaa;
    /**
     * Standard Industrial Classification (SIC) codes are four-digit numerical codes assigned by the
     * U.S. government to business establishments to identify the primary business of the
     * establishment.
     */
    sicCode?: string;
    /** Geographical area. */
    territory?: string;
    /**
     * An arrangement of characters (usually letters) representing a particular security listed on
     * an exchange or otherwise traded publicly.
     */
    tickerSymbol?: string;
    /** The company's toll free phone number. */
    tollFreePhone?: string;
    /** The company's toll free phone number. */
    tollFreeExtension?: string;
    /** The company's website. */
    website?: string;
    /** The record manager. */
    recordManagerId?: string;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class CompaniesPutCompanyA1350C65Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CompaniesPutCompanyA1350C65Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
