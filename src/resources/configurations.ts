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
  actWebApiModelsUsersOpportunityPipelineViewSettingsSchema,
  type ActWebApiModelsUsersOpportunityPipelineViewSettings,
} from "../models/act-web-api-models-users-opportunity-pipeline-view-settings.js";
import type { Servers } from "../servers.js";

export class Configurations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete current user's insight's analytic view definition data
   *
   * @returns OK
   *
   * @throws {@link
   * Configurations.ConfigurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34FError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34F(
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Configurations.ConfigurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34FError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/analytics/definitions/insight-views"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory:
          Configurations.ConfigurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34FError,
      },
      options,
    );
  }

  /**
   * Delete current user's insight's analytic view definition data
   *
   * @returns OK
   *
   * @throws {@link
   * Configurations.ConfigurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834EError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834E(
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Configurations.ConfigurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834EError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/analytics/definitions/myact-views"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory:
          Configurations.ConfigurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834EError,
      },
      options,
    );
  }

  /**
   * Get current user's insight analytic view definition data
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link
   * Configurations.ConfigurationsGetAnalyticConfigurationInsightViewDefinitions393BfeddError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsGetAnalyticConfigurationInsightViewDefinitions393Bfedd(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsConfigurationConfigurationDefinition,
    Configurations.ConfigurationsGetAnalyticConfigurationInsightViewDefinitions393BfeddError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/analytics/definitions/insight-views"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsConfigurationConfigurationDefinitionSchema },
        errorFactory:
          Configurations.ConfigurationsGetAnalyticConfigurationInsightViewDefinitions393BfeddError,
      },
      options,
    );
  }

  /**
   * Get current user's KPI analytic view definition data
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link
   * Configurations.ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7(
    request: Configurations.ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsConfigurationConfigurationDefinition,
    Configurations.ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/analytics/definitions/kpi-views/{name}"),
        auth: noneAuth,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsConfigurationConfigurationDefinitionSchema },
        errorFactory: Configurations.ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Error,
      },
      options,
    );
  }

  /**
   * Get current user's insight analytic view definition data
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link
   * Configurations.ConfigurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsConfigurationConfigurationDefinition,
    Configurations.ConfigurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/analytics/definitions/myact-views"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsConfigurationConfigurationDefinitionSchema },
        errorFactory: Configurations.ConfigurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9Error,
      },
      options,
    );
  }

  /**
   * Get current user's opportunity pipeline analytic view settings data
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link
   * Configurations.ConfigurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0Error}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsUsersOpportunityPipelineViewSettings,
    Configurations.ConfigurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/analytics/settings/opportunity-pipeline"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersOpportunityPipelineViewSettingsSchema },
        errorFactory:
          Configurations.ConfigurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0Error,
      },
      options,
    );
  }

  /**
   * Create/Update current user's insight analytic view definition data
   *
   * @returns OK
   *
   * @throws {@link
   * Configurations.ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Error} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485(
    request: Configurations.ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Configurations.ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/analytics/definitions/insight-views"),
        auth: noneAuth,
        pathParams: [],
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
        errorFactory:
          Configurations.ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Error,
      },
      options,
    );
  }

  /**
   * Create/Update current user's KPI analytic view definition data
   *
   * @returns OK
   *
   * @throws {@link
   * Configurations.ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8(
    request: Configurations.ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Request,
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Configurations.ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/analytics/definitions/kpi-views/{name}"),
        auth: noneAuth,
        pathParams: [{ name: "name", value: request.name, schema: s.string() }],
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
        errorFactory: Configurations.ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Error,
      },
      options,
    );
  }

  /**
   * Create/Update current user's 'MyAct' analytic view definition data
   *
   * @returns OK
   *
   * @throws {@link
   * Configurations.ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19Dc(
    request: Configurations.ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Configurations.ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/analytics/definitions/myact-views"),
        auth: noneAuth,
        pathParams: [],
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
        errorFactory: Configurations.ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcError,
      },
      options,
    );
  }

  /**
   * Create/Update current user's opportunity pipeline analytic view settings data
   *
   * @returns OK
   *
   * @throws {@link
   * Configurations.ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79AError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  configurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79A(
    request: Configurations.ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79ARequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Configurations.ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79AError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/analytics/settings/opportunity-pipeline"),
        auth: noneAuth,
        pathParams: [],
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
        errorFactory:
          Configurations.ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79AError,
      },
      options,
    );
  }
}

export namespace Configurations {
  export class ConfigurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34FError> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export class ConfigurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834EError> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export class ConfigurationsGetAnalyticConfigurationInsightViewDefinitions393BfeddError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsGetAnalyticConfigurationInsightViewDefinitions393BfeddError> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Request = {
    /** The kpi view container name. */
    name: string;
  };

  export class ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Error> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export class ConfigurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9Error> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export class ConfigurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0Error> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Request = {
    /** The unique identifier (id) for the user. */
    userId?: string;
    /** The configuration schema definitions file (XML|Json) */
    definition?: string;
  };

  export class ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Error> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Request = {
    /** The kpi container name */
    name: string;
    /** The unique identifier (id) for the user. */
    userId?: string;
    /** The configuration schema definitions file (XML|Json) */
    definition?: string;
  };

  export class ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Error> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcRequest = {
    /** The unique identifier (id) for the user. */
    userId?: string;
    /** The configuration schema definitions file (XML|Json) */
    definition?: string;
  };

  export class ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcError> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79ARequest = {
    /** The unique identifier (id) the user. */
    userId?: string;
    /** The configuration schema definitions file (XML|Json) */
    settingsDefinition?: string;
  };

  export class ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79AError> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }
}
