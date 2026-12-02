import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsConfigurationConfigurationDefinitionSchema,
  type ActWebApiModelsConfigurationConfigurationDefinition,
} from "../models/act-web-api-models-configuration-configuration-definition.js";
import {
  actWebApiModelsUsersAccessorSchema,
  type ActWebApiModelsUsersAccessor,
} from "../models/act-web-api-models-users-accessor.js";
import {
  actWebApiModelsUsersFeatureSchema,
  type ActWebApiModelsUsersFeature,
} from "../models/act-web-api-models-users-feature.js";
import {
  actWebApiModelsUsersOpportunityPipelineViewSettingsSchema,
  type ActWebApiModelsUsersOpportunityPipelineViewSettings,
} from "../models/act-web-api-models-users-opportunity-pipeline-view-settings.js";
import {
  actWebApiModelsUsersPermissionSchema,
  type ActWebApiModelsUsersPermission,
} from "../models/act-web-api-models-users-permission.js";
import {
  actWebApiModelsUsersUserInfoSchema,
  type ActWebApiModelsUsersUserInfo,
} from "../models/act-web-api-models-users-user-info.js";
import {
  statusActWebApiUsersApiSchema,
  type StatusActWebApiUsersApi,
} from "../models/status-act-web-api-users-api.js";
import type { Servers } from "../servers.js";

export class Users {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Deprecated (Please use Configurations: '/api/analytics/definitions/insight-views…
   *
   * @returns OK
   *
   * @throws {@link Users.UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  usersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07(
    request: Users.UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/users/analytics/configurations/view-definitions/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Error,
      },
      options,
    );
  }

  /**
   * Deprecated: Delete an existing user
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Users.UsersDeleteAndContact6643F4AaError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  usersDeleteAndContact6643F4Aa(
    request: Users.UsersDeleteAndContact6643F4AaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.UsersDeleteAndContact6643F4AaError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/users/{id}/contact-info"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.UsersDeleteAndContact6643F4AaError,
      },
      options,
    );
  }

  /**
   * Delete an existing user
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Users.UsersDelete3C7F08EdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersDelete3C7F08Ed(
    request: Users.UsersDelete3C7F08EdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.UsersDelete3C7F08EdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/users/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [
          { name: "reassignTo", value: request.reassignTo, schema: s.optional(s.string()) },
          { name: "removeContact", value: request.removeContact, schema: s.optional(s.boolean()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.UsersDelete3C7F08EdError,
      },
      options,
    );
  }

  /**
   * Get all accessors matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGetAccessors17298Fe5Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersGetAccessors17298Fe5(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersAccessor[], Users.UsersGetAccessors17298Fe5Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/accessors"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsUsersAccessorSchema)) },
        errorFactory: Users.UsersGetAccessors17298Fe5Error,
      },
      options,
    );
  }

  /**
   * Deprecated (Please use Configurations: '/api/analytics/definitions/insight-views…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGetAnalyticConfigurationViewDefinitions3800Da22Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  usersGetAnalyticConfigurationViewDefinitions3800Da22(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsConfigurationConfigurationDefinition,
    Users.UsersGetAnalyticConfigurationViewDefinitions3800Da22Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/users/analytics/configurations/view-definitions"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsConfigurationConfigurationDefinitionSchema },
        errorFactory: Users.UsersGetAnalyticConfigurationViewDefinitions3800Da22Error,
      },
      options,
    );
  }

  /**
   * Get a specific permission
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGetAvailablePermissions784083AfError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersGetAvailablePermissions784083Af(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersPermission, Users.UsersGetAvailablePermissions784083AfError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/users/permissions"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersPermissionSchema },
        errorFactory: Users.UsersGetAvailablePermissions784083AfError,
      },
      options,
    );
  }

  /**
   * Deprecated (Please use Configurations: '/api/analytics/settings/opportunity-pipe…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGetOpportunityPipelineViewSettingsC69F11A7Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  usersGetOpportunityPipelineViewSettingsC69F11A7(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsUsersOpportunityPipelineViewSettings,
    Users.UsersGetOpportunityPipelineViewSettingsC69F11A7Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/users/analytics/configurations/opportunity-pipeline"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersOpportunityPipelineViewSettingsSchema },
        errorFactory: Users.UsersGetOpportunityPipelineViewSettingsC69F11A7Error,
      },
      options,
    );
  }

  /**
   * Get a specific permission
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGetPermissionsB71A17B9Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersGetPermissionsB71A17B9(
    request: Users.UsersGetPermissionsB71A17B9Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersFeature, Users.UsersGetPermissionsB71A17B9Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/permissions/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersFeatureSchema },
        errorFactory: Users.UsersGetPermissionsB71A17B9Error,
      },
      options,
    );
  }

  /**
   * Gets all user's permissions
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGetPermissionsBb6D4D6BError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersGetPermissionsBb6D4D6B(
    request: Users.UsersGetPermissionsBb6D4D6BRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersFeature[], Users.UsersGetPermissionsBb6D4D6BError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/users/{userId}/permissions"),
        auth: noneAuth,
        pathParams: [{ name: "userId", value: request.userId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsUsersFeatureSchema)) },
        errorFactory: Users.UsersGetPermissionsBb6D4D6BError,
      },
      options,
    );
  }

  /**
   * Get all permissions
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGetPermissionsDd385B36Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersGetPermissionsDd385B36(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersFeature[], Users.UsersGetPermissionsDd385B36Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/permissions"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsUsersFeatureSchema)) },
        errorFactory: Users.UsersGetPermissionsDd385B36Error,
      },
      options,
    );
  }

  /**
   * Get a specific user permission
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGetPermissionsFae9Ef9CError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersGetPermissionsFae9Ef9C(
    request: Users.UsersGetPermissionsFae9Ef9CRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersFeature, Users.UsersGetPermissionsFae9Ef9CError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/users/{userId}/permissions/{id}"),
        auth: noneAuth,
        pathParams: [
          { name: "userId", value: request.userId, schema: s.string() },
          { name: "id", value: request.id, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersFeatureSchema },
        errorFactory: Users.UsersGetPermissionsFae9Ef9CError,
      },
      options,
    );
  }

  /**
   * Get a specific user
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGet8564C547Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersGet8564C547(
    request: Users.UsersGet8564C547Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersUserInfo, Users.UsersGet8564C547Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/users/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersUserInfoSchema },
        errorFactory: Users.UsersGet8564C547Error,
      },
      options,
    );
  }

  /**
   * Get all users
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Users.UsersGetBf8BffdaError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersGetBf8Bffda(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersUserInfo[], Users.UsersGetBf8BffdaError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/users"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsUsersUserInfoSchema)) },
        errorFactory: Users.UsersGetBf8BffdaError,
      },
      options,
    );
  }

  /**
   * Create a new user
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Users.UsersPost0F04839DError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersPost0F04839D(
    request: Users.UsersPost0F04839DRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersUserInfo, Users.UsersPost0F04839DError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/users"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "username", value: request.username, schema: s.optional(s.string()) },
            { name: "password", value: request.password, schema: s.optional(s.string()) },
            { name: "firstName", value: request.firstName, schema: s.optional(s.string()) },
            { name: "middleName", value: request.middleName, schema: s.optional(s.string()) },
            { name: "lastName", value: request.lastName, schema: s.optional(s.string()) },
            { name: "namePrefix", value: request.namePrefix, schema: s.optional(s.string()) },
            { name: "nameSuffix", value: request.nameSuffix, schema: s.optional(s.string()) },
            { name: "fullName", value: request.fullName, schema: s.optional(s.string()) },
            { name: "salutation", value: request.salutation, schema: s.optional(s.string()) },
            { name: "roleName", value: request.roleName, schema: s.optional(s.string()) },
            {
              name: "status",
              value: request.status,
              schema: s.optional(s.lazy(() => statusActWebApiUsersApiSchema)),
            },
            {
              name: "mustChangePassword",
              value: request.mustChangePassword,
              schema: s.optional(s.boolean()),
            },
            { name: "canChangePassword", value: request.canChangePassword, schema: s.optional(s.boolean()) },
            { name: "passwordExpires", value: request.passwordExpires, schema: s.optional(s.boolean()) },
            {
              name: "permissions",
              value: request.permissions,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsUsersPermissionSchema))),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersUserInfoSchema },
        errorFactory: Users.UsersPost0F04839DError,
      },
      options,
    );
  }

  /**
   * Convert an existing contact to a user
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Users.UsersPost3Cf6457EError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  usersPost3Cf6457E(
    request: Users.UsersPost3Cf6457ERequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersUserInfo, Users.UsersPost3Cf6457EError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/contacts/{id}/users"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "username", value: request.username, schema: s.optional(s.string()) },
            { name: "password", value: request.password, schema: s.optional(s.string()) },
            { name: "roleName", value: request.roleName, schema: s.optional(s.string()) },
            {
              name: "status",
              value: request.status,
              schema: s.optional(s.lazy(() => statusActWebApiUsersApiSchema)),
            },
            {
              name: "mustChangePassword",
              value: request.mustChangePassword,
              schema: s.optional(s.boolean()),
            },
            { name: "canChangePassword", value: request.canChangePassword, schema: s.optional(s.boolean()) },
            { name: "passwordExpires", value: request.passwordExpires, schema: s.optional(s.boolean()) },
            {
              name: "permissions",
              value: request.permissions,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsUsersPermissionSchema))),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersUserInfoSchema },
        errorFactory: Users.UsersPost3Cf6457EError,
      },
      options,
    );
  }

  /**
   * Deprecated (Please use Configurations: '/api/analytics/definitions/insight-views…
   *
   * @returns OK
   *
   * @throws {@link Users.UsersPutAnalyticConfigurationViewDefinitions676A59FaError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  usersPutAnalyticConfigurationViewDefinitions676A59Fa(
    request: Users.UsersPutAnalyticConfigurationViewDefinitions676A59FaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.UsersPutAnalyticConfigurationViewDefinitions676A59FaError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/users/analytics/configurations/view-definitions/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "userId", value: request.userId, schema: s.optional(s.string()) },
            { name: "definition", value: request.definition, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.UsersPutAnalyticConfigurationViewDefinitions676A59FaError,
      },
      options,
    );
  }

  /**
   * Deprecated (Please use Configurations: '/api/analytics/settings/opportunity-pipe…
   *
   * @returns OK
   *
   * @throws {@link Users.UsersPutOpportunityPipelineViewSettingsCb26E079Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  usersPutOpportunityPipelineViewSettingsCb26E079(
    request: Users.UsersPutOpportunityPipelineViewSettingsCb26E079Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.UsersPutOpportunityPipelineViewSettingsCb26E079Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default(
          "/api/users/analytics/configurations/opportunity-pipeline/{userId}",
        ),
        auth: noneAuth,
        pathParams: [{ name: "userId", value: request.userIdTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "userId", value: request.userId, schema: s.optional(s.string()) },
            { name: "settingsDefinition", value: request.settingsDefinition, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.UsersPutOpportunityPipelineViewSettingsCb26E079Error,
      },
      options,
    );
  }
}

export namespace Users {
  export type UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Request = {
    /** The unique identifier (id) for the current logged in user. */
    id: string;
  };

  export class UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersDeleteAndContact6643F4AaRequest = {
    /** The unique identifier (id) for a given user. */
    id: string;
  };

  export class UsersDeleteAndContact6643F4AaError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersDeleteAndContact6643F4AaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersDelete3C7F08EdRequest = {
    /** The unique identifier (id) for a given user. */
    id: string;
    /**
     * The unique identifier (id) for the user to reassign records to. If null, all records for this
     * user will be deleted.
     */
    reassignTo?: string;
    /** If true, the contact for this user will also be removed. */
    removeContact?: boolean;
  };

  export class UsersDelete3C7F08EdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersDelete3C7F08EdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class UsersGetAccessors17298Fe5Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UsersGetAccessors17298Fe5Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class UsersGetAnalyticConfigurationViewDefinitions3800Da22Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersGetAnalyticConfigurationViewDefinitions3800Da22Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class UsersGetAvailablePermissions784083AfError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UsersGetAvailablePermissions784083AfError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class UsersGetOpportunityPipelineViewSettingsC69F11A7Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersGetOpportunityPipelineViewSettingsC69F11A7Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersGetPermissionsB71A17B9Request = {
    /** Unique identifier for the user's permission. */
    id: string;
  };

  export class UsersGetPermissionsB71A17B9Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UsersGetPermissionsB71A17B9Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersGetPermissionsBb6D4D6BRequest = {
    userId: string;
  };

  export class UsersGetPermissionsBb6D4D6BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersGetPermissionsBb6D4D6BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class UsersGetPermissionsDd385B36Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UsersGetPermissionsDd385B36Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersGetPermissionsFae9Ef9CRequest = {
    userId: string;
    id: string;
  };

  export class UsersGetPermissionsFae9Ef9CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersGetPermissionsFae9Ef9CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersGet8564C547Request = {
    /** The unique identifier (id) for a given user. */
    id: string;
  };

  export class UsersGet8564C547Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersGet8564C547Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class UsersGetBf8BffdaError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersGetBf8BffdaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersPost0F04839DRequest = {
    /** A unique login id */
    username?: string;
    /** The password used to login */
    password?: string;
    /** Represents the first name of a contact name. */
    firstName?: string;
    /** Represents the middle name of a contact name. */
    middleName?: string;
    /** Represents the last name of a contact name. */
    lastName?: string;
    /** Represents the first name prefix of a contact name. */
    namePrefix?: string;
    /** Represents the suffix of a contact name. */
    nameSuffix?: string;
    /**
     * The first name, any middle names, and surname of a contact. This may also include name
     * prefixes and sufixes that are defined within Act!
     */
    fullName?: string;
    /** Represents the salutation of the contact name */
    salutation?: string;
    roleName?: string;
    status?: StatusActWebApiUsersApi;
    mustChangePassword?: boolean;
    canChangePassword?: boolean;
    passwordExpires?: boolean;
    permissions?: ActWebApiModelsUsersPermission[];
  };

  export class UsersPost0F04839DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersPost0F04839DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersPost3Cf6457ERequest = {
    /** The unique identifier (id) for the contact. */
    id: string;
    /** A unique login id */
    username?: string;
    /** The password used to login */
    password?: string;
    roleName?: string;
    status?: StatusActWebApiUsersApi;
    mustChangePassword?: boolean;
    canChangePassword?: boolean;
    passwordExpires?: boolean;
    permissions?: ActWebApiModelsUsersPermission[];
  };

  export class UsersPost3Cf6457EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersPost3Cf6457EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersPutAnalyticConfigurationViewDefinitions676A59FaRequest = {
    /** The unique identifier (id) for the current logged in user. */
    id: string;
    /** The unique identifier (id) for the user. */
    userId?: string;
    /** The configuration schema definitions file (XML|Json) */
    definition?: string;
  };

  export class UsersPutAnalyticConfigurationViewDefinitions676A59FaError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersPutAnalyticConfigurationViewDefinitions676A59FaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UsersPutOpportunityPipelineViewSettingsCb26E079Request = {
    /** The unique identifier (id) for the current logged in user. */
    userIdTemplate: string;
    /** The unique identifier (id) the user. */
    userId?: string;
    /** The configuration schema definitions file (XML|Json) */
    settingsDefinition?: string;
  };

  export class UsersPutOpportunityPipelineViewSettingsCb26E079Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UsersPutOpportunityPipelineViewSettingsCb26E079Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
