import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsAddressVariantQsmirvSchema,
  type ActWebApiModelsAddressVariantQsmirv,
} from "../models/act-web-api-models-address-variant-qsmirv.js";
import {
  actWebApiModelsCompaniesCompanyActWebApiGroupsApiSchema,
  type ActWebApiModelsCompaniesCompanyActWebApiGroupsApi,
} from "../models/act-web-api-models-companies-company-act-web-api-groups-api.js";
import {
  actWebApiModelsContactsAccessLevelSchema,
  type ActWebApiModelsContactsAccessLevel,
} from "../models/act-web-api-models-contacts-access-level.js";
import {
  actWebApiModelsContactsContactActWebApiGroupsApiSchema,
  type ActWebApiModelsContactsContactActWebApiGroupsApi,
} from "../models/act-web-api-models-contacts-contact-act-web-api-groups-api.js";
import {
  actWebApiModelsGroupsGroupSchema,
  type ActWebApiModelsGroupsGroup,
} from "../models/act-web-api-models-groups-group.js";
import {
  actWebApiModelsListsCriteriaSchema,
  type ActWebApiModelsListsCriteria,
} from "../models/act-web-api-models-lists-criteria.js";
import {
  actWebApiModelsListsDynamicListMetadataSchema,
  type ActWebApiModelsListsDynamicListMetadata,
} from "../models/act-web-api-models-lists-dynamic-list-metadata.js";
import {
  actWebApiModelsOpportunitiesOpportunitySchema,
  type ActWebApiModelsOpportunitiesOpportunity,
} from "../models/act-web-api-models-opportunities-opportunity.js";
import {
  actWebApiModelsUsersAccessorSchema,
  type ActWebApiModelsUsersAccessor,
} from "../models/act-web-api-models-users-accessor.js";
import { typeSchema, type Type } from "../models/type.js";
import type { Servers } from "../servers.js";

export class Groups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Dissociate a list of groups from a specific contact
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Groups.GroupsDeleteAssociatedGroupsFromContactCfef8EdfError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsDeleteAssociatedGroupsFromContactCfef8Edf(
    request: Groups.GroupsDeleteAssociatedGroupsFromContactCfef8EdfRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteAssociatedGroupsFromContactCfef8EdfError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-groups"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "groups", value: request.groups, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groups.GroupsDeleteAssociatedGroupsFromContactCfef8EdfError,
      },
      options,
    );
  }

  /**
   * Dissociate a group from a specific contact
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Groups.GroupsDeleteAssociatedGroupsFromContactD64A54E1Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsDeleteAssociatedGroupsFromContactD64A54E1(
    request: Groups.GroupsDeleteAssociatedGroupsFromContactD64A54E1Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteAssociatedGroupsFromContactD64A54E1Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-groups/{groupId}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "groupId", value: request.groupId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groups.GroupsDeleteAssociatedGroupsFromContactD64A54E1Error,
      },
      options,
    );
  }

  /**
   * Dissociate a list of groups from a specific opportunity
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Groups.GroupsDeleteAssociatedGroupsFromOpportunity4A000B6EError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsDeleteAssociatedGroupsFromOpportunity4A000B6E(
    request: Groups.GroupsDeleteAssociatedGroupsFromOpportunity4A000B6ERequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteAssociatedGroupsFromOpportunity4A000B6EError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-groups"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "groups", value: request.groups, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groups.GroupsDeleteAssociatedGroupsFromOpportunity4A000B6EError,
      },
      options,
    );
  }

  /**
   * Dissociate a list of groups from a specific opportunity
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Groups.GroupsDeleteAssociatedGroupsFromOpportunity678469A3Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsDeleteAssociatedGroupsFromOpportunity678469A3(
    request: Groups.GroupsDeleteAssociatedGroupsFromOpportunity678469A3Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteAssociatedGroupsFromOpportunity678469A3Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-groups/{groupId}"),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
          { name: "groupId", value: request.groupId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groups.GroupsDeleteAssociatedGroupsFromOpportunity678469A3Error,
      },
      options,
    );
  }

  /**
   * Delete an existing group
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Groups.GroupsDeleteGroup26D17601Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsDeleteGroup26D17601(
    request: Groups.GroupsDeleteGroup26D17601Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteGroup26D17601Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/groups/{groupId}"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groups.GroupsDeleteGroup26D17601Error,
      },
      options,
    );
  }

  /**
   * List of groups from a specific contact and matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetAssociatedGroupsFromContact584D5498Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetAssociatedGroupsFromContact584D5498(
    request: Groups.GroupsGetAssociatedGroupsFromContact584D5498Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetAssociatedGroupsFromContact584D5498Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-groups"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsGroupsGroupSchema)) },
        errorFactory: Groups.GroupsGetAssociatedGroupsFromContact584D5498Error,
      },
      options,
    );
  }

  /**
   * List of groups from a specific custom entity and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetAssociatedGroupsFromCustomEntity2B27D8F3(
    request: Groups.GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/{entityName}/{id}/associated-groups"),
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
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsGroupsGroupSchema)) },
        errorFactory: Groups.GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Error,
      },
      options,
    );
  }

  /**
   * List of groups from a specific group and matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetAssociatedGroupsFromGroup163D567EError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetAssociatedGroupsFromGroup163D567E(
    request: Groups.GroupsGetAssociatedGroupsFromGroup163D567ERequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetAssociatedGroupsFromGroup163D567EError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-groups"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsGroupsGroupSchema)) },
        errorFactory: Groups.GroupsGetAssociatedGroupsFromGroup163D567EError,
      },
      options,
    );
  }

  /**
   * List of groups from a specific opportunity and matching an (optional) OData…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetAssociatedGroupsFromOpportunityB7851Ae9(
    request: Groups.GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-groups"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsGroupsGroupSchema)) },
        errorFactory: Groups.GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Error,
      },
      options,
    );
  }

  /**
   * Get the dynamic list metadata matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetDynamicListCriteriaMetadata5F31C879Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetDynamicListCriteriaMetadata5F31C879(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsListsDynamicListMetadata[],
    Groups.GroupsGetDynamicListCriteriaMetadata5F31C879Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/dynamic-list/metadata"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsListsDynamicListMetadataSchema)),
        },
        errorFactory: Groups.GroupsGetDynamicListCriteriaMetadata5F31C879Error,
      },
      options,
    );
  }

  /**
   * Get the dynamic list operators for a given datatype
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetDynamicListCriteriaOperators199Db107Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetDynamicListCriteriaOperators199Db107(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>[], Groups.GroupsGetDynamicListCriteriaOperators199Db107Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/dynamic-list/operators"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.record(s.string(), s.unknown())) },
        errorFactory: Groups.GroupsGetDynamicListCriteriaOperators199Db107Error,
      },
      options,
    );
  }

  /**
   * Get the criteria for a dynamic list matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetDynamicListCriteria02B7B98DError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetDynamicListCriteria02B7B98D(
    request: Groups.GroupsGetDynamicListCriteria02B7B98DRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsListsCriteria[], Groups.GroupsGetDynamicListCriteria02B7B98DError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/lists/{listId}/dynamic-criteria"),
        auth: noneAuth,
        pathParams: [{ name: "listId", value: request.listId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsListsCriteriaSchema)) },
        errorFactory: Groups.GroupsGetDynamicListCriteria02B7B98DError,
      },
      options,
    );
  }

  /**
   * Get all group access levels matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetGroupAccessLevel907B2362Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetGroupAccessLevel907B2362(
    request: Groups.GroupsGetGroupAccessLevel907B2362Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsContactsAccessLevel, Groups.GroupsGetGroupAccessLevel907B2362Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/access"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsContactsAccessLevelSchema },
        errorFactory: Groups.GroupsGetGroupAccessLevel907B2362Error,
      },
      options,
    );
  }

  /**
   * Get a specific Group
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetGroups99Bf0A48Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetGroups99Bf0A48(
    request: Groups.GroupsGetGroups99Bf0A48Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup, Groups.GroupsGetGroups99Bf0A48Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups/{groupId}"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsGroupsGroupSchema },
        errorFactory: Groups.GroupsGetGroups99Bf0A48Error,
      },
      options,
    );
  }

  /**
   * Get all groups matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsGetGroupsDd9B20F4Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsGetGroupsDd9B20F4(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetGroupsDd9B20F4Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsGroupsGroupSchema)) },
        errorFactory: Groups.GroupsGetGroupsDd9B20F4Error,
      },
      options,
    );
  }

  /**
   * Update (partially) an already existing group
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsPatchGroupF19E7730Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPatchGroupF19E7730(
    request: Groups.GroupsPatchGroupF19E7730Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup, Groups.GroupsPatchGroupF19E7730Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/groups/{groupId}"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "contacts", value: request.contacts, schema: s.optional(s.int()) },
            { name: "parentID", value: request.parentId, schema: s.optional(s.string()) },
            { name: "hasSubgroups", value: request.hasSubgroups, schema: s.optional(s.boolean()) },
            { name: "hierarchyLevel", value: request.hierarchyLevel, schema: s.optional(s.int()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            {
              name: "address",
              value: request.address,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantQsmirvSchema)),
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
        success: { kind: "json", schema: actWebApiModelsGroupsGroupSchema },
        errorFactory: Groups.GroupsPatchGroupF19E7730Error,
      },
      options,
    );
  }

  /**
   * Get the dynamic list criteria preview
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPostDynamicListCriteriaCompanyPreview192Bfb76(
    request: Groups.GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsCompaniesCompanyActWebApiGroupsApi[],
    Groups.GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/dynamic-list/company-preview"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "includePrivate", value: request.includePrivate, schema: s.optional(s.boolean()) },
          { name: "dateFormat", value: request.dateFormat, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsCompaniesCompanyActWebApiGroupsApiSchema)),
        },
        errorFactory: Groups.GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Error,
      },
      options,
    );
  }

  /**
   * Get the dynamic list criteria preview
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsPostDynamicListCriteriaContactPreview04388Db5Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPostDynamicListCriteriaContactPreview04388Db5(
    request: Groups.GroupsPostDynamicListCriteriaContactPreview04388Db5Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiGroupsApi[],
    Groups.GroupsPostDynamicListCriteriaContactPreview04388Db5Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/dynamic-list/contact-preview"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "includePrivate", value: request.includePrivate, schema: s.optional(s.boolean()) },
          { name: "includeUsers", value: request.includeUsers, schema: s.optional(s.boolean()) },
          { name: "dateFormat", value: request.dateFormat, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiGroupsApiSchema)),
        },
        errorFactory: Groups.GroupsPostDynamicListCriteriaContactPreview04388Db5Error,
      },
      options,
    );
  }

  /**
   * Get the dynamic list criteria preview
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPostDynamicListCriteriaGroupPreviewC2843Be4(
    request: Groups.GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/dynamic-list/group-preview"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "includePrivate", value: request.includePrivate, schema: s.optional(s.boolean()) },
          { name: "dateFormat", value: request.dateFormat, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsGroupsGroupSchema)) },
        errorFactory: Groups.GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Error,
      },
      options,
    );
  }

  /**
   * Get the dynamic list criteria preview
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsPostDynamicListCriteriaOpportunityPreview29303F6DError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPostDynamicListCriteriaOpportunityPreview29303F6D(
    request: Groups.GroupsPostDynamicListCriteriaOpportunityPreview29303F6DRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsOpportunitiesOpportunity[],
    Groups.GroupsPostDynamicListCriteriaOpportunityPreview29303F6DError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/dynamic-list/opportunity-preview"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "includePrivate", value: request.includePrivate, schema: s.optional(s.boolean()) },
          { name: "dateFormat", value: request.dateFormat, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsOpportunitiesOpportunitySchema)),
        },
        errorFactory: Groups.GroupsPostDynamicListCriteriaOpportunityPreview29303F6DError,
      },
      options,
    );
  }

  /**
   * Get the dynamic list criteria preview
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsPostDynamicListCriteriaPreviewC5992D65Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPostDynamicListCriteriaPreviewC5992D65(
    request: Groups.GroupsPostDynamicListCriteriaPreviewC5992D65Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiGroupsApi[],
    Groups.GroupsPostDynamicListCriteriaPreviewC5992D65Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/dynamic-list/preview"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "includePrivate", value: request.includePrivate, schema: s.optional(s.boolean()) },
          { name: "includeUsers", value: request.includeUsers, schema: s.optional(s.boolean()) },
          { name: "dateFormat", value: request.dateFormat, schema: s.optional(s.string()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiGroupsApiSchema)),
        },
        errorFactory: Groups.GroupsPostDynamicListCriteriaPreviewC5992D65Error,
      },
      options,
    );
  }

  /**
   * Create a new group
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Groups.GroupsPostGroup22C1Ba27Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPostGroup22C1Ba27(
    request: Groups.GroupsPostGroup22C1Ba27Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup, Groups.GroupsPostGroup22C1Ba27Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/groups"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "contacts", value: request.contacts, schema: s.optional(s.int()) },
            { name: "parentID", value: request.parentId, schema: s.optional(s.string()) },
            { name: "hasSubgroups", value: request.hasSubgroups, schema: s.optional(s.boolean()) },
            { name: "hierarchyLevel", value: request.hierarchyLevel, schema: s.optional(s.int()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            {
              name: "address",
              value: request.address,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantQsmirvSchema)),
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
        success: { kind: "json", schema: actWebApiModelsGroupsGroupSchema },
        errorFactory: Groups.GroupsPostGroup22C1Ba27Error,
      },
      options,
    );
  }

  /**
   * Associate a list of groups to a specific contact
   *
   * @returns OK indicates that the request has been successfully processed and that the response
   * contain list of assigned contacts.
   *
   * @throws {@link Groups.GroupsPutAssociatedGroupsToContactA219AdddError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPutAssociatedGroupsToContactA219Addd(
    request: Groups.GroupsPutAssociatedGroupsToContactA219AdddRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiGroupsApi[],
    Groups.GroupsPutAssociatedGroupsToContactA219AdddError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-groups"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "groups", value: request.groups, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiGroupsApiSchema)),
        },
        errorFactory: Groups.GroupsPutAssociatedGroupsToContactA219AdddError,
      },
      options,
    );
  }

  /**
   * Associate a group to a specific contact
   *
   * @returns OK indicates that the request has been successfully processed and that the response
   * contain list of assigned contacts.
   *
   * @throws {@link Groups.GroupsPutAssociatedGroupsToContactF74551DaError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPutAssociatedGroupsToContactF74551Da(
    request: Groups.GroupsPutAssociatedGroupsToContactF74551DaRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiGroupsApi[],
    Groups.GroupsPutAssociatedGroupsToContactF74551DaError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-groups/{groupId}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "groupId", value: request.groupId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiGroupsApiSchema)),
        },
        errorFactory: Groups.GroupsPutAssociatedGroupsToContactF74551DaError,
      },
      options,
    );
  }

  /**
   * Associate a group to a specific opportunity
   *
   * @returns OK indicates that the request has been successfully processed and that the response
   * contain list of assigned contacts.
   *
   * @throws {@link Groups.GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6AError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPutAssociatedGroupsToOpportunity4Ad8Aa6A(
    request: Groups.GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6ARequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiGroupsApi[],
    Groups.GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6AError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-groups/{groupId}"),
        auth: noneAuth,
        pathParams: [
          { name: "opportunityId", value: request.opportunityId, schema: s.string() },
          { name: "groupId", value: request.groupId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiGroupsApiSchema)),
        },
        errorFactory: Groups.GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6AError,
      },
      options,
    );
  }

  /**
   * Associate a list of groups to a specific opportunity
   *
   * @returns OK indicates that the request has been successfully processed and that the response
   * contain list of assigned contacts.
   *
   * @throws {@link Groups.GroupsPutAssociatedGroupsToOpportunity7Bca2FdeError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPutAssociatedGroupsToOpportunity7Bca2Fde(
    request: Groups.GroupsPutAssociatedGroupsToOpportunity7Bca2FdeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsContactsContactActWebApiGroupsApi[],
    Groups.GroupsPutAssociatedGroupsToOpportunity7Bca2FdeError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-groups"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "groups", value: request.groups, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsContactsContactActWebApiGroupsApiSchema)),
        },
        errorFactory: Groups.GroupsPutAssociatedGroupsToOpportunity7Bca2FdeError,
      },
      options,
    );
  }

  /**
   * Edit the criteria for a dynamic list
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsPutDynamicListCriteria1D93BfebError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPutDynamicListCriteria1D93Bfeb(
    request: Groups.GroupsPutDynamicListCriteria1D93BfebRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsListsCriteria[], Groups.GroupsPutDynamicListCriteria1D93BfebError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/lists/{listId}/dynamic-criteria"),
        auth: noneAuth,
        pathParams: [{ name: "listId", value: request.listId, schema: s.string() }],
        query: [{ name: "dateFormat", value: request.dateFormat, schema: s.optional(s.string()) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.array(s.lazy(() => actWebApiModelsListsCriteriaSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsListsCriteriaSchema)) },
        errorFactory: Groups.GroupsPutDynamicListCriteria1D93BfebError,
      },
      options,
    );
  }

  /**
   * Update an already existing group access levels accessors
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsPutGroupAccessors2D0Dd7FeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPutGroupAccessors2D0Dd7Fe(
    request: Groups.GroupsPutGroupAccessors2D0Dd7FeRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsContactsAccessLevel, Groups.GroupsPutGroupAccessors2D0Dd7FeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/access"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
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
        errorFactory: Groups.GroupsPutGroupAccessors2D0Dd7FeError,
      },
      options,
    );
  }

  /**
   * Update an already existing group
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Groups.GroupsPutGroupFeb23D37Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  groupsPutGroupFeb23D37(
    request: Groups.GroupsPutGroupFeb23D37Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsGroupsGroup, Groups.GroupsPutGroupFeb23D37Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/groups/{groupId}"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "contacts", value: request.contacts, schema: s.optional(s.int()) },
            { name: "parentID", value: request.parentId, schema: s.optional(s.string()) },
            { name: "hasSubgroups", value: request.hasSubgroups, schema: s.optional(s.boolean()) },
            { name: "hierarchyLevel", value: request.hierarchyLevel, schema: s.optional(s.int()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "acl", value: request.acl, schema: s.optional(s.string()) },
            { name: "importDate", value: request.importDate, schema: s.optional(s.dateTime()) },
            {
              name: "address",
              value: request.address,
              schema: s.optional(s.lazy(() => actWebApiModelsAddressVariantQsmirvSchema)),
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
        success: { kind: "json", schema: actWebApiModelsGroupsGroupSchema },
        errorFactory: Groups.GroupsPutGroupFeb23D37Error,
      },
      options,
    );
  }
}

export namespace Groups {
  export type GroupsDeleteAssociatedGroupsFromContactCfef8EdfRequest = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** List of group identifiers. */
    groups?: string[];
  };

  export class GroupsDeleteAssociatedGroupsFromContactCfef8EdfError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsDeleteAssociatedGroupsFromContactCfef8EdfError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsDeleteAssociatedGroupsFromContactD64A54E1Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** The unique identifier (id) for a given contact. */
    groupId: string;
  };

  export class GroupsDeleteAssociatedGroupsFromContactD64A54E1Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsDeleteAssociatedGroupsFromContactD64A54E1Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsDeleteAssociatedGroupsFromOpportunity4A000B6ERequest = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** List of group identifiers. */
    groups?: string[];
  };

  export class GroupsDeleteAssociatedGroupsFromOpportunity4A000B6EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsDeleteAssociatedGroupsFromOpportunity4A000B6EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsDeleteAssociatedGroupsFromOpportunity678469A3Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** The unique identifier (id) for a given group. */
    groupId: string;
  };

  export class GroupsDeleteAssociatedGroupsFromOpportunity678469A3Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsDeleteAssociatedGroupsFromOpportunity678469A3Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsDeleteGroup26D17601Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
  };

  export class GroupsDeleteGroup26D17601Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsDeleteGroup26D17601Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsGetAssociatedGroupsFromContact584D5498Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
  };

  export class GroupsGetAssociatedGroupsFromContact584D5498Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetAssociatedGroupsFromContact584D5498Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Request = {
    /** The name of the custom entity. */
    entityName: string;
    /** The unique identifier (id) for a given entity row */
    id: string;
  };

  export class GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsGetAssociatedGroupsFromGroup163D567ERequest = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
  };

  export class GroupsGetAssociatedGroupsFromGroup163D567EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetAssociatedGroupsFromGroup163D567EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Request = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
  };

  export class GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class GroupsGetDynamicListCriteriaMetadata5F31C879Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetDynamicListCriteriaMetadata5F31C879Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class GroupsGetDynamicListCriteriaOperators199Db107Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetDynamicListCriteriaOperators199Db107Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsGetDynamicListCriteria02B7B98DRequest = {
    /** The unique identifier (id) for a given list */
    listId: string;
  };

  export class GroupsGetDynamicListCriteria02B7B98DError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetDynamicListCriteria02B7B98DError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsGetGroupAccessLevel907B2362Request = {
    /** The unique identifier for the group. */
    groupId: string;
  };

  export class GroupsGetGroupAccessLevel907B2362Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetGroupAccessLevel907B2362Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsGetGroups99Bf0A48Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
  };

  export class GroupsGetGroups99Bf0A48Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetGroups99Bf0A48Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class GroupsGetGroupsDd9B20F4Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsGetGroupsDd9B20F4Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPatchGroupF19E7730Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    /** The unique identifier (id) for a group. */
    id?: string;
    /** The name of the group. */
    name?: string;
    /** A brief written respresentation of a group. */
    description?: string;
    /**
     * Get the total number of contacts within the group. Contacts is nullable and hide it if the
     * value is null
     */
    contacts?: number;
    /** The group's parent entity. */
    parentId?: string;
    /** This readonly property indicates that this group has sub groups. */
    hasSubgroups?: boolean;
    /** The level this group appears in its hierarchy. */
    hierarchyLevel?: number;
    /** Indicates elevated security that only the creator/owner has access to this company. */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /** The group address. */
    address?: ActWebApiModelsAddressVariantQsmirv;
    /** The record manager. */
    recordManagerId?: string;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class GroupsPatchGroupF19E7730Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPatchGroupF19E7730Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Request = {
    /** Include entities that are marked as private */
    includePrivate?: boolean;
    /**
     * Optional date format string for parsing date criteria values (e.g., "dd/MM/yyyy" or
     * "MM/dd/yyyy"). If not provided, defaults to dd/MM/yyyy.
     */
    dateFormat?: string;
  };

  export class GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPostDynamicListCriteriaContactPreview04388Db5Request = {
    /** Include entities that are marked as private */
    includePrivate?: boolean;
    /** Include contacts and users */
    includeUsers?: boolean;
    /**
     * Optional date format string for parsing date criteria values (e.g., "dd/MM/yyyy" or
     * "MM/dd/yyyy"). If not provided, defaults to dd/MM/yyyy.
     */
    dateFormat?: string;
  };

  export class GroupsPostDynamicListCriteriaContactPreview04388Db5Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPostDynamicListCriteriaContactPreview04388Db5Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Request = {
    /** Include entities that are marked as private */
    includePrivate?: boolean;
    /**
     * Optional date format string for parsing date criteria values (e.g., "dd/MM/yyyy" or
     * "MM/dd/yyyy"). If not provided, defaults to dd/MM/yyyy.
     */
    dateFormat?: string;
  };

  export class GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPostDynamicListCriteriaOpportunityPreview29303F6DRequest = {
    /** Include entities that are marked as private */
    includePrivate?: boolean;
    /**
     * Optional date format string for parsing date criteria values (e.g., "dd/MM/yyyy" or
     * "MM/dd/yyyy"). If not provided, defaults to dd/MM/yyyy.
     */
    dateFormat?: string;
  };

  export class GroupsPostDynamicListCriteriaOpportunityPreview29303F6DError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPostDynamicListCriteriaOpportunityPreview29303F6DError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPostDynamicListCriteriaPreviewC5992D65Request = {
    /** Include entities that are marked as private */
    includePrivate?: boolean;
    /** Include contacts and users */
    includeUsers?: boolean;
    /**
     * Optional date format string for parsing date criteria values (e.g., "dd/MM/yyyy" or
     * "MM/dd/yyyy"). If not provided, defaults to dd/MM/yyyy.
     */
    dateFormat?: string;
  };

  export class GroupsPostDynamicListCriteriaPreviewC5992D65Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPostDynamicListCriteriaPreviewC5992D65Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPostGroup22C1Ba27Request = {
    /** The unique identifier (id) for a group. */
    id?: string;
    /** The name of the group. */
    name?: string;
    /** A brief written respresentation of a group. */
    description?: string;
    /**
     * Get the total number of contacts within the group. Contacts is nullable and hide it if the
     * value is null
     */
    contacts?: number;
    /** The group's parent entity. */
    parentId?: string;
    /** This readonly property indicates that this group has sub groups. */
    hasSubgroups?: boolean;
    /** The level this group appears in its hierarchy. */
    hierarchyLevel?: number;
    /** Indicates elevated security that only the creator/owner has access to this company. */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /** The group address. */
    address?: ActWebApiModelsAddressVariantQsmirv;
    /** The record manager. */
    recordManagerId?: string;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class GroupsPostGroup22C1Ba27Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPostGroup22C1Ba27Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPutAssociatedGroupsToContactA219AdddRequest = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** List of group identifiers. */
    groups?: string[];
  };

  export class GroupsPutAssociatedGroupsToContactA219AdddError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPutAssociatedGroupsToContactA219AdddError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPutAssociatedGroupsToContactF74551DaRequest = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** The unique identifier (id) for a given group. */
    groupId: string;
  };

  export class GroupsPutAssociatedGroupsToContactF74551DaError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPutAssociatedGroupsToContactF74551DaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6ARequest = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** The unique identifier (id) for a given group. */
    groupId: string;
  };

  export class GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6AError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPutAssociatedGroupsToOpportunity7Bca2FdeRequest = {
    /** The unique identifier (id) for a given opportunity. */
    opportunityId: string;
    /** List of group identifiers. */
    groups?: string[];
  };

  export class GroupsPutAssociatedGroupsToOpportunity7Bca2FdeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPutAssociatedGroupsToOpportunity7Bca2FdeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPutDynamicListCriteria1D93BfebRequest = {
    /** The unique identifier (id) for a given list. */
    listId: string;
    /**
     * Optional date format string for parsing date criteria values (e.g., "dd/MM/yyyy" or
     * "MM/dd/yyyy"). If not provided, defaults to dd/MM/yyyy.
     */
    dateFormat?: string;
    /** The criteria used to build the dynamic list. */
    body: ActWebApiModelsListsCriteria[];
  };

  export class GroupsPutDynamicListCriteria1D93BfebError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPutDynamicListCriteria1D93BfebError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPutGroupAccessors2D0Dd7FeRequest = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    /** Defines the entity's access level. */
    type?: Type;
    /** The accessors that have been selected for limited access. */
    accessors?: ActWebApiModelsUsersAccessor[];
  };

  export class GroupsPutGroupAccessors2D0Dd7FeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPutGroupAccessors2D0Dd7FeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GroupsPutGroupFeb23D37Request = {
    /** The unique identifier (id) for a given group. */
    groupId: string;
    /** The unique identifier (id) for a group. */
    id?: string;
    /** The name of the group. */
    name?: string;
    /** A brief written respresentation of a group. */
    description?: string;
    /**
     * Get the total number of contacts within the group. Contacts is nullable and hide it if the
     * value is null
     */
    contacts?: number;
    /** The group's parent entity. */
    parentId?: string;
    /** This readonly property indicates that this group has sub groups. */
    hasSubgroups?: boolean;
    /** The level this group appears in its hierarchy. */
    hierarchyLevel?: number;
    /** Indicates elevated security that only the creator/owner has access to this company. */
    isPrivate?: boolean;
    /** Access Levels */
    acl?: string;
    /**
     * This readonly property displays the date that the opportunity was imported into the system.
     */
    importDate?: Date;
    /** The group address. */
    address?: ActWebApiModelsAddressVariantQsmirv;
    /** The record manager. */
    recordManagerId?: string;
    customFields?: Record<string, Record<string, unknown>>;
    created?: Date;
    edited?: Date;
    editedBy?: string;
    recordManager?: string;
  };

  export class GroupsPutGroupFeb23D37Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GroupsPutGroupFeb23D37Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
