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
  actWebApiModelsDatabaseDatabaseBackupInfoSchema,
  type ActWebApiModelsDatabaseDatabaseBackupInfo,
} from "../models/act-web-api-models-database-database-backup-info.js";
import {
  actWebApiModelsDatabaseDatabaseBackupUserSchema,
  type ActWebApiModelsDatabaseDatabaseBackupUser,
} from "../models/act-web-api-models-database-database-backup-user.js";
import {
  actWebApiModelsDatabaseLockResultSchema,
  type ActWebApiModelsDatabaseLockResult,
} from "../models/act-web-api-models-database-lock-result.js";
import { reasonSchema, type Reason } from "../models/reason.js";
import type { Servers } from "../servers.js";

export class Database {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing database backup file
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Database.DatabaseDeleteDatabaseBackup13928FfbError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databaseDeleteDatabaseBackup13928Ffb(
    request: Database.DatabaseDeleteDatabaseBackup13928FfbRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Database.DatabaseDeleteDatabaseBackup13928FfbError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/database/backups/{filename}"),
        auth: noneAuth,
        pathParams: [{ name: "filename", value: request.filename, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Database.DatabaseDeleteDatabaseBackup13928FfbError,
      },
      options,
    );
  }

  /**
   * Delete demo data
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Database.DatabaseDeleteDemoDataE0546Cc6Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databaseDeleteDemoDataE0546Cc6(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Database.DatabaseDeleteDemoDataE0546Cc6Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/database/demo-data"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Database.DatabaseDeleteDemoDataE0546Cc6Error,
      },
      options,
    );
  }

  /**
   * Get a specific database backup file
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Database.DatabaseGetDatabaseBackupA1F60887Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databaseGetDatabaseBackupA1F60887(
    request: Database.DatabaseGetDatabaseBackupA1F60887Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsDatabaseDatabaseBackupInfo, Database.DatabaseGetDatabaseBackupA1F60887Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/database/backups/{filename}"),
        auth: noneAuth,
        pathParams: [{ name: "filename", value: request.filename, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsDatabaseDatabaseBackupInfoSchema },
        errorFactory: Database.DatabaseGetDatabaseBackupA1F60887Error,
      },
      options,
    );
  }

  /**
   * Get all database backup file
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Database.DatabaseGetDatabaseBackups202Fe0BbError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databaseGetDatabaseBackups202Fe0Bb(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsDatabaseDatabaseBackupInfo, Database.DatabaseGetDatabaseBackups202Fe0BbError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/database/backups"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsDatabaseDatabaseBackupInfoSchema },
        errorFactory: Database.DatabaseGetDatabaseBackups202Fe0BbError,
      },
      options,
    );
  }

  /**
   * Database get demo data status D1CD9D1F
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Database.DatabaseGetDemoDataStatusD1Cd9D1FError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databaseGetDemoDataStatusD1Cd9D1F(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Database.DatabaseGetDemoDataStatusD1Cd9D1FError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/database/demo-data-status"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Database.DatabaseGetDemoDataStatusD1Cd9D1FError,
      },
      options,
    );
  }

  /**
   * Get the database's lock state
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Database.DatabaseGetLock1B68F9F3Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databaseGetLock1B68F9F3(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Database.DatabaseGetLock1B68F9F3Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/database/maintenance/lock"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Database.DatabaseGetLock1B68F9F3Error,
      },
      options,
    );
  }

  /**
   * Get all open connections to the database
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Database.DatabaseGetOpenSessionsE10D6976Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databaseGetOpenSessionsE10D6976(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Database.DatabaseGetOpenSessionsE10D6976Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opened/sessions"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Database.DatabaseGetOpenSessionsE10D6976Error,
      },
      options,
    );
  }

  /**
   * Create a new database backup file
   *
   * @returns Accepted indicates that the request is accepted for processing, but the processing has
   * not been completed.
   *
   * @throws {@link Database.DatabasePostDatabaseBackupC5Ec02BeError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databasePostDatabaseBackupC5Ec02Be(
    request: Database.DatabasePostDatabaseBackupC5Ec02BeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsDatabaseDatabaseBackupUser, Database.DatabasePostDatabaseBackupC5Ec02BeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/database/backups"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "username", value: request.username, schema: s.optional(s.string()) },
            { name: "password", value: request.password, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsDatabaseDatabaseBackupUserSchema },
        errorFactory: Database.DatabasePostDatabaseBackupC5Ec02BeError,
      },
      options,
    );
  }

  /**
   * Create a new database
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Database.DatabasePostDatabase2Ebcd826Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databasePostDatabase2Ebcd826(
    request: Database.DatabasePostDatabase2Ebcd826Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Database.DatabasePostDatabase2Ebcd826Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/database"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "databaseName", value: request.databaseName, schema: s.string() },
            { name: "username", value: request.username, schema: s.string() },
            { name: "password", value: request.password, schema: s.string() },
            { name: "shared", value: request.shared, schema: s.optional(s.boolean()) },
            { name: "currency", value: request.currency, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Database.DatabasePostDatabase2Ebcd826Error,
      },
      options,
    );
  }

  /**
   * Create demo data
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Database.DatabasePostDemoData8Bc3A811Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databasePostDemoData8Bc3A811(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Database.DatabasePostDemoData8Bc3A811Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/database/demo-data"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Database.DatabasePostDemoData8Bc3A811Error,
      },
      options,
    );
  }

  /**
   * Lock or apply pending lock to the database
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Database.DatabasePostLock59B1C239Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databasePostLock59B1C239(
    request: Database.DatabasePostLock59B1C239Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsDatabaseLockResult, Database.DatabasePostLock59B1C239Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/database/maintenance/lock"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "comments", value: request.comments, schema: s.optional(s.string()) },
            { name: "delayUntilLock", value: request.delayUntilLock, schema: s.optional(s.int()) },
            { name: "reason", value: request.reason, schema: s.optional(s.lazy(() => reasonSchema)) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsDatabaseLockResultSchema },
        errorFactory: Database.DatabasePostLock59B1C239Error,
      },
      options,
    );
  }

  /**
   * Unlock the database
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Database.DatabasePostUnlock2Cd3Dc88Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databasePostUnlock2Cd3Dc88(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Database.DatabasePostUnlock2Cd3Dc88Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/database/maintenance/unlock"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Database.DatabasePostUnlock2Cd3Dc88Error,
      },
      options,
    );
  }

  /**
   * Upload a database backup file
   *
   * @returns Accepted indicates that the request is accepted for processing, but the processing has
   * not been completed.
   *
   * @throws {@link Database.DatabasePutDatabaseBackup7E76A423Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  databasePutDatabaseBackup7E76A423(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsDatabaseDatabaseBackupUser, Database.DatabasePutDatabaseBackup7E76A423Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/database/backups"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsDatabaseDatabaseBackupUserSchema },
        errorFactory: Database.DatabasePutDatabaseBackup7E76A423Error,
      },
      options,
    );
  }
}

export namespace Database {
  export type DatabaseDeleteDatabaseBackup13928FfbRequest = {
    /** The unique identifier (filename) for a given database backupUser file. */
    filename: string;
  };

  export class DatabaseDeleteDatabaseBackup13928FfbError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DatabaseDeleteDatabaseBackup13928FfbError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DatabaseDeleteDemoDataE0546Cc6Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DatabaseDeleteDemoDataE0546Cc6Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DatabaseGetDatabaseBackupA1F60887Request = {
    /** The unique identifier (filename) for a given database backupUser file. */
    filename: string;
  };

  export class DatabaseGetDatabaseBackupA1F60887Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DatabaseGetDatabaseBackupA1F60887Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DatabaseGetDatabaseBackups202Fe0BbError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DatabaseGetDatabaseBackups202Fe0BbError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DatabaseGetDemoDataStatusD1Cd9D1FError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DatabaseGetDemoDataStatusD1Cd9D1FError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DatabaseGetLock1B68F9F3Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DatabaseGetLock1B68F9F3Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DatabaseGetOpenSessionsE10D6976Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DatabaseGetOpenSessionsE10D6976Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DatabasePostDatabaseBackupC5Ec02BeRequest = {
    /** An Act! user that has administrative privileges */
    username?: string;
    /** The password that will be used to secure the database basckup file. */
    password?: string;
  };

  export class DatabasePostDatabaseBackupC5Ec02BeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DatabasePostDatabaseBackupC5Ec02BeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DatabasePostDatabase2Ebcd826Request = {
    /**
     * Database name (no spaces, punctuation, and must begin with a letter) Maximum length is 32
     * characters.
     */
    databaseName: string;
    /** The database administrator */
    username: string;
    /** The database administrator's password. */
    password: string;
    /** Database will be a shared */
    shared?: boolean;
    /**
     * The currency format that will be used (default if not supplied). api/multilanguage/currencies
     * -- (DisplayText)
     */
    currency?: string;
  };

  export const databasePostDatabase2Ebcd826RequestSchema: Schema<DatabasePostDatabase2Ebcd826Request> =
    s.lazySchema(() =>
      s.object<DatabasePostDatabase2Ebcd826Request>({
        databaseName: s.string().check(s.minLength(0), s.maxLength(32)),
        username: s.string(),
        password: s.string(),
        shared: s.optional(s.boolean()),
        currency: s.optional(s.string()),
      }),
    );

  export class DatabasePostDatabase2Ebcd826Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DatabasePostDatabase2Ebcd826Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DatabasePostDemoData8Bc3A811Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DatabasePostDemoData8Bc3A811Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DatabasePostLock59B1C239Request = {
    /** A brief description for the database lock. */
    comments?: string;
    /** The number of minutes to delay before a lock is placed on the database. */
    delayUntilLock?: number;
    /** The reason for the lock. */
    reason?: Reason;
  };

  export class DatabasePostLock59B1C239Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DatabasePostLock59B1C239Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DatabasePostUnlock2Cd3Dc88Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DatabasePostUnlock2Cd3Dc88Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class DatabasePutDatabaseBackup7E76A423Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DatabasePutDatabaseBackup7E76A423Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
