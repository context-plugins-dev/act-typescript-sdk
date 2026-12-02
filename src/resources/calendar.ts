import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsCalendarCalendarPreferencesSchema,
  type ActWebApiModelsCalendarCalendarPreferences,
} from "../models/act-web-api-models-calendar-calendar-preferences.js";
import {
  actWebApiModelsCalendarScheduleSchema,
  type ActWebApiModelsCalendarSchedule,
} from "../models/act-web-api-models-calendar-schedule.js";
import { firsDayOfWeekSchema, type FirsDayOfWeek } from "../models/firs-day-of-week.js";
import { firsDayOfWorkWeekSchema, type FirsDayOfWorkWeek } from "../models/firs-day-of-work-week.js";
import type { Servers } from "../servers.js";

export class Calendar {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Get user's calendar preferences
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Calendar.CalendarGetPreferencesAd38D5BeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  calendarGetPreferencesAd38D5Be(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCalendarCalendarPreferences, Calendar.CalendarGetPreferencesAd38D5BeError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/calendar/preferences"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsCalendarCalendarPreferencesSchema },
        errorFactory: Calendar.CalendarGetPreferencesAd38D5BeError,
      },
      options,
    );
  }

  /**
   * Get calendar schedule for the current user matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Calendar.CalendarGet4342D274Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  calendarGet4342D274(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCalendarSchedule, Calendar.CalendarGet4342D274Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/calendar"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsCalendarScheduleSchema },
        errorFactory: Calendar.CalendarGet4342D274Error,
      },
      options,
    );
  }

  /**
   * Create the user's calendar preferences
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Calendar.CalendarPostPreference4E44150AError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  calendarPostPreference4E44150A(
    request: Calendar.CalendarPostPreference4E44150ARequest = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCalendarCalendarPreferences, Calendar.CalendarPostPreference4E44150AError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/calendar/preferences"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "firsDayOfWorkWeek",
              value: request.firsDayOfWorkWeek,
              schema: s.optional(s.lazy(() => firsDayOfWorkWeekSchema)),
            },
            {
              name: "numberOfWorkWeekDays",
              value: request.numberOfWorkWeekDays,
              schema: s.optional(s.int()),
            },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTme", value: request.endTme, schema: s.optional(s.dateTime()) },
            {
              name: "dailyCalendarIncrement",
              value: request.dailyCalendarIncrement,
              schema: s.optional(s.int()),
            },
            {
              name: "workWeekCalendarIncrement",
              value: request.workWeekCalendarIncrement,
              schema: s.optional(s.int()),
            },
            {
              name: "firsDayOfWeek",
              value: request.firsDayOfWeek,
              schema: s.optional(s.lazy(() => firsDayOfWeekSchema)),
            },
            {
              name: "firstWeekOfYearMonth",
              value: request.firstWeekOfYearMonth,
              schema: s.optional(s.int()),
            },
            { name: "firstWeekOfYearDay", value: request.firstWeekOfYearDay, schema: s.optional(s.int()) },
            { name: "calendarShowOn", value: request.calendarShowOn, schema: s.optional(s.string()) },
            { name: "enablePopupsFor", value: request.enablePopupsFor, schema: s.optional(s.string()) },
            {
              name: "activityDurationBanner",
              value: request.activityDurationBanner,
              schema: s.optional(s.int()),
            },
            { name: "displayEvents", value: request.displayEvents, schema: s.optional(s.boolean()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsCalendarCalendarPreferencesSchema },
        errorFactory: Calendar.CalendarPostPreference4E44150AError,
      },
      options,
    );
  }

  /**
   * Update the user's calendar preferences
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Calendar.CalendarPutPreferenceDe71004CError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  calendarPutPreferenceDe71004C(
    request: Calendar.CalendarPutPreferenceDe71004CRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsCalendarCalendarPreferences, Calendar.CalendarPutPreferenceDe71004CError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/calendar/preferences"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "firsDayOfWorkWeek",
              value: request.firsDayOfWorkWeek,
              schema: s.optional(s.lazy(() => firsDayOfWorkWeekSchema)),
            },
            {
              name: "numberOfWorkWeekDays",
              value: request.numberOfWorkWeekDays,
              schema: s.optional(s.int()),
            },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTme", value: request.endTme, schema: s.optional(s.dateTime()) },
            {
              name: "dailyCalendarIncrement",
              value: request.dailyCalendarIncrement,
              schema: s.optional(s.int()),
            },
            {
              name: "workWeekCalendarIncrement",
              value: request.workWeekCalendarIncrement,
              schema: s.optional(s.int()),
            },
            {
              name: "firsDayOfWeek",
              value: request.firsDayOfWeek,
              schema: s.optional(s.lazy(() => firsDayOfWeekSchema)),
            },
            {
              name: "firstWeekOfYearMonth",
              value: request.firstWeekOfYearMonth,
              schema: s.optional(s.int()),
            },
            { name: "firstWeekOfYearDay", value: request.firstWeekOfYearDay, schema: s.optional(s.int()) },
            { name: "calendarShowOn", value: request.calendarShowOn, schema: s.optional(s.string()) },
            { name: "enablePopupsFor", value: request.enablePopupsFor, schema: s.optional(s.string()) },
            {
              name: "activityDurationBanner",
              value: request.activityDurationBanner,
              schema: s.optional(s.int()),
            },
            { name: "displayEvents", value: request.displayEvents, schema: s.optional(s.boolean()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsCalendarCalendarPreferencesSchema },
        errorFactory: Calendar.CalendarPutPreferenceDe71004CError,
      },
      options,
    );
  }
}

export namespace Calendar {
  export class CalendarGetPreferencesAd38D5BeError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CalendarGetPreferencesAd38D5BeError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class CalendarGet4342D274Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CalendarGet4342D274Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CalendarPostPreference4E44150ARequest = {
    firsDayOfWorkWeek?: FirsDayOfWorkWeek;
    numberOfWorkWeekDays?: number;
    startTime?: Date;
    endTme?: Date;
    dailyCalendarIncrement?: number;
    workWeekCalendarIncrement?: number;
    firsDayOfWeek?: FirsDayOfWeek;
    firstWeekOfYearMonth?: number;
    firstWeekOfYearDay?: number;
    calendarShowOn?: string;
    enablePopupsFor?: string;
    activityDurationBanner?: number;
    displayEvents?: boolean;
  };

  export class CalendarPostPreference4E44150AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CalendarPostPreference4E44150AError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CalendarPutPreferenceDe71004CRequest = {
    firsDayOfWorkWeek?: FirsDayOfWorkWeek;
    numberOfWorkWeekDays?: number;
    startTime?: Date;
    endTme?: Date;
    dailyCalendarIncrement?: number;
    workWeekCalendarIncrement?: number;
    firsDayOfWeek?: FirsDayOfWeek;
    firstWeekOfYearMonth?: number;
    firstWeekOfYearDay?: number;
    calendarShowOn?: string;
    enablePopupsFor?: string;
    activityDurationBanner?: number;
    displayEvents?: boolean;
  };

  export class CalendarPutPreferenceDe71004CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CalendarPutPreferenceDe71004CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
