import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsTeamsTeamSchema,
  type ActWebApiModelsTeamsTeam,
} from "../models/act-web-api-models-teams-team.js";
import {
  actWebApiModelsUsersUserInfoSchema,
  type ActWebApiModelsUsersUserInfo,
} from "../models/act-web-api-models-users-user-info.js";
import type { Servers } from "../servers.js";

export class Teams {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing team
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Teams.TeamsDelete271736CaError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  teamsDelete271736Ca(
    request: Teams.TeamsDelete271736CaRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Teams.TeamsDelete271736CaError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/teams/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Teams.TeamsDelete271736CaError,
      },
      options,
    );
  }

  /**
   * Get a team roster
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Teams.TeamsGetTeamRoster7201F6F3Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  teamsGetTeamRoster7201F6F3(
    request: Teams.TeamsGetTeamRoster7201F6F3Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsUsersUserInfo[], Teams.TeamsGetTeamRoster7201F6F3Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/teams/{teamNameOrId}/roster"),
        auth: noneAuth,
        pathParams: [{ name: "teamNameOrId", value: request.teamNameOrId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsUsersUserInfoSchema)) },
        errorFactory: Teams.TeamsGetTeamRoster7201F6F3Error,
      },
      options,
    );
  }

  /**
   * Get a specific team
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Teams.TeamsGet0D2F7Cc7Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  teamsGet0D2F7Cc7(
    request: Teams.TeamsGet0D2F7Cc7Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTeamsTeam, Teams.TeamsGet0D2F7Cc7Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/teams/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsTeamsTeamSchema },
        errorFactory: Teams.TeamsGet0D2F7Cc7Error,
      },
      options,
    );
  }

  /**
   * Get all teams
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Teams.TeamsGet97F70E6AError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  teamsGet97F70E6A(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTeamsTeam[], Teams.TeamsGet97F70E6AError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/teams"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsTeamsTeamSchema)) },
        errorFactory: Teams.TeamsGet97F70E6AError,
      },
      options,
    );
  }

  /**
   * Partially update an already existing team
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Teams.TeamsPatch90233207Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  teamsPatch90233207(
    request: Teams.TeamsPatch90233207Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTeamsTeam, Teams.TeamsPatch90233207Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/teams/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            {
              name: "roster",
              value: request.roster,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsUsersUserInfoSchema))),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsTeamsTeamSchema },
        errorFactory: Teams.TeamsPatch90233207Error,
      },
      options,
    );
  }

  /**
   * Create a new team
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Teams.TeamsPost80B0D373Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  teamsPost80B0D373(
    request: Teams.TeamsPost80B0D373Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTeamsTeam, Teams.TeamsPost80B0D373Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/teams"),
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
            {
              name: "roster",
              value: request.roster,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsUsersUserInfoSchema))),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsTeamsTeamSchema },
        errorFactory: Teams.TeamsPost80B0D373Error,
      },
      options,
    );
  }

  /**
   * Update an already existing team
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Teams.TeamsPutDe1E6972Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  teamsPutDe1E6972(
    request: Teams.TeamsPutDe1E6972Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsTeamsTeam, Teams.TeamsPutDe1E6972Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/teams/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "description", value: request.description, schema: s.optional(s.string()) },
            {
              name: "roster",
              value: request.roster,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsUsersUserInfoSchema))),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsTeamsTeamSchema },
        errorFactory: Teams.TeamsPutDe1E6972Error,
      },
      options,
    );
  }
}

export namespace Teams {
  export type TeamsDelete271736CaRequest = {
    /** The unique identifier (id) for a given team. */
    id: string;
  };

  export class TeamsDelete271736CaError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TeamsDelete271736CaError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TeamsGetTeamRoster7201F6F3Request = {
    /** The team name or id. */
    teamNameOrId: string;
  };

  export class TeamsGetTeamRoster7201F6F3Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TeamsGetTeamRoster7201F6F3Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TeamsGet0D2F7Cc7Request = {
    /** The unique identifier (id) for a given team. */
    id: string;
  };

  export class TeamsGet0D2F7Cc7Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TeamsGet0D2F7Cc7Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class TeamsGet97F70E6AError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TeamsGet97F70E6AError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TeamsPatch90233207Request = {
    /** The unique identifier (id) for a given team. */
    idTemplate: string;
    id?: string;
    name?: string;
    description?: string;
    roster?: ActWebApiModelsUsersUserInfo[];
  };

  export class TeamsPatch90233207Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TeamsPatch90233207Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TeamsPost80B0D373Request = {
    id?: string;
    name?: string;
    description?: string;
    roster?: ActWebApiModelsUsersUserInfo[];
  };

  export class TeamsPost80B0D373Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TeamsPost80B0D373Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TeamsPutDe1E6972Request = {
    /** The unique identifier (id) for a given team. */
    idTemplate: string;
    id?: string;
    name?: string;
    description?: string;
    roster?: ActWebApiModelsUsersUserInfo[];
  };

  export class TeamsPutDe1E6972Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TeamsPutDe1E6972Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
