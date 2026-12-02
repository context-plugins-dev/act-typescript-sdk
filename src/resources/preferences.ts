import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsPreferencesCalendarColorPaletteSchema,
  type ActWebApiModelsPreferencesCalendarColorPalette,
} from "../models/act-web-api-models-preferences-calendar-color-palette.js";
import {
  actWebApiModelsPreferencesDuplicatesFieldSchema,
  type ActWebApiModelsPreferencesDuplicatesField,
} from "../models/act-web-api-models-preferences-duplicates-field.js";
import {
  actWebApiModelsPreferencesDuplicatesPreferencesSchema,
  type ActWebApiModelsPreferencesDuplicatesPreferences,
} from "../models/act-web-api-models-preferences-duplicates-preferences.js";
import {
  actWebApiModelsPreferencesNameAffixSettingSchema,
  type ActWebApiModelsPreferencesNameAffixSetting,
} from "../models/act-web-api-models-preferences-name-affix-setting.js";
import {
  actWebApiModelsPreferencesSalutationNamePreferencesSchema,
  type ActWebApiModelsPreferencesSalutationNamePreferences,
} from "../models/act-web-api-models-preferences-salutation-name-preferences.js";
import {
  actWebApiModelsPreferencesSalutationSettingSchema,
  type ActWebApiModelsPreferencesSalutationSetting,
} from "../models/act-web-api-models-preferences-salutation-setting.js";
import {
  actWebApiModelsPreferencesTaskPreferencesSchema,
  type ActWebApiModelsPreferencesTaskPreferences,
} from "../models/act-web-api-models-preferences-task-preferences.js";
import {
  actWebApiModelsUsersPreferenceSchema,
  type ActWebApiModelsUsersPreference,
} from "../models/act-web-api-models-users-preference.js";
import { clearingTasksSchema, type ClearingTasks } from "../models/clearing-tasks.js";
import {
  recordTypeActWebApiPreferencesApiSchema,
  type RecordTypeActWebApiPreferencesApi,
} from "../models/record-type-act-web-api-preferences-api.js";
import type { Servers } from "../servers.js";

export class Preferences {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing user
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Preferences.PreferencesDeletePreferencesDac20CcdError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesDeletePreferencesDac20Ccd(
    request: Preferences.PreferencesDeletePreferencesDac20CcdRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Preferences.PreferencesDeletePreferencesDac20CcdError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/preferences/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Preferences.PreferencesDeletePreferencesDac20CcdError,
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
   * @throws {@link Preferences.PreferencesGetColorPaletteCd5A7DacError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesGetColorPaletteCd5A7Dac(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsPreferencesCalendarColorPalette[],
    Preferences.PreferencesGetColorPaletteCd5A7DacError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/preferences/tasks/color-palette"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsPreferencesCalendarColorPaletteSchema)),
        },
        errorFactory: Preferences.PreferencesGetColorPaletteCd5A7DacError,
      },
      options,
    );
  }

  /**
   * Get salutation and name affixes settings
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Preferences.PreferencesGetContactSalutationPreferences2C8E9C92Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesGetContactSalutationPreferences2C8E9C92(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsPreferencesSalutationNamePreferences,
    Preferences.PreferencesGetContactSalutationPreferences2C8E9C92Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/preferences/contact/salutation-and-names"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsPreferencesSalutationNamePreferencesSchema },
        errorFactory: Preferences.PreferencesGetContactSalutationPreferences2C8E9C92Error,
      },
      options,
    );
  }

  /**
   * Get selected dup-checking options for selected record type
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Preferences.PreferencesGetContactsDuplicatesSettings35C0Db85Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesGetContactsDuplicatesSettings35C0Db85(
    request: Preferences.PreferencesGetContactsDuplicatesSettings35C0Db85Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsPreferencesDuplicatesPreferences,
    Preferences.PreferencesGetContactsDuplicatesSettings35C0Db85Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/preferences/duplicates-checking/{recordType}"),
        auth: noneAuth,
        pathParams: [
          { name: "recordType", value: request.recordType, schema: recordTypeActWebApiPreferencesApiSchema },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsPreferencesDuplicatesPreferencesSchema },
        errorFactory: Preferences.PreferencesGetContactsDuplicatesSettings35C0Db85Error,
      },
      options,
    );
  }

  /**
   * Get list of fields for selected record type
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Preferences.PreferencesGetDuplicateFieldsD08C6E56Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesGetDuplicateFieldsD08C6E56(
    request: Preferences.PreferencesGetDuplicateFieldsD08C6E56Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsPreferencesDuplicatesField[],
    Preferences.PreferencesGetDuplicateFieldsD08C6E56Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/preferences/duplicates-checking/{recordType}/fields"),
        auth: noneAuth,
        pathParams: [
          { name: "recordType", value: request.recordType, schema: recordTypeActWebApiPreferencesApiSchema },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsPreferencesDuplicatesFieldSchema)),
        },
        errorFactory: Preferences.PreferencesGetDuplicateFieldsD08C6E56Error,
      },
      options,
    );
  }

  /**
   * Get the current user's preferences
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Preferences.PreferencesGetPreferences1Be4A240Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesGetPreferences1Be4A240(
    request: Preferences.PreferencesGetPreferences1Be4A240Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersPreference, Preferences.PreferencesGetPreferences1Be4A240Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/preferences"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "search", value: request.search, schema: s.optional(s.array(s.string())) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersPreferenceSchema },
        errorFactory: Preferences.PreferencesGetPreferences1Be4A240Error,
      },
      options,
    );
  }

  /**
   * Get task preferences
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Preferences.PreferencesGetTasksPreferences0D5D4992Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesGetTasksPreferences0D5D4992(
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsPreferencesTaskPreferences,
    Preferences.PreferencesGetTasksPreferences0D5D4992Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/preferences/tasks"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsPreferencesTaskPreferencesSchema },
        errorFactory: Preferences.PreferencesGetTasksPreferences0D5D4992Error,
      },
      options,
    );
  }

  /**
   * Create or modify user preferences
   *
   * @returns OK
   *
   * @throws {@link Preferences.PreferencesPostPreferencesAc8Ae5E2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesPostPreferencesAc8Ae5E2(
    request: Preferences.PreferencesPostPreferencesAc8Ae5E2Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersPreference, Preferences.PreferencesPostPreferencesAc8Ae5E2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/preferences"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "value", value: request.value, schema: s.optional(s.record(s.string(), s.unknown())) },
            { name: "isAdmin", value: request.isAdmin, schema: s.optional(s.boolean()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersPreferenceSchema },
        errorFactory: Preferences.PreferencesPostPreferencesAc8Ae5E2Error,
      },
      options,
    );
  }

  /**
   * Update salutations and name affixes preferences
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Preferences.PreferencesPutContactSalutationPreferences610E1A3FError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesPutContactSalutationPreferences610E1A3F(
    request: Preferences.PreferencesPutContactSalutationPreferences610E1A3FRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsPreferencesSalutationNamePreferences,
    Preferences.PreferencesPutContactSalutationPreferences610E1A3FError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/preferences/contact/salutation-and-names"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "nameAffixSettings",
              value: request.nameAffixSettings,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsPreferencesNameAffixSettingSchema))),
            },
            {
              name: "salutationSettings",
              value: request.salutationSettings,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsPreferencesSalutationSettingSchema))),
            },
            { name: "autoShowDialog", value: request.autoShowDialog, schema: s.optional(s.boolean()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsPreferencesSalutationNamePreferencesSchema },
        errorFactory: Preferences.PreferencesPutContactSalutationPreferences610E1A3FError,
      },
      options,
    );
  }

  /**
   * Update or create indexes info for selected record type
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Preferences.PreferencesPutContactsDuplicatesSettings331Ae30FError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesPutContactsDuplicatesSettings331Ae30F(
    request: Preferences.PreferencesPutContactsDuplicatesSettings331Ae30FRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsPreferencesDuplicatesPreferences,
    Preferences.PreferencesPutContactsDuplicatesSettings331Ae30FError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/preferences/duplicates-checking/{recordType}"),
        auth: noneAuth,
        pathParams: [
          { name: "recordType", value: request.recordType, schema: recordTypeActWebApiPreferencesApiSchema },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "fields", value: request.fields, schema: s.optional(s.string()) }],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsPreferencesDuplicatesPreferencesSchema },
        errorFactory: Preferences.PreferencesPutContactsDuplicatesSettings331Ae30FError,
      },
      options,
    );
  }

  /**
   * Create or modify user preferences
   *
   * @returns OK
   *
   * @throws {@link Preferences.PreferencesPutPreferences6Dbb04E0Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesPutPreferences6Dbb04E0(
    request: Preferences.PreferencesPutPreferences6Dbb04E0Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersPreference, Preferences.PreferencesPutPreferences6Dbb04E0Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/preferences/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "value", value: request.value, schema: s.optional(s.record(s.string(), s.unknown())) },
            { name: "isAdmin", value: request.isAdmin, schema: s.optional(s.boolean()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsUsersPreferenceSchema },
        errorFactory: Preferences.PreferencesPutPreferences6Dbb04E0Error,
      },
      options,
    );
  }

  /**
   * Update task preferences
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Preferences.PreferencesPutTasksPreferences33Bb4F54Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  preferencesPutTasksPreferences33Bb4F54(
    request: Preferences.PreferencesPutTasksPreferences33Bb4F54Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsPreferencesTaskPreferences,
    Preferences.PreferencesPutTasksPreferences33Bb4F54Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/preferences/tasks"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "clearingTasks",
              value: request.clearingTasks,
              schema: s.optional(s.lazy(() => clearingTasksSchema)),
            },
            {
              name: "taskConflictChecking",
              value: request.taskConflictChecking,
              schema: s.optional(s.boolean()),
            },
            { name: "makeNewTaskPublic", value: request.makeNewTaskPublic, schema: s.optional(s.boolean()) },
            {
              name: "schedulingSeparateTasks",
              value: request.schedulingSeparateTasks,
              schema: s.optional(s.boolean()),
            },
            {
              name: "scheduleTaskForNewContact",
              value: request.scheduleTaskForNewContact,
              schema: s.optional(s.boolean()),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsPreferencesTaskPreferencesSchema },
        errorFactory: Preferences.PreferencesPutTasksPreferences33Bb4F54Error,
      },
      options,
    );
  }
}

export namespace Preferences {
  export type PreferencesDeletePreferencesDac20CcdRequest = {
    /** The unique identifier (id) for a given user preference. */
    id: string;
  };

  export class PreferencesDeletePreferencesDac20CcdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesDeletePreferencesDac20CcdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class PreferencesGetColorPaletteCd5A7DacError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesGetColorPaletteCd5A7DacError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class PreferencesGetContactSalutationPreferences2C8E9C92Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesGetContactSalutationPreferences2C8E9C92Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PreferencesGetContactsDuplicatesSettings35C0Db85Request = {
    /** Record type identifier (Contact|Company|Group). */
    recordType: RecordTypeActWebApiPreferencesApi;
  };

  export class PreferencesGetContactsDuplicatesSettings35C0Db85Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesGetContactsDuplicatesSettings35C0Db85Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PreferencesGetDuplicateFieldsD08C6E56Request = {
    /** Record type identifier (Contact|Company|Group). */
    recordType: RecordTypeActWebApiPreferencesApi;
  };

  export class PreferencesGetDuplicateFieldsD08C6E56Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesGetDuplicateFieldsD08C6E56Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PreferencesGetPreferences1Be4A240Request = {
    /** A comma delimited base64 string of preference keys. */
    search?: string[];
  };

  export class PreferencesGetPreferences1Be4A240Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesGetPreferences1Be4A240Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class PreferencesGetTasksPreferences0D5D4992Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesGetTasksPreferences0D5D4992Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PreferencesPostPreferencesAc8Ae5E2Request = {
    /** A base64 representation of the unique identifier (name). */
    id?: string;
    /** A unique identifier (key) for this preference. */
    name?: string;
    /** The preference setting. */
    value?: Record<string, unknown>;
    isAdmin?: boolean;
  };

  export class PreferencesPostPreferencesAc8Ae5E2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesPostPreferencesAc8Ae5E2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PreferencesPutContactSalutationPreferences610E1A3FRequest = {
    /** List of affix types and values. */
    nameAffixSettings?: ActWebApiModelsPreferencesNameAffixSetting[];
    /** List of salutation types. */
    salutationSettings?: ActWebApiModelsPreferencesSalutationSetting[];
    autoShowDialog?: boolean;
  };

  export class PreferencesPutContactSalutationPreferences610E1A3FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesPutContactSalutationPreferences610E1A3FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PreferencesPutContactsDuplicatesSettings331Ae30FRequest = {
    /** Record type identifier (Contact|Company|Group). */
    recordType: RecordTypeActWebApiPreferencesApi;
    /** List of selected indexes */
    fields?: string;
  };

  export class PreferencesPutContactsDuplicatesSettings331Ae30FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesPutContactsDuplicatesSettings331Ae30FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PreferencesPutPreferences6Dbb04E0Request = {
    idTemplate: string;
    /** A base64 representation of the unique identifier (name). */
    id?: string;
    /** A unique identifier (key) for this preference. */
    name?: string;
    /** The preference setting. */
    value?: Record<string, unknown>;
    isAdmin?: boolean;
  };

  export class PreferencesPutPreferences6Dbb04E0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesPutPreferences6Dbb04E0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type PreferencesPutTasksPreferences33Bb4F54Request = {
    /** When clearing tasks. */
    clearingTasks?: ClearingTasks;
    /** Activity conflict checking. */
    taskConflictChecking?: boolean;
    /** Make new activity public. */
    makeNewTaskPublic?: boolean;
    /** Schedule separate activities. */
    schedulingSeparateTasks?: boolean;
    /** Prompt to schedule an task for new contact. */
    scheduleTaskForNewContact?: boolean;
  };

  export class PreferencesPutTasksPreferences33Bb4F54Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PreferencesPutTasksPreferences33Bb4F54Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
