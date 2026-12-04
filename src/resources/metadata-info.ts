import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsMetaDataPicklistsDropDownListSchema,
  type ActWebApiModelsMetaDataPicklistsDropDownList,
} from "../models/act-web-api-models-meta-data-picklists-drop-down-list.js";
import {
  actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema,
  type ActWebApiModelsMetaDataPicklistsDropDownPickListItem,
} from "../models/act-web-api-models-meta-data-picklists-drop-down-pick-list-item.js";
import {
  actWebApiModelsMetaDataPicklistsPickListSchema,
  type ActWebApiModelsMetaDataPicklistsPickList,
} from "../models/act-web-api-models-meta-data-picklists-pick-list.js";
import {
  actWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdfSchema,
  type ActWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdf,
} from "../models/act-web-api-models-meta-data-schema-assign-picklist-variant-atrbdf.js";
import {
  actWebApiModelsMetaDataSchemaColumnSchema,
  type ActWebApiModelsMetaDataSchemaColumn,
} from "../models/act-web-api-models-meta-data-schema-column.js";
import {
  actWebApiModelsMetaDataSchemaEntitySchema,
  type ActWebApiModelsMetaDataSchemaEntity,
} from "../models/act-web-api-models-meta-data-schema-entity.js";
import {
  actWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkwSchema,
  type ActWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkw,
} from "../models/act-web-api-models-meta-data-schema-field-behavior-variant-qglvkw.js";
import {
  actWebApiModelsMetaDataSchemaNewColumnSchema,
  type ActWebApiModelsMetaDataSchemaNewColumn,
} from "../models/act-web-api-models-meta-data-schema-new-column.js";
import {
  actWebApiModelsMetaDataSchemaPickListInfoSchema,
  type ActWebApiModelsMetaDataSchemaPickListInfo,
} from "../models/act-web-api-models-meta-data-schema-pick-list-info.js";
import {
  actWebApiModelsMetaDataTypeCodesEnumTypesSchema,
  type ActWebApiModelsMetaDataTypeCodesEnumTypes,
} from "../models/act-web-api-models-meta-data-type-codes-enum-types.js";
import {
  typeActWebApiMetadataInfoApiSchema,
  type TypeActWebApiMetadataInfoApi,
} from "../models/type-act-web-api-metadata-info-api.js";
import { typeYesNoSchema, type TypeYesNo } from "../models/type-yes-no.js";
import type { Servers } from "../servers.js";

export class MetadataInfo {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing drop-down list
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link MetadataInfo.MetadataInfoDeleteDropDownList796D9B2DError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoDeleteDropDownList796D9B2D(
    request: MetadataInfo.MetadataInfoDeleteDropDownList796D9B2DRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MetadataInfo.MetadataInfoDeleteDropDownList796D9B2DError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/metadata/drop-down/lists/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MetadataInfo.MetadataInfoDeleteDropDownList796D9B2DError,
      },
      options,
    );
  }

  /**
   * Delete an existing field
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link MetadataInfo.MetadataInfoDeleteField96Acdbd0Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoDeleteField96Acdbd0(
    request: MetadataInfo.MetadataInfoDeleteField96Acdbd0Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MetadataInfo.MetadataInfoDeleteField96Acdbd0Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/metadata/{recordType}/fields/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "recordType", value: request.recordType, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MetadataInfo.MetadataInfoDeleteField96Acdbd0Error,
      },
      options,
    );
  }

  /**
   * Delete an existing custom table (custom entity), including any parent-link…
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link MetadataInfo.MetadataInfoDeleteTable98A5268EError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoDeleteTable98A5268E(
    request: MetadataInfo.MetadataInfoDeleteTable98A5268ERequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, MetadataInfo.MetadataInfoDeleteTable98A5268EError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/metadata/entities/{recordType}"),
        auth: noneAuth,
        pathParams: [{ name: "recordType", value: request.recordType, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: MetadataInfo.MetadataInfoDeleteTable98A5268EError,
      },
      options,
    );
  }

  /**
   * Get all available defined field data types for each Act! record type
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetAllowedDataTypesC0Bd5F64Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetAllowedDataTypesC0Bd5F64(
    request: MetadataInfo.MetadataInfoGetAllowedDataTypesC0Bd5F64Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataTypeCodesEnumTypes[],
    MetadataInfo.MetadataInfoGetAllowedDataTypesC0Bd5F64Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/datatypes"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "recordType", value: request.recordType, schema: s.optional(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMetaDataTypeCodesEnumTypesSchema)),
        },
        errorFactory: MetadataInfo.MetadataInfoGetAllowedDataTypesC0Bd5F64Error,
      },
      options,
    );
  }

  /**
   * Refresh metadata cache
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetCacheRefresh2B36A257Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetCacheRefresh2B36A257(
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataInfo.MetadataInfoGetCacheRefresh2B36A257Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/cache-refresh"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataInfo.MetadataInfoGetCacheRefresh2B36A257Error,
      },
      options,
    );
  }

  /**
   * Get specific drop-down list
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetDropDownListE02B587DError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetDropDownListE02B587D(
    request: MetadataInfo.MetadataInfoGetDropDownListE02B587DRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataPicklistsDropDownList,
    MetadataInfo.MetadataInfoGetDropDownListE02B587DError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/drop-down/lists/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataPicklistsDropDownListSchema },
        errorFactory: MetadataInfo.MetadataInfoGetDropDownListE02B587DError,
      },
      options,
    );
  }

  /**
   * Get all drop-down list matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetDropDownLists1C3E17D1Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetDropDownLists1C3E17D1(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataPicklistsDropDownList[],
    MetadataInfo.MetadataInfoGetDropDownLists1C3E17D1Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/drop-down/lists"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMetaDataPicklistsDropDownListSchema)),
        },
        errorFactory: MetadataInfo.MetadataInfoGetDropDownLists1C3E17D1Error,
      },
      options,
    );
  }

  /**
   * Gets a specific drop-down pick list item
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetDropDownPickListItemC1E8E2A4Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetDropDownPickListItemC1E8E2A4(
    request: MetadataInfo.MetadataInfoGetDropDownPickListItemC1E8E2A4Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataPicklistsDropDownPickListItem,
    MetadataInfo.MetadataInfoGetDropDownPickListItemC1E8E2A4Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/drop-down/lists/{list}/items/{item}"),
        auth: noneAuth,
        pathParams: [
          { name: "list", value: request.list, schema: s.string() },
          { name: "item", value: request.item, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema },
        errorFactory: MetadataInfo.MetadataInfoGetDropDownPickListItemC1E8E2A4Error,
      },
      options,
    );
  }

  /**
   * Gets all drop-down pick list item(s)
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetDropDownPickListItems452A074FError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetDropDownPickListItems452A074F(
    request: MetadataInfo.MetadataInfoGetDropDownPickListItems452A074FRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataPicklistsDropDownPickListItem[],
    MetadataInfo.MetadataInfoGetDropDownPickListItems452A074FError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/drop-down/lists/{list}/items"),
        auth: noneAuth,
        pathParams: [{ name: "list", value: request.list, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema)),
        },
        errorFactory: MetadataInfo.MetadataInfoGetDropDownPickListItems452A074FError,
      },
      options,
    );
  }

  /**
   * Get all entity matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetEntities76Edef77Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetEntities76Edef77(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsMetaDataSchemaColumn[], MetadataInfo.MetadataInfoGetEntities76Edef77Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/entities"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsMetaDataSchemaColumnSchema)) },
        errorFactory: MetadataInfo.MetadataInfoGetEntities76Edef77Error,
      },
      options,
    );
  }

  /**
   * Get a specific field
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetField43A47Ef1Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetField43A47Ef1(
    request: MetadataInfo.MetadataInfoGetField43A47Ef1Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsMetaDataSchemaColumn, MetadataInfo.MetadataInfoGetField43A47Ef1Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/{recordType}/fields/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "recordType", value: request.recordType, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataSchemaColumnSchema },
        errorFactory: MetadataInfo.MetadataInfoGetField43A47Ef1Error,
      },
      options,
    );
  }

  /**
   * Get all fields matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetField76332063Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetField76332063(
    request: MetadataInfo.MetadataInfoGetField76332063Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsMetaDataSchemaColumn, MetadataInfo.MetadataInfoGetField76332063Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/fields"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "showAll", value: request.showAll, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataSchemaColumnSchema },
        errorFactory: MetadataInfo.MetadataInfoGetField76332063Error,
      },
      options,
    );
  }

  /**
   * Get a specific field
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetField92E2951AError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetField92E2951A(
    request: MetadataInfo.MetadataInfoGetField92E2951ARequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsMetaDataSchemaColumn, MetadataInfo.MetadataInfoGetField92E2951AError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/fields/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataSchemaColumnSchema },
        errorFactory: MetadataInfo.MetadataInfoGetField92E2951AError,
      },
      options,
    );
  }

  /**
   * Get all fields matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetFields387Ca408Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetFields387Ca408(
    request: MetadataInfo.MetadataInfoGetFields387Ca408Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsMetaDataSchemaColumn[], MetadataInfo.MetadataInfoGetFields387Ca408Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/{recordType}/fields"),
        auth: noneAuth,
        pathParams: [{ name: "recordType", value: request.recordType, schema: s.string() }],
        query: [{ name: "showAll", value: request.showAll, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsMetaDataSchemaColumnSchema)) },
        errorFactory: MetadataInfo.MetadataInfoGetFields387Ca408Error,
      },
      options,
    );
  }

  /**
   * Get specific pick list
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetPicklist0Eaac225Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetPicklist0Eaac225(
    request: MetadataInfo.MetadataInfoGetPicklist0Eaac225Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsMetaDataPicklistsPickList, MetadataInfo.MetadataInfoGetPicklist0Eaac225Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/{recordType}/picklists/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "recordType", value: request.recordType, schema: s.string() },
        ],
        query: [{ name: "showAll", value: request.showAll, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataPicklistsPickListSchema },
        errorFactory: MetadataInfo.MetadataInfoGetPicklist0Eaac225Error,
      },
      options,
    );
  }

  /**
   * Get all pick list matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoGetPicklists8295Bdc6Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoGetPicklists8295Bdc6(
    request: MetadataInfo.MetadataInfoGetPicklists8295Bdc6Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataPicklistsPickList[],
    MetadataInfo.MetadataInfoGetPicklists8295Bdc6Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/metadata/{recordType}/picklists"),
        auth: noneAuth,
        pathParams: [{ name: "recordType", value: request.recordType, schema: s.string() }],
        query: [{ name: "showAll", value: request.showAll, schema: s.optional(s.boolean()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMetaDataPicklistsPickListSchema)),
        },
        errorFactory: MetadataInfo.MetadataInfoGetPicklists8295Bdc6Error,
      },
      options,
    );
  }

  /**
   * Refresh metadata cache
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link MetadataInfo.MetadataInfoPostCacheRefreshD813A0E2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoPostCacheRefreshD813A0E2(
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataInfo.MetadataInfoPostCacheRefreshD813A0E2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/cache-refresh"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataInfo.MetadataInfoPostCacheRefreshD813A0E2Error,
      },
      options,
    );
  }

  /**
   * Create a new drop-down list
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link MetadataInfo.MetadataInfoPostDropDownList15B36751Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoPostDropDownList15B36751(
    request: MetadataInfo.MetadataInfoPostDropDownList15B36751Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataPicklistsDropDownList,
    MetadataInfo.MetadataInfoPostDropDownList15B36751Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/metadata/drop-down/lists"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "name", value: request.name, schema: s.string() },
            { name: "type", value: request.type, schema: typeActWebApiMetadataInfoApiSchema },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "isEditable", value: request.isEditable, schema: s.optional(s.boolean()) },
            { name: "isAutoInsert", value: request.isAutoInsert, schema: s.optional(s.boolean()) },
            {
              name: "items",
              value: request.items,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema)),
              ),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataPicklistsDropDownListSchema },
        errorFactory: MetadataInfo.MetadataInfoPostDropDownList15B36751Error,
      },
      options,
    );
  }

  /**
   * Create a new field
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link MetadataInfo.MetadataInfoPostFieldAd1Fa9C5Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoPostFieldAd1Fa9C5(
    request: MetadataInfo.MetadataInfoPostFieldAd1Fa9C5Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsMetaDataSchemaNewColumn, MetadataInfo.MetadataInfoPostFieldAd1Fa9C5Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/metadata/{recordType}/fields"),
        auth: noneAuth,
        pathParams: [{ name: "recordType", value: request.recordType, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "name", value: request.name, schema: s.string() },
            { name: "type", value: request.type, schema: typeYesNoSchema },
            { name: "length", value: request.length, schema: s.optional(s.int()) },
            { name: "precision", value: request.precision, schema: s.optional(s.int()) },
            { name: "scale", value: request.scale, schema: s.optional(s.int()) },
            { name: "defaultValue", value: request.defaultValue, schema: s.optional(s.string()) },
            { name: "fieldFormat", value: request.fieldFormat, schema: s.optional(s.string()) },
            { name: "isPrimary", value: request.isPrimary, schema: s.optional(s.boolean()) },
            { name: "isAllowBlank", value: request.isAllowBlank, schema: s.optional(s.boolean()) },
            { name: "isTracked", value: request.isTracked, schema: s.optional(s.boolean()) },
            { name: "changeEvent", value: request.changeEvent, schema: s.optional(s.string()) },
            { name: "enterEvent", value: request.enterEvent, schema: s.optional(s.string()) },
            { name: "leaveEvent", value: request.leaveEvent, schema: s.optional(s.string()) },
            {
              name: "picklist",
              value: request.picklist,
              schema: s.optional(
                s.lazy(() => actWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdfSchema),
              ),
            },
            {
              name: "calculated",
              value: request.calculated,
              schema: s.optional(s.lazy(() => actWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkwSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataSchemaNewColumnSchema },
        errorFactory: MetadataInfo.MetadataInfoPostFieldAd1Fa9C5Error,
      },
      options,
    );
  }

  /**
   * Create a new custom table (custom entity), optionally linked to parent entities
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link MetadataInfo.MetadataInfoPostTable6Abdbd3AError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoPostTable6Abdbd3A(
    request: MetadataInfo.MetadataInfoPostTable6Abdbd3ARequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsMetaDataSchemaEntity, MetadataInfo.MetadataInfoPostTable6Abdbd3AError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/metadata/entities"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "name", value: request.name, schema: s.string() },
            { name: "displayName", value: request.displayName, schema: s.string() },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "isDefineField", value: request.isDefineField, schema: s.optional(s.boolean()) },
            {
              name: "parentEntities",
              value: request.parentEntities,
              schema: s.optional(s.array(s.string())),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataSchemaEntitySchema },
        errorFactory: MetadataInfo.MetadataInfoPostTable6Abdbd3AError,
      },
      options,
    );
  }

  /**
   * Update an already existing drop-down list
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoPutDropDownList235230B0Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoPutDropDownList235230B0(
    request: MetadataInfo.MetadataInfoPutDropDownList235230B0Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataPicklistsDropDownList,
    MetadataInfo.MetadataInfoPutDropDownList235230B0Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/metadata/drop-down/lists/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "type", value: request.type, schema: s.optional(s.string()) },
            { name: "isEditable", value: request.isEditable, schema: s.optional(s.boolean()) },
            { name: "isAutoInsert", value: request.isAutoInsert, schema: s.optional(s.boolean()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            {
              name: "items",
              value: request.items,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema)),
              ),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataPicklistsDropDownListSchema },
        errorFactory: MetadataInfo.MetadataInfoPutDropDownList235230B0Error,
      },
      options,
    );
  }

  /**
   * Update an already existing field
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link MetadataInfo.MetadataInfoPutFieldE8Fc57AbError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  metadataInfoPutFieldE8Fc57Ab(
    request: MetadataInfo.MetadataInfoPutFieldE8Fc57AbRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsMetaDataSchemaColumn, MetadataInfo.MetadataInfoPutFieldE8Fc57AbError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/metadata/{recordType}/fields/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "id", value: request.idTemplate, schema: s.string() },
          { name: "recordType", value: request.recordTypeTemplate, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "columnName", value: request.columnName, schema: s.optional(s.string()) },
            { name: "recordType", value: request.recordType, schema: s.optional(s.string()) },
            { name: "aliasName", value: request.aliasName, schema: s.optional(s.string()) },
            { name: "columnType", value: request.columnType, schema: s.optional(s.string()) },
            { name: "displayName", value: request.displayName, schema: s.optional(s.string()) },
            { name: "tableName", value: request.tableName, schema: s.optional(s.string()) },
            { name: "type", value: request.type, schema: s.optional(s.string()) },
            { name: "dataType", value: request.dataType, schema: s.optional(s.string()) },
            { name: "virtualId", value: request.virtualId, schema: s.optional(s.string()) },
            { name: "virtualType", value: request.virtualType, schema: s.optional(s.string()) },
            { name: "virtualObject", value: request.virtualObject, schema: s.optional(s.string()) },
            { name: "virtualField", value: request.virtualField, schema: s.optional(s.string()) },
            { name: "length", value: request.length, schema: s.optional(s.int()) },
            { name: "minimumLength", value: request.minimumLength, schema: s.optional(s.int()) },
            { name: "precision", value: request.precision, schema: s.optional(s.int()) },
            { name: "scale", value: request.scale, schema: s.optional(s.int()) },
            { name: "minValue", value: request.minValue, schema: s.optional(s.string()) },
            { name: "maxValue", value: request.maxValue, schema: s.optional(s.string()) },
            { name: "defaultValue", value: request.defaultValue, schema: s.optional(s.string()) },
            { name: "fieldFormat", value: request.fieldFormat, schema: s.optional(s.string()) },
            { name: "formula", value: request.formula, schema: s.optional(s.string()) },
            { name: "calcDisplay", value: request.calcDisplay, schema: s.optional(s.string()) },
            { name: "isAllowBlank", value: request.isAllowBlank, schema: s.optional(s.boolean()) },
            { name: "isCustom", value: request.isCustom, schema: s.optional(s.boolean()) },
            { name: "isDefinedField", value: request.isDefinedField, schema: s.optional(s.boolean()) },
            { name: "isDisplayed", value: request.isDisplayed, schema: s.optional(s.boolean()) },
            { name: "isNullable", value: request.isNullable, schema: s.optional(s.boolean()) },
            { name: "isPrimary", value: request.isPrimary, schema: s.optional(s.boolean()) },
            { name: "isProtected", value: request.isProtected, schema: s.optional(s.boolean()) },
            { name: "isReadOnly", value: request.isReadOnly, schema: s.optional(s.boolean()) },
            { name: "isTracked", value: request.isTracked, schema: s.optional(s.boolean()) },
            { name: "isVirtual", value: request.isVirtual, schema: s.optional(s.boolean()) },
            { name: "createDate", value: request.createDate, schema: s.optional(s.dateTime()) },
            { name: "editDate", value: request.editDate, schema: s.optional(s.dateTime()) },
            { name: "changeEvent", value: request.changeEvent, schema: s.optional(s.string()) },
            { name: "enterEvent", value: request.enterEvent, schema: s.optional(s.string()) },
            { name: "leaveEvent", value: request.leaveEvent, schema: s.optional(s.string()) },
            {
              name: "picklist",
              value: request.picklist,
              schema: s.optional(s.lazy(() => actWebApiModelsMetaDataSchemaPickListInfoSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsMetaDataSchemaColumnSchema },
        errorFactory: MetadataInfo.MetadataInfoPutFieldE8Fc57AbError,
      },
      options,
    );
  }
}

export namespace MetadataInfo {
  export type MetadataInfoDeleteDropDownList796D9B2DRequest = {
    /** The unique identifier (id) for a given drop-down list. */
    id: string;
  };

  export class MetadataInfoDeleteDropDownList796D9B2DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoDeleteDropDownList796D9B2DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoDeleteField96Acdbd0Request = {
    /**
     * Specifies the core mutable record types within the ACT! application (Company, Contact, Group,
     * Opportunity, Product or any custom entity name).
     */
    recordType: string;
    /** The unique identifier (id) for a given drop-down list. */
    id: string;
  };

  export class MetadataInfoDeleteField96Acdbd0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoDeleteField96Acdbd0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoDeleteTable98A5268ERequest = {
    /** The name of the custom entity to delete. */
    recordType: string;
  };

  export class MetadataInfoDeleteTable98A5268EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoDeleteTable98A5268EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetAllowedDataTypesC0Bd5F64Request = {
    /**
     * Specifies the core mutable record types within the ACT! application (Company, Contact, Group,
     * Opportunity, Product or any custom entity name).
     */
    recordType?: string;
  };

  export class MetadataInfoGetAllowedDataTypesC0Bd5F64Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetAllowedDataTypesC0Bd5F64Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class MetadataInfoGetCacheRefresh2B36A257Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetCacheRefresh2B36A257Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetDropDownListE02B587DRequest = {
    /** A unique identifier for a field. */
    id: string;
  };

  export class MetadataInfoGetDropDownListE02B587DError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetDropDownListE02B587DError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class MetadataInfoGetDropDownLists1C3E17D1Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetDropDownLists1C3E17D1Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetDropDownPickListItemC1E8E2A4Request = {
    /** The unique identifier (id) for a given PickList. */
    list: string;
    /** The unique identifier (id) for a given item within a PickList. */
    item: string;
  };

  export class MetadataInfoGetDropDownPickListItemC1E8E2A4Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetDropDownPickListItemC1E8E2A4Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetDropDownPickListItems452A074FRequest = {
    /** The unique identifier (id) for a given PickList. */
    list: string;
  };

  export class MetadataInfoGetDropDownPickListItems452A074FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetDropDownPickListItems452A074FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class MetadataInfoGetEntities76Edef77Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetEntities76Edef77Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetField43A47Ef1Request = {
    /**
     * Specifies the core mutable record types within the ACT! application (Company, Contact, Group,
     * Opportunity, Product or any custom entity name).
     */
    recordType: string;
    /** A unique identifier for a field. */
    id: string;
  };

  export class MetadataInfoGetField43A47Ef1Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetField43A47Ef1Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetField76332063Request = {
    /** This defines if it only shows customizable (false) metadata or visible (true) metadata */
    showAll?: boolean;
  };

  export class MetadataInfoGetField76332063Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetField76332063Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetField92E2951ARequest = {
    /** A unique identifier for a field. */
    id: string;
  };

  export class MetadataInfoGetField92E2951AError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetField92E2951AError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetFields387Ca408Request = {
    /**
     * Specifies the core mutable record types within the ACT! application (Company, Contact, Group,
     * Opportunity, Product or any custom entity name).
     */
    recordType: string;
    /** This defines if it only shows customizable (false) metadata or visible (true) metadata */
    showAll?: boolean;
  };

  export class MetadataInfoGetFields387Ca408Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetFields387Ca408Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetPicklist0Eaac225Request = {
    /** A unique identifier for a field. */
    id: string;
    /**
     * Specifies the core mutable types within the ACT! application (Company, Contact, Group,
     * Opportunity, Product or any custom entity name).
     */
    recordType: string;
    /** This defines if it only shows customizable (false) metadata or visible (true) metadata */
    showAll?: boolean;
  };

  export class MetadataInfoGetPicklist0Eaac225Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetPicklist0Eaac225Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoGetPicklists8295Bdc6Request = {
    /**
     * Specifies the core mutable types within the ACT! application (Company, Contact, Group,
     * Opportunity, Product or any custom entity name).
     */
    recordType: string;
    /** This defines if it only shows customizable (false) metadata or visible (true) metadata */
    showAll?: boolean;
  };

  export class MetadataInfoGetPicklists8295Bdc6Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoGetPicklists8295Bdc6Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class MetadataInfoPostCacheRefreshD813A0E2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoPostCacheRefreshD813A0E2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoPostDropDownList15B36751Request = {
    /** Gets or sets the name of the PickList. */
    name: string;
    /** The picklist data type. */
    type: TypeActWebApiMetadataInfoApi;
    /** Gets or sets the description of the PickList. */
    description?: string;
    /** Defines if the picklist is editable. */
    isEditable?: boolean;
    /** Defines if the picklist can create new items. */
    isAutoInsert?: boolean;
    /** Picklist Items */
    items?: ActWebApiModelsMetaDataPicklistsDropDownPickListItem[];
  };

  export class MetadataInfoPostDropDownList15B36751Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoPostDropDownList15B36751Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoPostFieldAd1Fa9C5Request = {
    /**
     * Specifies the core mutable record types within the ACT! application (Company, Contact, Group,
     * Opportunity, Product or any custom entity name).
     */
    recordType: string;
    /** The database column alias or display name. */
    name: string;
    /** The Act! field data type. */
    type: TypeYesNo;
    /** The size of the data type */
    length?: number;
    /** Precision is the number of digits in a number */
    precision?: number;
    /** Scale is the number of digits to the right of the decimal point in a number */
    scale?: number;
    /** The default value of the field if nothing is provided. */
    defaultValue?: string;
    /** Defines a specific format for this field. */
    fieldFormat?: string;
    /** Primary fields are copied when duplicating the record. */
    isPrimary?: boolean;
    /** Indicates that this field will be a required field or not */
    isAllowBlank?: boolean;
    /** Indicates that this field will track changes */
    isTracked?: boolean;
    /** Sets up a change event trigger. */
    changeEvent?: string;
    /** Sets up a change event trigger. */
    enterEvent?: string;
    /** Sets up a change event trigger. */
    leaveEvent?: string;
    /** Provides a drop-down list of the items avaiable for this column */
    picklist?: ActWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdf;
    /** Calculated Field */
    calculated?: ActWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkw;
  };

  export class MetadataInfoPostFieldAd1Fa9C5Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoPostFieldAd1Fa9C5Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoPostTable6Abdbd3ARequest = {
    /**
     * The technical name of the custom table. Becomes the physical table CUST_&lt;NAME&gt; and
     * primary key &lt;NAME&gt;ID (normalized to upper case). Letters, digits, and underscores only;
     * must begin with a letter or underscore. Maximum 27 characters (the framework prepends a
     * 5-character "CUST_" prefix).
     */
    name: string;
    /**
     * The user-facing display name of the custom table (the APC tab label). Stored verbatim.
     * Maximum 32 characters.
     */
    displayName: string;
    /** An optional description of the custom table. Maximum 128 characters. */
    description?: string;
    /** Indicates whether the custom table is visible in the Define Fields UI. */
    isDefineField?: boolean;
    /**
     * Optional parent entities to link this custom table to: Contacts, Groups, Companies,
     * Opportunities. When empty, a standalone top-level custom table is created; otherwise a
     * sub-entity is created with a many-to-many junction table to each named parent.
     */
    parentEntities?: string[];
  };

  export const metadataInfoPostTable6Abdbd3ARequestSchema: Schema<MetadataInfoPostTable6Abdbd3ARequest> =
    s.lazySchema(() =>
      s.object<MetadataInfoPostTable6Abdbd3ARequest>({
        name: s.string().check(s.minLength(0), s.maxLength(27), s.pattern("^[A-Za-z_][A-Za-z0-9_]*$")),
        displayName: s.string().check(s.minLength(0), s.maxLength(32), s.pattern("^.*\\S.*$")),
        description: s.optional(s.string().check(s.minLength(0), s.maxLength(128))),
        isDefineField: s.optional(s.boolean()),
        parentEntities: s.optional(s.array(s.string())),
      }),
    );

  export class MetadataInfoPostTable6Abdbd3AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoPostTable6Abdbd3AError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoPutDropDownList235230B0Request = {
    /** The unique identifier (id) for a given drop-down list. */
    idTemplate: string;
    /** Gets the unique identifier of the PickList object. */
    id?: string;
    /** Gets or sets the name of the PickList. */
    name?: string;
    /** Gets or sets the name of the PickList. */
    type?: string;
    /** Indicates that the drop-down will allow editing. */
    isEditable?: boolean;
    /** Indicates that the drop-down will allow multiple item selection. */
    isAutoInsert?: boolean;
    /** Gets or sets the description of the PickList. */
    description?: string;
    /** Gets the creation date of the PickList object. */
    created?: Date;
    /** Gets the edit date of the PickList object. */
    edited?: Date;
    /** List of drop-down list items that are associated to this drop-down list. */
    items?: ActWebApiModelsMetaDataPicklistsDropDownPickListItem[];
  };

  export class MetadataInfoPutDropDownList235230B0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoPutDropDownList235230B0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type MetadataInfoPutFieldE8Fc57AbRequest = {
    /** The unique identifier (id) for a given field. */
    idTemplate: string;
    recordTypeTemplate: string;
    id?: string;
    name?: string;
    columnName?: string;
    recordType?: string;
    aliasName?: string;
    columnType?: string;
    displayName?: string;
    tableName?: string;
    type?: string;
    dataType?: string;
    virtualId?: string;
    virtualType?: string;
    virtualObject?: string;
    virtualField?: string;
    length?: number;
    minimumLength?: number;
    precision?: number;
    scale?: number;
    minValue?: string;
    maxValue?: string;
    defaultValue?: string;
    fieldFormat?: string;
    /** Gets the database calculated field expression for the column. */
    formula?: string;
    /** Gets the database calculated field expression for the column. */
    calcDisplay?: string;
    isAllowBlank?: boolean;
    isCustom?: boolean;
    isDefinedField?: boolean;
    isDisplayed?: boolean;
    isNullable?: boolean;
    isPrimary?: boolean;
    isProtected?: boolean;
    /** Indicates this field to be readonly */
    isReadOnly?: boolean;
    isTracked?: boolean;
    isVirtual?: boolean;
    createDate?: Date;
    editDate?: Date;
    changeEvent?: string;
    enterEvent?: string;
    leaveEvent?: string;
    picklist?: ActWebApiModelsMetaDataSchemaPickListInfo;
  };

  export class MetadataInfoPutFieldE8Fc57AbError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<MetadataInfoPutFieldE8Fc57AbError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
