import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsCompaniesEmbeddedCompanySchema,
  type ActWebApiModelsCompaniesEmbeddedCompany,
} from "../models/act-web-api-models-companies-embedded-company.js";
import {
  actWebApiModelsContactsAccessLevelSchema,
  type ActWebApiModelsContactsAccessLevel,
} from "../models/act-web-api-models-contacts-access-level.js";
import {
  actWebApiModelsContactsEmbeddedContactSchema,
  type ActWebApiModelsContactsEmbeddedContact,
} from "../models/act-web-api-models-contacts-embedded-contact.js";
import {
  actWebApiModelsGroupsEmbeddedGroupSchema,
  type ActWebApiModelsGroupsEmbeddedGroup,
} from "../models/act-web-api-models-groups-embedded-group.js";
import {
  actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema,
  type ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi,
} from "../models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.js";
import {
  actWebApiModelsOpportunitiesOpportunityProductSchema,
  type ActWebApiModelsOpportunitiesOpportunityProduct,
} from "../models/act-web-api-models-opportunities-opportunity-product.js";
import {
  actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema,
  type ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi,
} from "../models/act-web-api-models-opportunities-process-act-web-api-opportunities-api.js";
import {
  actWebApiModelsOpportunitiesProcessRequestSchema,
  type ActWebApiModelsOpportunitiesProcessRequest,
} from "../models/act-web-api-models-opportunities-process-request.js";
import {
  actWebApiModelsOpportunitiesProcessVariantAziqqtSchema,
  type ActWebApiModelsOpportunitiesProcessVariantAziqqt,
} from "../models/act-web-api-models-opportunities-process-variant-aziqqt.js";
import {
  actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema,
  type ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi,
} from "../models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.js";
import {
  actWebApiModelsOpportunitiesStageInfoSchema,
  type ActWebApiModelsOpportunitiesStageInfo,
} from "../models/act-web-api-models-opportunities-stage-info.js";
import {
  actWebApiModelsOpportunitiesStageVariantVthvwcSchema,
  type ActWebApiModelsOpportunitiesStageVariantVthvwc,
} from "../models/act-web-api-models-opportunities-stage-variant-vthvwc.js";
import {
  actWebApiModelsUsersAccessorSchema,
  type ActWebApiModelsUsersAccessor,
} from "../models/act-web-api-models-users-accessor.js";
import { phoneFormatSchema, type PhoneFormat } from "../models/phone-format.js";
import {
  statusActWebApiGroupsApiSchema,
  type StatusActWebApiGroupsApi,
} from "../models/status-act-web-api-groups-api.js";
import { statusOpenSchema, type StatusOpen } from "../models/status-open.js";
import { statusVariantHzilgySchema, type StatusVariantHzilgy } from "../models/status-variant-hzilgy.js";
import { typeSchema, type Type } from "../models/type.js";
import type { Servers } from "../servers.js";

export class Opportunities {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Dissociate a list of opportunities from a specific company
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link
   * Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2(
    request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/associated-opportunities"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "opportunities", value: request.opportunities, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Error,
      },
      options,
    );
  }

  /**
   * Dissociate an opportunity from a specific company
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link
   * Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28F(
    request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/companies/{companyId}/associated-opportunities/{opportunityId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "companyId", value: request.companyId, schema: s.string() },
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FError,
      },
      options,
    );
  }

  /**
   * Dissociate an opportunity from a specific contact
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link
   * Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219C(
    request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CRequest,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default(
          "/api/contacts/{contactId}/associated-opportunities/{opportunityId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CError,
      },
      options,
    );
  }

  /**
   * Dissociate a list of opportunities from a specific contact
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link
   * Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205(
    request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-opportunities"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "opportunities", value: request.opportunities, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Error,
      },
      options,
    );
  }

  /**
   * Dissociate a list of opportunities from a specific group
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409(
    request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Error
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-opportunities"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "opportunities", value: request.opportunities, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Error,
      },
      options,
    );
  }

  /**
   * Dissociate an opportunity from a specific group
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315Ea(
    request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-opportunities/{opportunityId}"),
        auth: noneAuth,
        pathParams: [
          { name: "groupId", value: request.groupId, schema: s.string() },
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaError,
      },
      options,
    );
  }

  /**
   * Delete a specific opportunity process
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Opportunities.OpportunitiesDeleteOpportunityProcess97684F2CError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteOpportunityProcess97684F2C(
    request: Opportunities.OpportunitiesDeleteOpportunityProcess97684F2CRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteOpportunityProcess97684F2CError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/opportunities/processes/{processId}"),
        auth: noneAuth,
        pathParams: [{ name: "processId", value: request.processId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Opportunities.OpportunitiesDeleteOpportunityProcess97684F2CError,
      },
      options,
    );
  }

  /**
   * Delete a specific opportunity product
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Opportunities.OpportunitiesDeleteOpportunityProduct82B0765DError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteOpportunityProduct82B0765D(
    request: Opportunities.OpportunitiesDeleteOpportunityProduct82B0765DRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteOpportunityProduct82B0765DError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/products/{productId}"),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
          { name: "productId", value: request.productId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Opportunities.OpportunitiesDeleteOpportunityProduct82B0765DError,
      },
      options,
    );
  }

  /**
   * Delete a specific opportunity stage
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Opportunities.OpportunitiesDeleteOpportunityStageFbc359AeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteOpportunityStageFbc359Ae(
    request: Opportunities.OpportunitiesDeleteOpportunityStageFbc359AeRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteOpportunityStageFbc359AeError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/opportunities/stages/{stageId}"),
        auth: noneAuth,
        pathParams: [{ name: "stageId", value: request.stageId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Opportunities.OpportunitiesDeleteOpportunityStageFbc359AeError,
      },
      options,
    );
  }

  /**
   * Delete a specific opportunity
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Opportunities.OpportunitiesDeleteOpportunityC205C3A0Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesDeleteOpportunityC205C3A0(
    request: Opportunities.OpportunitiesDeleteOpportunityC205C3A0Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteOpportunityC205C3A0Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Opportunities.OpportunitiesDeleteOpportunityC205C3A0Error,
      },
      options,
    );
  }

  /**
   * List of opportunities from a specific company and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetAssociatedOpportunitiesFromCompanyD898E4Cf(
    request: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/associated-opportunities"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfError,
      },
      options,
    );
  }

  /**
   * List of opportunities from a specific contact and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetAssociatedOpportunitiesFromContactDfc33Eae(
    request: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-opportunities"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeError,
      },
      options,
    );
  }

  /**
   * List of opportunities from a specific custom entity and matching an (optional)…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link
   * Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5(
    request: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/{entityName}/{id}/associated-opportunities"),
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
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Error,
      },
      options,
    );
  }

  /**
   * List of opportunities from a specific group and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8(
    request: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-opportunities"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Error,
      },
      options,
    );
  }

  /**
   * Converts an OData filter query into criteria JSON for use with dynamic list…
   *
   * @returns OK
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetLookupBee648B9(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/lookup"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get all opportunity matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunitiesDc941A41Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunitiesDc941A41(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesGetOpportunitiesDc941A41Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesGetOpportunitiesDc941A41Error,
      },
      options,
    );
  }

  /**
   * Get all opportunity access levels matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityAccessLevel8D67555DError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityAccessLevel8D67555D(
    request: Opportunities.OpportunitiesGetOpportunityAccessLevel8D67555DRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsAccessLevel,
    Opportunities.OpportunitiesGetOpportunityAccessLevel8D67555DError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/access"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsAccessLevelSchema },
        errorFactory: Opportunities.OpportunitiesGetOpportunityAccessLevel8D67555DError,
      },
      options,
    );
  }

  /**
   * Get a list of opportunities matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityListCda0Cd53Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityListCda0Cd53(
    request: Opportunities.OpportunitiesGetOpportunityListCda0Cd53Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesGetOpportunityListCda0Cd53Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity-lists"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "ids", value: request.ids, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesGetOpportunityListCda0Cd53Error,
      },
      options,
    );
  }

  /**
   * Get a opportunity process
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityProcessD2Caf9EeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityProcessD2Caf9Ee(
    request: Opportunities.OpportunitiesGetOpportunityProcessD2Caf9EeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesGetOpportunityProcessD2Caf9EeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/processes/{processId}"),
        auth: noneAuth,
        pathParams: [{ name: "processId", value: request.processId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema },
        errorFactory: Opportunities.OpportunitiesGetOpportunityProcessD2Caf9EeError,
      },
      options,
    );
  }

  /**
   * Get all processes matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityProcesses5865E751Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityProcesses5865E751(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesGetOpportunityProcesses5865E751Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/processes"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema)),
        },
        errorFactory: Opportunities.OpportunitiesGetOpportunityProcesses5865E751Error,
      },
      options,
    );
  }

  /**
   * Get all product(s) that are associated with a given opportunity and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityProductB07Eb976Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityProductB07Eb976(
    request: Opportunities.OpportunitiesGetOpportunityProductB07Eb976Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityProduct,
    Opportunities.OpportunitiesGetOpportunityProductB07Eb976Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/products/{productId}"),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
          { name: "productId", value: request.productId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsOpportunitiesOpportunityProductSchema },
        errorFactory: Opportunities.OpportunitiesGetOpportunityProductB07Eb976Error,
      },
      options,
    );
  }

  /**
   * Get all product(s) that are associated with a given opportunity and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityProducts8E133CeeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityProducts8E133Cee(
    request: Opportunities.OpportunitiesGetOpportunityProducts8E133CeeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityProduct[],
    Opportunities.OpportunitiesGetOpportunityProducts8E133CeeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/products"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsOpportunitiesOpportunityProductSchema)),
        },
        errorFactory: Opportunities.OpportunitiesGetOpportunityProducts8E133CeeError,
      },
      options,
    );
  }

  /**
   * Gets a stage
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityStageAcc53B3AError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityStageAcc53B3A(
    request: Opportunities.OpportunitiesGetOpportunityStageAcc53B3ARequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesGetOpportunityStageAcc53B3AError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/stages/{stageId}"),
        auth: noneAuth,
        pathParams: [{ name: "stageId", value: request.stageId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema },
        errorFactory: Opportunities.OpportunitiesGetOpportunityStageAcc53B3AError,
      },
      options,
    );
  }

  /**
   * Get all stages for a given process and matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityStagesByProcessB86A73FeError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityStagesByProcessB86A73Fe(
    request: Opportunities.OpportunitiesGetOpportunityStagesByProcessB86A73FeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesGetOpportunityStagesByProcessB86A73FeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/processes/{processId}/stages"),
        auth: noneAuth,
        pathParams: [{ name: "processId", value: request.processId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema)),
        },
        errorFactory: Opportunities.OpportunitiesGetOpportunityStagesByProcessB86A73FeError,
      },
      options,
    );
  }

  /**
   * Get all stages matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityStages6D9C2133Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityStages6D9C2133(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesGetOpportunityStages6D9C2133Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/stages"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema)),
        },
        errorFactory: Opportunities.OpportunitiesGetOpportunityStages6D9C2133Error,
      },
      options,
    );
  }

  /**
   * Get a specific opportunity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesGetOpportunityE0756909Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesGetOpportunityE0756909(
    request: Opportunities.OpportunitiesGetOpportunityE0756909Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesGetOpportunityE0756909Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema,
        },
        errorFactory: Opportunities.OpportunitiesGetOpportunityE0756909Error,
      },
      options,
    );
  }

  /**
   * Partially update an already existing process
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPatchOpportunityProcess06A5Ec19Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPatchOpportunityProcess06A5Ec19(
    request: Opportunities.OpportunitiesPatchOpportunityProcess06A5Ec19Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesPatchOpportunityProcess06A5Ec19Error
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/opportunities/processes/{processId}"),
        auth: noneAuth,
        pathParams: [{ name: "processId", value: request.processId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            {
              name: "status",
              value: request.status,
              schema: s.optional(s.lazy(() => statusActWebApiGroupsApiSchema)),
            },
            { name: "stagesCount", value: request.stagesCount, schema: s.optional(s.int()) },
            {
              name: "stages",
              value: request.stages,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema)),
              ),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema },
        errorFactory: Opportunities.OpportunitiesPatchOpportunityProcess06A5Ec19Error,
      },
      options,
    );
  }

  /**
   * Partially update an already existing opportunity product
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPatchOpportunityProduct647E55BbError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPatchOpportunityProduct647E55Bb(
    request: Opportunities.OpportunitiesPatchOpportunityProduct647E55BbRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityProduct,
    Opportunities.OpportunitiesPatchOpportunityProduct647E55BbError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/products/{productId}"),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityIdTemplate, schema: s.string() },
          { name: "productId", value: request.productIdTemplate, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "cost", value: request.cost, schema: s.optional(s.float64()) },
            { name: "createDate", value: request.createDate, schema: s.optional(s.dateTime()) },
            { name: "discount", value: request.discount, schema: s.optional(s.float64()) },
            { name: "discountPrice", value: request.discountPrice, schema: s.optional(s.float64()) },
            { name: "editDate", value: request.editDate, schema: s.optional(s.dateTime()) },
            { name: "itemNumber", value: request.itemNumber, schema: s.optional(s.string()) },
            { name: "opportunityID", value: request.opportunityId, schema: s.optional(s.string()) },
            { name: "price", value: request.price, schema: s.optional(s.float64()) },
            { name: "productID", value: request.productId, schema: s.optional(s.string()) },
            { name: "quantity", value: request.quantity, schema: s.optional(s.float64()) },
            { name: "type", value: request.type, schema: s.optional(s.string()) },
            { name: "total", value: request.total, schema: s.optional(s.float64()) },
            {
              name: "isQuickbooksProduct",
              value: request.isQuickbooksProduct,
              schema: s.optional(s.boolean()),
            },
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
        success: { kind: "json", schema: actWebApiModelsOpportunitiesOpportunityProductSchema },
        errorFactory: Opportunities.OpportunitiesPatchOpportunityProduct647E55BbError,
      },
      options,
    );
  }

  /**
   * Partially update an already existing stage
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPatchOpportunityStage33Fd1F55Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPatchOpportunityStage33Fd1F55(
    request: Opportunities.OpportunitiesPatchOpportunityStage33Fd1F55Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesPatchOpportunityStage33Fd1F55Error
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/opportunities/stages/{stageId}"),
        auth: noneAuth,
        pathParams: [{ name: "stageId", value: request.stageId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "probability", value: request.probability, schema: s.optional(s.int()) },
            { name: "number", value: request.number, schema: s.optional(s.int()) },
            {
              name: "process",
              value: request.process,
              schema: s.optional(s.lazy(() => actWebApiModelsOpportunitiesProcessVariantAziqqtSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema },
        errorFactory: Opportunities.OpportunitiesPatchOpportunityStage33Fd1F55Error,
      },
      options,
    );
  }

  /**
   * Partially update an already existing opportunity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPatchOpportunity254E3997Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPatchOpportunity254E3997(
    request: Opportunities.OpportunitiesPatchOpportunity254E3997Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesPatchOpportunity254E3997Error
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "actualCloseDate", value: request.actualCloseDate, schema: s.optional(s.dateTime()) },
            {
              name: "companies",
              value: request.companies,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
            },
            { name: "competitor", value: request.competitor, schema: s.optional(s.string()) },
            { name: "contactNames", value: request.contactNames, schema: s.optional(s.string()) },
            {
              name: "contacts",
              value: request.contacts,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsContactsEmbeddedContactSchema))),
            },
            { name: "creator", value: request.creator, schema: s.optional(s.string()) },
            { name: "daysOpen", value: request.daysOpen, schema: s.optional(s.int()) },
            { name: "daysInStage", value: request.daysInStage, schema: s.optional(s.int()) },
            {
              name: "estimatedCloseDate",
              value: request.estimatedCloseDate,
              schema: s.optional(s.dateTime()),
            },
            { name: "stageStartDate", value: request.stageStartDate, schema: s.optional(s.dateTime()) },
            { name: "grossMargin", value: request.grossMargin, schema: s.optional(s.float64()) },
            {
              name: "groups",
              value: request.groups,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
            },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "openDate", value: request.openDate, schema: s.optional(s.dateTime()) },
            { name: "probability", value: request.probability, schema: s.optional(s.int()) },
            { name: "productTotal", value: request.productTotal, schema: s.optional(s.float64()) },
            { name: "product", value: request.product, schema: s.optional(s.string()) },
            { name: "reason", value: request.reason, schema: s.optional(s.string()) },
            { name: "source", value: request.source, schema: s.optional(s.string()) },
            { name: "sourceId", value: request.sourceId, schema: s.optional(s.string()) },
            {
              name: "stage",
              value: request.stage,
              schema: s.optional(s.lazy(() => actWebApiModelsOpportunitiesStageVariantVthvwcSchema)),
            },
            { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusOpenSchema)) },
            { name: "statusName", value: request.statusName, schema: s.optional(s.string()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            { name: "totalPerCompany", value: request.totalPerCompany, schema: s.optional(s.float64()) },
            { name: "totalPerContact", value: request.totalPerContact, schema: s.optional(s.float64()) },
            { name: "totalPerGroup", value: request.totalPerGroup, schema: s.optional(s.float64()) },
            { name: "weightedTotal", value: request.weightedTotal, schema: s.optional(s.float64()) },
            {
              name: "quickbooksInvoiceId",
              value: request.quickbooksInvoiceId,
              schema: s.optional(s.string()),
            },
            {
              name: "relatedEntitiesResolver",
              value: request.relatedEntitiesResolver,
              schema: s.optional(s.boolean()),
            },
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
        success: {
          kind: "json",
          schema: actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema,
        },
        errorFactory: Opportunities.OpportunitiesPatchOpportunity254E3997Error,
      },
      options,
    );
  }

  /**
   * Create a new process
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Opportunities.OpportunitiesPostOpportunityProcess4F592A0CError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPostOpportunityProcess4F592A0C(
    request: Opportunities.OpportunitiesPostOpportunityProcess4F592A0CRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesProcessRequest,
    Opportunities.OpportunitiesPostOpportunityProcess4F592A0CError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/opportunities/processes"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            {
              name: "status",
              value: request.status,
              schema: s.optional(s.lazy(() => statusVariantHzilgySchema)),
            },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            {
              name: "stages",
              value: request.stages,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsOpportunitiesStageInfoSchema))),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsOpportunitiesProcessRequestSchema },
        errorFactory: Opportunities.OpportunitiesPostOpportunityProcess4F592A0CError,
      },
      options,
    );
  }

  /**
   * Create a new Opportunity Product
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Opportunities.OpportunitiesPostOpportunityProduct128Dc173Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPostOpportunityProduct128Dc173(
    request: Opportunities.OpportunitiesPostOpportunityProduct128Dc173Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityProduct,
    Opportunities.OpportunitiesPostOpportunityProduct128Dc173Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/products"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityIdTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "cost", value: request.cost, schema: s.optional(s.float64()) },
            { name: "createDate", value: request.createDate, schema: s.optional(s.dateTime()) },
            { name: "discount", value: request.discount, schema: s.optional(s.float64()) },
            { name: "discountPrice", value: request.discountPrice, schema: s.optional(s.float64()) },
            { name: "editDate", value: request.editDate, schema: s.optional(s.dateTime()) },
            { name: "itemNumber", value: request.itemNumber, schema: s.optional(s.string()) },
            { name: "opportunityID", value: request.opportunityId, schema: s.optional(s.string()) },
            { name: "price", value: request.price, schema: s.optional(s.float64()) },
            { name: "productID", value: request.productId, schema: s.optional(s.string()) },
            { name: "quantity", value: request.quantity, schema: s.optional(s.float64()) },
            { name: "type", value: request.type, schema: s.optional(s.string()) },
            { name: "total", value: request.total, schema: s.optional(s.float64()) },
            {
              name: "isQuickbooksProduct",
              value: request.isQuickbooksProduct,
              schema: s.optional(s.boolean()),
            },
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
        success: { kind: "json", schema: actWebApiModelsOpportunitiesOpportunityProductSchema },
        errorFactory: Opportunities.OpportunitiesPostOpportunityProduct128Dc173Error,
      },
      options,
    );
  }

  /**
   * Create a new Stage
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Opportunities.OpportunitiesPostOpportunityStageB14F6438Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPostOpportunityStageB14F6438(
    request: Opportunities.OpportunitiesPostOpportunityStageB14F6438Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesPostOpportunityStageB14F6438Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/opportunities/processes/{processId}/stages"),
        auth: noneAuth,
        pathParams: [{ name: "processId", value: request.processId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "probability", value: request.probability, schema: s.optional(s.int()) },
            { name: "number", value: request.number, schema: s.optional(s.int()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema },
        errorFactory: Opportunities.OpportunitiesPostOpportunityStageB14F6438Error,
      },
      options,
    );
  }

  /**
   * Create a new Opportunity
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Opportunities.OpportunitiesPostOpportunityA5Efcd6EError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPostOpportunityA5Efcd6E(
    request: Opportunities.OpportunitiesPostOpportunityA5Efcd6ERequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesPostOpportunityA5Efcd6EError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/opportunities"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "actualCloseDate", value: request.actualCloseDate, schema: s.optional(s.dateTime()) },
            {
              name: "companies",
              value: request.companies,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
            },
            { name: "competitor", value: request.competitor, schema: s.optional(s.string()) },
            { name: "contactNames", value: request.contactNames, schema: s.optional(s.string()) },
            {
              name: "contacts",
              value: request.contacts,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsContactsEmbeddedContactSchema))),
            },
            { name: "creator", value: request.creator, schema: s.optional(s.string()) },
            { name: "daysOpen", value: request.daysOpen, schema: s.optional(s.int()) },
            { name: "daysInStage", value: request.daysInStage, schema: s.optional(s.int()) },
            {
              name: "estimatedCloseDate",
              value: request.estimatedCloseDate,
              schema: s.optional(s.dateTime()),
            },
            { name: "stageStartDate", value: request.stageStartDate, schema: s.optional(s.dateTime()) },
            { name: "grossMargin", value: request.grossMargin, schema: s.optional(s.float64()) },
            {
              name: "groups",
              value: request.groups,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
            },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "openDate", value: request.openDate, schema: s.optional(s.dateTime()) },
            { name: "probability", value: request.probability, schema: s.optional(s.int()) },
            { name: "productTotal", value: request.productTotal, schema: s.optional(s.float64()) },
            { name: "product", value: request.product, schema: s.optional(s.string()) },
            { name: "reason", value: request.reason, schema: s.optional(s.string()) },
            { name: "source", value: request.source, schema: s.optional(s.string()) },
            { name: "sourceId", value: request.sourceId, schema: s.optional(s.string()) },
            {
              name: "stage",
              value: request.stage,
              schema: s.optional(s.lazy(() => actWebApiModelsOpportunitiesStageVariantVthvwcSchema)),
            },
            { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusOpenSchema)) },
            { name: "statusName", value: request.statusName, schema: s.optional(s.string()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            { name: "totalPerCompany", value: request.totalPerCompany, schema: s.optional(s.float64()) },
            { name: "totalPerContact", value: request.totalPerContact, schema: s.optional(s.float64()) },
            { name: "totalPerGroup", value: request.totalPerGroup, schema: s.optional(s.float64()) },
            { name: "weightedTotal", value: request.weightedTotal, schema: s.optional(s.float64()) },
            {
              name: "quickbooksInvoiceId",
              value: request.quickbooksInvoiceId,
              schema: s.optional(s.string()),
            },
            {
              name: "relatedEntitiesResolver",
              value: request.relatedEntitiesResolver,
              schema: s.optional(s.boolean()),
            },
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
        success: {
          kind: "json",
          schema: actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema,
        },
        errorFactory: Opportunities.OpportunitiesPostOpportunityA5Efcd6EError,
      },
      options,
    );
  }

  /**
   * Associate a list of opportunities to a specific company
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutAssociatedOpportunitiesToCompany9E6C3979(
    request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/associated-opportunities"),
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
          value: [
            { name: "opportunities", value: request.opportunities, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Error,
      },
      options,
    );
  }

  /**
   * Associate an opportunity to a specific company
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutAssociatedOpportunitiesToCompanyB42852B2(
    request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/companies/{companyId}/associated-opportunities/{opportunityId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "companyId", value: request.companyId, schema: s.string() },
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Error,
      },
      options,
    );
  }

  /**
   * Associate an opportunity to a specific contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutAssociatedOpportunitiesToContact11F1253CError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutAssociatedOpportunitiesToContact11F1253C(
    request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToContact11F1253CRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesPutAssociatedOpportunitiesToContact11F1253CError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/contacts/{contactId}/associated-opportunities/{opportunityId}",
        ),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesPutAssociatedOpportunitiesToContact11F1253CError,
      },
      options,
    );
  }

  /**
   * Associate a list of opportunities to a specific contact
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutAssociatedOpportunitiesToContactA692E128Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutAssociatedOpportunitiesToContactA692E128(
    request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToContactA692E128Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesPutAssociatedOpportunitiesToContactA692E128Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-opportunities"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "opportunities", value: request.opportunities, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesPutAssociatedOpportunitiesToContactA692E128Error,
      },
      options,
    );
  }

  /**
   * Associate a list of opportunities to a specific group
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutAssociatedOpportunitiesToGroup1Af6F015(
    request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-opportunities"),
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
          value: [
            { name: "opportunities", value: request.opportunities, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Error,
      },
      options,
    );
  }

  /**
   * Associate an opportunity to a specific group
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutAssociatedOpportunitiesToGroup5Bc8251D(
    request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[],
    Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-opportunities/{opportunityId}"),
        auth: noneAuth,
        pathParams: [
          { name: "groupId", value: request.groupId, schema: s.string() },
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(
            s.lazy(() => actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema),
          ),
        },
        errorFactory: Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DError,
      },
      options,
    );
  }

  /**
   * Update an already existing opportunity access levels accessors
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutOpportunityAccessors9206D7E6Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutOpportunityAccessors9206D7E6(
    request: Opportunities.OpportunitiesPutOpportunityAccessors9206D7E6Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsAccessLevel,
    Opportunities.OpportunitiesPutOpportunityAccessors9206D7E6Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/access"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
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
        errorFactory: Opportunities.OpportunitiesPutOpportunityAccessors9206D7E6Error,
      },
      options,
    );
  }

  /**
   * Update an already existing process
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutOpportunityProcess2391CbffError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutOpportunityProcess2391Cbff(
    request: Opportunities.OpportunitiesPutOpportunityProcess2391CbffRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesPutOpportunityProcess2391CbffError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/opportunities/processes/{processId}"),
        auth: noneAuth,
        pathParams: [{ name: "processId", value: request.processId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            {
              name: "status",
              value: request.status,
              schema: s.optional(s.lazy(() => statusActWebApiGroupsApiSchema)),
            },
            { name: "stagesCount", value: request.stagesCount, schema: s.optional(s.int()) },
            {
              name: "stages",
              value: request.stages,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema)),
              ),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema },
        errorFactory: Opportunities.OpportunitiesPutOpportunityProcess2391CbffError,
      },
      options,
    );
  }

  /**
   * Update an already existing opportunity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutOpportunityProduct9E7Ea7C6Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutOpportunityProduct9E7Ea7C6(
    request: Opportunities.OpportunitiesPutOpportunityProduct9E7Ea7C6Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityProduct,
    Opportunities.OpportunitiesPutOpportunityProduct9E7Ea7C6Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/products/{productId}"),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityIdTemplate, schema: s.string() },
          { name: "productId", value: request.productIdTemplate, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "cost", value: request.cost, schema: s.optional(s.float64()) },
            { name: "createDate", value: request.createDate, schema: s.optional(s.dateTime()) },
            { name: "discount", value: request.discount, schema: s.optional(s.float64()) },
            { name: "discountPrice", value: request.discountPrice, schema: s.optional(s.float64()) },
            { name: "editDate", value: request.editDate, schema: s.optional(s.dateTime()) },
            { name: "itemNumber", value: request.itemNumber, schema: s.optional(s.string()) },
            { name: "opportunityID", value: request.opportunityId, schema: s.optional(s.string()) },
            { name: "price", value: request.price, schema: s.optional(s.float64()) },
            { name: "productID", value: request.productId, schema: s.optional(s.string()) },
            { name: "quantity", value: request.quantity, schema: s.optional(s.float64()) },
            { name: "type", value: request.type, schema: s.optional(s.string()) },
            { name: "total", value: request.total, schema: s.optional(s.float64()) },
            {
              name: "isQuickbooksProduct",
              value: request.isQuickbooksProduct,
              schema: s.optional(s.boolean()),
            },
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
        success: { kind: "json", schema: actWebApiModelsOpportunitiesOpportunityProductSchema },
        errorFactory: Opportunities.OpportunitiesPutOpportunityProduct9E7Ea7C6Error,
      },
      options,
    );
  }

  /**
   * Update an already existing stage
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutOpportunityStageC1A3196DError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutOpportunityStageC1A3196D(
    request: Opportunities.OpportunitiesPutOpportunityStageC1A3196DRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesPutOpportunityStageC1A3196DError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/opportunities/stages/{stageId}"),
        auth: noneAuth,
        pathParams: [{ name: "stageId", value: request.stageId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "probability", value: request.probability, schema: s.optional(s.int()) },
            { name: "number", value: request.number, schema: s.optional(s.int()) },
            {
              name: "process",
              value: request.process,
              schema: s.optional(s.lazy(() => actWebApiModelsOpportunitiesProcessVariantAziqqtSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema },
        errorFactory: Opportunities.OpportunitiesPutOpportunityStageC1A3196DError,
      },
      options,
    );
  }

  /**
   * Update an already existing opportunity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Opportunities.OpportunitiesPutOpportunityA7A0Ec30Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  opportunitiesPutOpportunityA7A0Ec30(
    request: Opportunities.OpportunitiesPutOpportunityA7A0Ec30Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi,
    Opportunities.OpportunitiesPutOpportunityA7A0Ec30Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "actualCloseDate", value: request.actualCloseDate, schema: s.optional(s.dateTime()) },
            {
              name: "companies",
              value: request.companies,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
            },
            { name: "competitor", value: request.competitor, schema: s.optional(s.string()) },
            { name: "contactNames", value: request.contactNames, schema: s.optional(s.string()) },
            {
              name: "contacts",
              value: request.contacts,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsContactsEmbeddedContactSchema))),
            },
            { name: "creator", value: request.creator, schema: s.optional(s.string()) },
            { name: "daysOpen", value: request.daysOpen, schema: s.optional(s.int()) },
            { name: "daysInStage", value: request.daysInStage, schema: s.optional(s.int()) },
            {
              name: "estimatedCloseDate",
              value: request.estimatedCloseDate,
              schema: s.optional(s.dateTime()),
            },
            { name: "stageStartDate", value: request.stageStartDate, schema: s.optional(s.dateTime()) },
            { name: "grossMargin", value: request.grossMargin, schema: s.optional(s.float64()) },
            {
              name: "groups",
              value: request.groups,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
            },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "openDate", value: request.openDate, schema: s.optional(s.dateTime()) },
            { name: "probability", value: request.probability, schema: s.optional(s.int()) },
            { name: "productTotal", value: request.productTotal, schema: s.optional(s.float64()) },
            { name: "product", value: request.product, schema: s.optional(s.string()) },
            { name: "reason", value: request.reason, schema: s.optional(s.string()) },
            { name: "source", value: request.source, schema: s.optional(s.string()) },
            { name: "sourceId", value: request.sourceId, schema: s.optional(s.string()) },
            {
              name: "stage",
              value: request.stage,
              schema: s.optional(s.lazy(() => actWebApiModelsOpportunitiesStageVariantVthvwcSchema)),
            },
            { name: "status", value: request.status, schema: s.optional(s.lazy(() => statusOpenSchema)) },
            { name: "statusName", value: request.statusName, schema: s.optional(s.string()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            { name: "totalPerCompany", value: request.totalPerCompany, schema: s.optional(s.float64()) },
            { name: "totalPerContact", value: request.totalPerContact, schema: s.optional(s.float64()) },
            { name: "totalPerGroup", value: request.totalPerGroup, schema: s.optional(s.float64()) },
            { name: "weightedTotal", value: request.weightedTotal, schema: s.optional(s.float64()) },
            {
              name: "quickbooksInvoiceId",
              value: request.quickbooksInvoiceId,
              schema: s.optional(s.string()),
            },
            {
              name: "relatedEntitiesResolver",
              value: request.relatedEntitiesResolver,
              schema: s.optional(s.boolean()),
            },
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
        success: {
          kind: "json",
          schema: actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema,
        },
        errorFactory: Opportunities.OpportunitiesPutOpportunityA7A0Ec30Error,
      },
      options,
    );
  }
}

export namespace Opportunities {
  export type OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** List of opportunity identifiers. */
    opportunities?: string[];
  };

  export class OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Error> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FRequest = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FError> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CRequest = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CError> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** List of opportunity identifiers. */
    opportunities?: string[];
  };

  export class OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Error> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    /** List of opportunity identifiers. */
    opportunities?: string[];
  };

  export class OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Error> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaRequest = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaError> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type OpportunitiesDeleteOpportunityProcess97684F2CRequest = {
    /** The unique identifier (id) for a given process. */
    processId: string;
  };

  export class OpportunitiesDeleteOpportunityProcess97684F2CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteOpportunityProcess97684F2CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesDeleteOpportunityProduct82B0765DRequest = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** The unique identifier (id) for a given product that is associated with a opportunity. */
    productId: string;
  };

  export class OpportunitiesDeleteOpportunityProduct82B0765DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteOpportunityProduct82B0765DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesDeleteOpportunityStageFbc359AeRequest = {
    /** The unique identifier (id) for a given stage. */
    stageId: string;
  };

  export class OpportunitiesDeleteOpportunityStageFbc359AeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteOpportunityStageFbc359AeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesDeleteOpportunityC205C3A0Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesDeleteOpportunityC205C3A0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesDeleteOpportunityC205C3A0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfRequest = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
  };

  export class OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeRequest = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Request = {
    /** The name of the custom entity. */
    entityName: string;
    /** The unique identifier (id) for a given entity row */
    id: string;
  };

  export class OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Error> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
  };

  export class OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class OpportunitiesGetOpportunitiesDc941A41Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunitiesDc941A41Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetOpportunityAccessLevel8D67555DRequest = {
    /** The unique identifier for the opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesGetOpportunityAccessLevel8D67555DError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityAccessLevel8D67555DError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetOpportunityListCda0Cd53Request = {
    /** An array of unique identifier (id) for a given tasks. */
    ids: string[];
  };

  export class OpportunitiesGetOpportunityListCda0Cd53Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityListCda0Cd53Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetOpportunityProcessD2Caf9EeRequest = {
    /** The unique identifier (id) for a given process. */
    processId: string;
  };

  export class OpportunitiesGetOpportunityProcessD2Caf9EeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityProcessD2Caf9EeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class OpportunitiesGetOpportunityProcesses5865E751Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityProcesses5865E751Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetOpportunityProductB07Eb976Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** The unique identifier (id) for a given opportunity product. */
    productId: string;
  };

  export class OpportunitiesGetOpportunityProductB07Eb976Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityProductB07Eb976Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetOpportunityProducts8E133CeeRequest = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesGetOpportunityProducts8E133CeeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityProducts8E133CeeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetOpportunityStageAcc53B3ARequest = {
    /** The unique identifier (id) for a given stage. */
    stageId: string;
  };

  export class OpportunitiesGetOpportunityStageAcc53B3AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityStageAcc53B3AError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetOpportunityStagesByProcessB86A73FeRequest = {
    /** The unique identifier (id) for a given process. */
    processId: string;
  };

  export class OpportunitiesGetOpportunityStagesByProcessB86A73FeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityStagesByProcessB86A73FeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class OpportunitiesGetOpportunityStages6D9C2133Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityStages6D9C2133Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesGetOpportunityE0756909Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesGetOpportunityE0756909Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesGetOpportunityE0756909Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPatchOpportunityProcess06A5Ec19Request = {
    /** The unique identifier (id) for a given process. */
    processId: string;
    /** Gets the unique identifier of the process. */
    id?: string;
    /** The name of the process. */
    name?: string;
    /** The description of the process. */
    description?: string;
    /** The description of the process. */
    status?: StatusActWebApiGroupsApi;
    /** Count of stages of current process */
    stagesCount?: number;
    /** Customized stages for the new process */
    stages?: ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[];
  };

  export class OpportunitiesPatchOpportunityProcess06A5Ec19Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPatchOpportunityProcess06A5Ec19Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPatchOpportunityProduct647E55BbRequest = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityIdTemplate: string;
    /** The unique identifier (id) for a given opportunity product. */
    productIdTemplate: string;
    /** A unique identifier (id) for a given opportunity product. */
    id?: string;
    /** The name of the opportunity product. */
    name?: string;
    /** The cost of the opportunity product. */
    cost?: number;
    /** The date that the opportunity product was created. */
    createDate?: Date;
    /** The opportunity product's discounted percentage (ignore on updates). */
    discount?: number;
    /** The discounted price of the opportunity product. */
    discountPrice?: number;
    /** The date that the opportunity product was lasted modified. */
    editDate?: Date;
    /** A item number assigned to this opportunity product. */
    itemNumber?: string;
    /** A unique identifier (id) for a given opportunity. */
    opportunityId?: string;
    /** The price of the opportunity product. */
    price?: number;
    /** A unique identifier (id) for a given product. */
    productId?: string;
    /** The quantity of opportunity products. */
    quantity?: number;
    /** The quantity of opportunity products. */
    type?: string;
    /** The total pricie of the opportunity product (adjusted price * quantity). */
    total?: number;
    /** Define is product linked with Quickbooks Product */
    isQuickbooksProduct?: boolean;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class OpportunitiesPatchOpportunityProduct647E55BbError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPatchOpportunityProduct647E55BbError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPatchOpportunityStage33Fd1F55Request = {
    /** The unique identifier (id) for a given stage. */
    stageId: string;
    /** Gets the unique identifier of the stage. */
    id?: string;
    /** Gets/Sets the name of the stage. */
    name?: string;
    /** Gets/Sets the description of the stage. */
    description?: string;
    /** Gets/Sets the probability of the stage. */
    probability?: number;
    /** The order of the stage progresses throw the process lifecycle. */
    number?: number;
    /** Represents the current process for a given opportunity */
    process?: ActWebApiModelsOpportunitiesProcessVariantAziqqt;
  };

  export class OpportunitiesPatchOpportunityStage33Fd1F55Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPatchOpportunityStage33Fd1F55Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPatchOpportunity254E3997Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** A unique identifier that represents a potential piece of business. */
    id?: string;
    /** The name of an opportunity. */
    name?: string;
    /** The date that the opportunity as closed. */
    actualCloseDate?: Date;
    /** List of companies that are associated to this opportunity entity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** Gets the name of the competitor for this opportunity. */
    competitor?: string;
    /** The names of the contacts associated with this opportunity. */
    contactNames?: string;
    /** List of contacts that are associated to this opportunity entity. */
    contacts?: ActWebApiModelsContactsEmbeddedContact[];
    /** The name of the creator of this opportunity. */
    creator?: string;
    /** The number of days this opportunity has been opened. */
    daysOpen?: number;
    /** the number of days this opportunity has been in a given stage. */
    daysInStage?: number;
    /** The date the opportunity is expected to be closed. */
    estimatedCloseDate?: Date;
    /** The date the opportunity stage started. */
    stageStartDate?: Date;
    /** Represents the net sales less the cost of goods and services sold. */
    grossMargin?: number;
    /** List of groups that are associated to this opportunity entity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** Indicates whether this opportunity is private */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /** The date the opportunity was opened. */
    openDate?: Date;
    /** The likelihood this opportunity will will be won by the close date. */
    probability?: number;
    /** The total cost of the product or services. */
    productTotal?: number;
    /** Comma-delimited list of product names. */
    product?: string;
    /** Describes why the opportunity status changed. */
    reason?: string;
    /** Describes the source of the opportunity. */
    source?: string;
    /** The external source id for the opportunity */
    sourceId?: string;
    /** The stage of the opportunity. */
    stage?: ActWebApiModelsOpportunitiesStageVariantVthvwc;
    /** This gets/sets the opportunity status (0 = Open, 1 = Won, 2 = Lost, or 3 = inactive). */
    status?: StatusOpen;
    /** This displays the opportunity status name (Open, Won, Lost, or inactive). */
    statusName?: string;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /** The average total per associated company. */
    totalPerCompany?: number;
    /** The average total per associated contact. */
    totalPerContact?: number;
    /** The average total per associated group. */
    totalPerGroup?: number;
    /** The weight of the product. */
    weightedTotal?: number;
    /** Quickbooks external Id to match record with quickbooks contact */
    quickbooksInvoiceId?: string;
    /** If true: prevents related entities from serializing. */
    relatedEntitiesResolver?: boolean;
    /** The record manager. */
    recordManagerId?: string;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class OpportunitiesPatchOpportunity254E3997Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPatchOpportunity254E3997Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPostOpportunityProcess4F592A0CRequest = {
    /** The name of the process. */
    name?: string;
    status?: StatusVariantHzilgy;
    /** The description of the process. */
    description?: string;
    /** Customized stages for the new process. */
    stages?: ActWebApiModelsOpportunitiesStageInfo[];
  };

  export class OpportunitiesPostOpportunityProcess4F592A0CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPostOpportunityProcess4F592A0CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPostOpportunityProduct128Dc173Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityIdTemplate: string;
    /** A unique identifier (id) for a given opportunity product. */
    id?: string;
    /** The name of the opportunity product. */
    name?: string;
    /** The cost of the opportunity product. */
    cost?: number;
    /** The date that the opportunity product was created. */
    createDate?: Date;
    /** The opportunity product's discounted percentage (ignore on updates). */
    discount?: number;
    /** The discounted price of the opportunity product. */
    discountPrice?: number;
    /** The date that the opportunity product was lasted modified. */
    editDate?: Date;
    /** A item number assigned to this opportunity product. */
    itemNumber?: string;
    /** A unique identifier (id) for a given opportunity. */
    opportunityId?: string;
    /** The price of the opportunity product. */
    price?: number;
    /** A unique identifier (id) for a given product. */
    productId?: string;
    /** The quantity of opportunity products. */
    quantity?: number;
    /** The quantity of opportunity products. */
    type?: string;
    /** The total pricie of the opportunity product (adjusted price * quantity). */
    total?: number;
    /** Define is product linked with Quickbooks Product */
    isQuickbooksProduct?: boolean;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class OpportunitiesPostOpportunityProduct128Dc173Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPostOpportunityProduct128Dc173Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPostOpportunityStageB14F6438Request = {
    /** The unique identifier (id) for a given process. */
    processId: string;
    /** The name of the stage. */
    name?: string;
    /** The description of the stage. */
    description?: string;
    /** The probability of the stage. */
    probability?: number;
    /** The order of the stage progresses throw the process lifecycle. */
    number?: number;
  };

  export class OpportunitiesPostOpportunityStageB14F6438Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPostOpportunityStageB14F6438Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPostOpportunityA5Efcd6ERequest = {
    /** A unique identifier that represents a potential piece of business. */
    id?: string;
    /** The name of an opportunity. */
    name?: string;
    /** The date that the opportunity as closed. */
    actualCloseDate?: Date;
    /** List of companies that are associated to this opportunity entity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** Gets the name of the competitor for this opportunity. */
    competitor?: string;
    /** The names of the contacts associated with this opportunity. */
    contactNames?: string;
    /** List of contacts that are associated to this opportunity entity. */
    contacts?: ActWebApiModelsContactsEmbeddedContact[];
    /** The name of the creator of this opportunity. */
    creator?: string;
    /** The number of days this opportunity has been opened. */
    daysOpen?: number;
    /** the number of days this opportunity has been in a given stage. */
    daysInStage?: number;
    /** The date the opportunity is expected to be closed. */
    estimatedCloseDate?: Date;
    /** The date the opportunity stage started. */
    stageStartDate?: Date;
    /** Represents the net sales less the cost of goods and services sold. */
    grossMargin?: number;
    /** List of groups that are associated to this opportunity entity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** Indicates whether this opportunity is private */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /** The date the opportunity was opened. */
    openDate?: Date;
    /** The likelihood this opportunity will will be won by the close date. */
    probability?: number;
    /** The total cost of the product or services. */
    productTotal?: number;
    /** Comma-delimited list of product names. */
    product?: string;
    /** Describes why the opportunity status changed. */
    reason?: string;
    /** Describes the source of the opportunity. */
    source?: string;
    /** The external source id for the opportunity */
    sourceId?: string;
    /** The stage of the opportunity. */
    stage?: ActWebApiModelsOpportunitiesStageVariantVthvwc;
    /** This gets/sets the opportunity status (0 = Open, 1 = Won, 2 = Lost, or 3 = inactive). */
    status?: StatusOpen;
    /** This displays the opportunity status name (Open, Won, Lost, or inactive). */
    statusName?: string;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /** The average total per associated company. */
    totalPerCompany?: number;
    /** The average total per associated contact. */
    totalPerContact?: number;
    /** The average total per associated group. */
    totalPerGroup?: number;
    /** The weight of the product. */
    weightedTotal?: number;
    /** Quickbooks external Id to match record with quickbooks contact */
    quickbooksInvoiceId?: string;
    /** If true: prevents related entities from serializing. */
    relatedEntitiesResolver?: boolean;
    /** The record manager. */
    recordManagerId?: string;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class OpportunitiesPostOpportunityA5Efcd6EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPostOpportunityA5Efcd6EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** Phone formats: None: APC Local Format, E164: Internation Format */
    phoneFormat?: PhoneFormat;
    /** List of opportunity identifiers. */
    opportunities?: string[];
  };

  export class OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Request = {
    /** The unique identifier (id) for a given company. */
    companyId: string;
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutAssociatedOpportunitiesToContact11F1253CRequest = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesPutAssociatedOpportunitiesToContact11F1253CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutAssociatedOpportunitiesToContact11F1253CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutAssociatedOpportunitiesToContactA692E128Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** List of opportunity identifiers. */
    opportunities?: string[];
  };

  export class OpportunitiesPutAssociatedOpportunitiesToContactA692E128Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutAssociatedOpportunitiesToContactA692E128Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    phoneFormat?: PhoneFormat;
    /** List of opportunity identifiers. */
    opportunities?: string[];
  };

  export class OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DRequest = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutOpportunityAccessors9206D7E6Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** Defines the entity's access level. */
    type?: Type;
    /** The accessors that have been selected for limited access. */
    accessors?: ActWebApiModelsUsersAccessor[];
  };

  export class OpportunitiesPutOpportunityAccessors9206D7E6Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutOpportunityAccessors9206D7E6Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutOpportunityProcess2391CbffRequest = {
    /** The unique identifier (id) for a given process. */
    processId: string;
    /** Gets the unique identifier of the process. */
    id?: string;
    /** The name of the process. */
    name?: string;
    /** The description of the process. */
    description?: string;
    /** The description of the process. */
    status?: StatusActWebApiGroupsApi;
    /** Count of stages of current process */
    stagesCount?: number;
    /** Customized stages for the new process */
    stages?: ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[];
  };

  export class OpportunitiesPutOpportunityProcess2391CbffError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutOpportunityProcess2391CbffError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutOpportunityProduct9E7Ea7C6Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityIdTemplate: string;
    /** The unique identifier (id) for a given opportunity product. */
    productIdTemplate: string;
    /** A unique identifier (id) for a given opportunity product. */
    id?: string;
    /** The name of the opportunity product. */
    name?: string;
    /** The cost of the opportunity product. */
    cost?: number;
    /** The date that the opportunity product was created. */
    createDate?: Date;
    /** The opportunity product's discounted percentage (ignore on updates). */
    discount?: number;
    /** The discounted price of the opportunity product. */
    discountPrice?: number;
    /** The date that the opportunity product was lasted modified. */
    editDate?: Date;
    /** A item number assigned to this opportunity product. */
    itemNumber?: string;
    /** A unique identifier (id) for a given opportunity. */
    opportunityId?: string;
    /** The price of the opportunity product. */
    price?: number;
    /** A unique identifier (id) for a given product. */
    productId?: string;
    /** The quantity of opportunity products. */
    quantity?: number;
    /** The quantity of opportunity products. */
    type?: string;
    /** The total pricie of the opportunity product (adjusted price * quantity). */
    total?: number;
    /** Define is product linked with Quickbooks Product */
    isQuickbooksProduct?: boolean;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class OpportunitiesPutOpportunityProduct9E7Ea7C6Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutOpportunityProduct9E7Ea7C6Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutOpportunityStageC1A3196DRequest = {
    /** The unique identifier (id) for a given process. */
    stageId: string;
    /** Gets the unique identifier of the stage. */
    id?: string;
    /** Gets/Sets the name of the stage. */
    name?: string;
    /** Gets/Sets the description of the stage. */
    description?: string;
    /** Gets/Sets the probability of the stage. */
    probability?: number;
    /** The order of the stage progresses throw the process lifecycle. */
    number?: number;
    /** Represents the current process for a given opportunity */
    process?: ActWebApiModelsOpportunitiesProcessVariantAziqqt;
  };

  export class OpportunitiesPutOpportunityStageC1A3196DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutOpportunityStageC1A3196DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type OpportunitiesPutOpportunityA7A0Ec30Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** A unique identifier that represents a potential piece of business. */
    id?: string;
    /** The name of an opportunity. */
    name?: string;
    /** The date that the opportunity as closed. */
    actualCloseDate?: Date;
    /** List of companies that are associated to this opportunity entity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** Gets the name of the competitor for this opportunity. */
    competitor?: string;
    /** The names of the contacts associated with this opportunity. */
    contactNames?: string;
    /** List of contacts that are associated to this opportunity entity. */
    contacts?: ActWebApiModelsContactsEmbeddedContact[];
    /** The name of the creator of this opportunity. */
    creator?: string;
    /** The number of days this opportunity has been opened. */
    daysOpen?: number;
    /** the number of days this opportunity has been in a given stage. */
    daysInStage?: number;
    /** The date the opportunity is expected to be closed. */
    estimatedCloseDate?: Date;
    /** The date the opportunity stage started. */
    stageStartDate?: Date;
    /** Represents the net sales less the cost of goods and services sold. */
    grossMargin?: number;
    /** List of groups that are associated to this opportunity entity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** Indicates whether this opportunity is private */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /** The date the opportunity was opened. */
    openDate?: Date;
    /** The likelihood this opportunity will will be won by the close date. */
    probability?: number;
    /** The total cost of the product or services. */
    productTotal?: number;
    /** Comma-delimited list of product names. */
    product?: string;
    /** Describes why the opportunity status changed. */
    reason?: string;
    /** Describes the source of the opportunity. */
    source?: string;
    /** The external source id for the opportunity */
    sourceId?: string;
    /** The stage of the opportunity. */
    stage?: ActWebApiModelsOpportunitiesStageVariantVthvwc;
    /** This gets/sets the opportunity status (0 = Open, 1 = Won, 2 = Lost, or 3 = inactive). */
    status?: StatusOpen;
    /** This displays the opportunity status name (Open, Won, Lost, or inactive). */
    statusName?: string;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /** The average total per associated company. */
    totalPerCompany?: number;
    /** The average total per associated contact. */
    totalPerContact?: number;
    /** The average total per associated group. */
    totalPerGroup?: number;
    /** The weight of the product. */
    weightedTotal?: number;
    /** Quickbooks external Id to match record with quickbooks contact */
    quickbooksInvoiceId?: string;
    /** If true: prevents related entities from serializing. */
    relatedEntitiesResolver?: boolean;
    /** The record manager. */
    recordManagerId?: string;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class OpportunitiesPutOpportunityA7A0Ec30Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<OpportunitiesPutOpportunityA7A0Ec30Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
