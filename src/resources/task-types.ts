import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema,
  type ActWebApiModelsMetaDataPicklistsDropDownPickListItem,
} from "../models/act-web-api-models-meta-data-picklists-drop-down-pick-list-item.js";
import {
  actWebApiModelsPreferencesTaskDefaultPreferencesSchema,
  type ActWebApiModelsPreferencesTaskDefaultPreferences,
} from "../models/act-web-api-models-preferences-task-default-preferences.js";
import {
  actWebApiModelsTaskTypesTaskTypeSchema,
  type ActWebApiModelsTaskTypesTaskType,
} from "../models/act-web-api-models-task-types-task-type.js";
import {
  actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema,
  type ActWebApiModelsTaskTypesTaskTypesHistoryType,
} from "../models/act-web-api-models-task-types-task-types-history-type.js";
import type { Servers } from "../servers.js";

export class TaskTypes {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing custom task type
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link TaskTypes.TaskTypesDeleteAa10E002Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  taskTypesDeleteAa10E002(
    request: TaskTypes.TaskTypesDeleteAa10E002Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, TaskTypes.TaskTypesDeleteAa10E002Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/task-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: TaskTypes.TaskTypesDeleteAa10E002Error,
      },
      options,
    );
  }

  /**
   * Get task type by identifier
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link TaskTypes.TaskTypesGetById82B0E217Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  taskTypesGetById82B0E217(
    request: TaskTypes.TaskTypesGetById82B0E217Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTaskTypesTaskType, TaskTypes.TaskTypesGetById82B0E217Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/task-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsTaskTypesTaskTypeSchema },
        errorFactory: TaskTypes.TaskTypesGetById82B0E217Error,
      },
      options,
    );
  }

  /**
   * Gets the regarding dropdown list by task type id
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link TaskTypes.TaskTypesGetRegardingDropdownList9668D3E9Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  taskTypesGetRegardingDropdownList9668D3E9(
    request: TaskTypes.TaskTypesGetRegardingDropdownList9668D3E9Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsMetaDataPicklistsDropDownPickListItem[],
    TaskTypes.TaskTypesGetRegardingDropdownList9668D3E9Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/task-types/{taskTypeId}/regarding-dropdown"),
        auth: noneAuth,
        pathParams: [{ name: "taskTypeId", value: request.taskTypeId, schema: s.int() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema)),
        },
        errorFactory: TaskTypes.TaskTypesGetRegardingDropdownList9668D3E9Error,
      },
      options,
    );
  }

  /**
   * Gets all task types
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link TaskTypes.TaskTypesGetCa70Dd31Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  taskTypesGetCa70Dd31(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTaskTypesTaskType[], TaskTypes.TaskTypesGetCa70Dd31Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/task-types"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsTaskTypesTaskTypeSchema)) },
        errorFactory: TaskTypes.TaskTypesGetCa70Dd31Error,
      },
      options,
    );
  }

  /**
   * Partially update for list of already created task types
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link TaskTypes.TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  taskTypesPatchUpdateBatchOfActivityTasksDe61Ffcd(
    request: TaskTypes.TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsTaskTypesTaskType[],
    TaskTypes.TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/task-types/batch"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.array(s.lazy(() => actWebApiModelsTaskTypesTaskTypeSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsTaskTypesTaskTypeSchema)) },
        errorFactory: TaskTypes.TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdError,
      },
      options,
    );
  }

  /**
   * Partially update an already existing custom task type
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link TaskTypes.TaskTypesPatchC3E0417BError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  taskTypesPatchC3E0417B(
    request: TaskTypes.TaskTypesPatchC3E0417BRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTaskTypesTaskType, TaskTypes.TaskTypesPatchC3E0417BError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/task-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.int()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "isActive", value: request.isActive, schema: s.optional(s.boolean()) },
            { name: "isCustom", value: request.isCustom, schema: s.optional(s.boolean()) },
            { name: "isDeletable", value: request.isDeletable, schema: s.optional(s.boolean()) },
            { name: "taskTypeGuid", value: request.taskTypeGuid, schema: s.optional(s.string()) },
            {
              name: "historyTypes",
              value: request.historyTypes,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema))),
            },
            {
              name: "defaultPreferences",
              value: request.defaultPreferences,
              schema: s.optional(s.lazy(() => actWebApiModelsPreferencesTaskDefaultPreferencesSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsTaskTypesTaskTypeSchema },
        errorFactory: TaskTypes.TaskTypesPatchC3E0417BError,
      },
      options,
    );
  }

  /**
   * Create a new custom task types
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link TaskTypes.TaskTypesPost49D8Fca6Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  taskTypesPost49D8Fca6(
    request: TaskTypes.TaskTypesPost49D8Fca6Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTaskTypesTaskType, TaskTypes.TaskTypesPost49D8Fca6Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/task-types"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.int()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "isActive", value: request.isActive, schema: s.optional(s.boolean()) },
            { name: "isCustom", value: request.isCustom, schema: s.optional(s.boolean()) },
            { name: "isDeletable", value: request.isDeletable, schema: s.optional(s.boolean()) },
            { name: "taskTypeGuid", value: request.taskTypeGuid, schema: s.optional(s.string()) },
            {
              name: "historyTypes",
              value: request.historyTypes,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema))),
            },
            {
              name: "defaultPreferences",
              value: request.defaultPreferences,
              schema: s.optional(s.lazy(() => actWebApiModelsPreferencesTaskDefaultPreferencesSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsTaskTypesTaskTypeSchema },
        errorFactory: TaskTypes.TaskTypesPost49D8Fca6Error,
      },
      options,
    );
  }

  /**
   * Update an already existing custom task type
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link TaskTypes.TaskTypesPut85Cd258CError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  taskTypesPut85Cd258C(
    request: TaskTypes.TaskTypesPut85Cd258CRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTaskTypesTaskType, TaskTypes.TaskTypesPut85Cd258CError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/task-types/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.int() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.int()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            { name: "isActive", value: request.isActive, schema: s.optional(s.boolean()) },
            { name: "isCustom", value: request.isCustom, schema: s.optional(s.boolean()) },
            { name: "isDeletable", value: request.isDeletable, schema: s.optional(s.boolean()) },
            { name: "taskTypeGuid", value: request.taskTypeGuid, schema: s.optional(s.string()) },
            {
              name: "historyTypes",
              value: request.historyTypes,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema))),
            },
            {
              name: "defaultPreferences",
              value: request.defaultPreferences,
              schema: s.optional(s.lazy(() => actWebApiModelsPreferencesTaskDefaultPreferencesSchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsTaskTypesTaskTypeSchema },
        errorFactory: TaskTypes.TaskTypesPut85Cd258CError,
      },
      options,
    );
  }
}

export namespace TaskTypes {
  export type TaskTypesDeleteAa10E002Request = {
    /** The unique identifier (id) for a given custom task type. */
    id: number;
  };

  export class TaskTypesDeleteAa10E002Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TaskTypesDeleteAa10E002Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TaskTypesGetById82B0E217Request = {
    /** The unique identifier (id) for a given task type. */
    id: number;
  };

  export class TaskTypesGetById82B0E217Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TaskTypesGetById82B0E217Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TaskTypesGetRegardingDropdownList9668D3E9Request = {
    taskTypeId: number;
  };

  export class TaskTypesGetRegardingDropdownList9668D3E9Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TaskTypesGetRegardingDropdownList9668D3E9Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class TaskTypesGetCa70Dd31Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TaskTypesGetCa70Dd31Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdRequest = {
    /** The list of custom task type. */
    body: ActWebApiModelsTaskTypesTaskType[];
  };

  export class TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TaskTypesPatchC3E0417BRequest = {
    /** The unique identifier (id) for a given custom task type. */
    idTemplate: number;
    id?: number;
    name?: string;
    description?: string;
    isActive?: boolean;
    isCustom?: boolean;
    /** Indicate that the task type can be deleted. */
    isDeletable?: boolean;
    taskTypeGuid?: string;
    historyTypes?: ActWebApiModelsTaskTypesTaskTypesHistoryType[];
    defaultPreferences?: ActWebApiModelsPreferencesTaskDefaultPreferences;
  };

  export class TaskTypesPatchC3E0417BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TaskTypesPatchC3E0417BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TaskTypesPost49D8Fca6Request = {
    id?: number;
    name?: string;
    description?: string;
    isActive?: boolean;
    isCustom?: boolean;
    /** Indicate that the task type can be deleted. */
    isDeletable?: boolean;
    taskTypeGuid?: string;
    historyTypes?: ActWebApiModelsTaskTypesTaskTypesHistoryType[];
    defaultPreferences?: ActWebApiModelsPreferencesTaskDefaultPreferences;
  };

  export class TaskTypesPost49D8Fca6Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TaskTypesPost49D8Fca6Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TaskTypesPut85Cd258CRequest = {
    /** The unique identifier (id) for a given custom task type. */
    idTemplate: number;
    id?: number;
    name?: string;
    description?: string;
    isActive?: boolean;
    isCustom?: boolean;
    /** Indicate that the task type can be deleted. */
    isDeletable?: boolean;
    taskTypeGuid?: string;
    historyTypes?: ActWebApiModelsTaskTypesTaskTypesHistoryType[];
    defaultPreferences?: ActWebApiModelsPreferencesTaskDefaultPreferences;
  };

  export class TaskTypesPut85Cd258CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TaskTypesPut85Cd258CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
