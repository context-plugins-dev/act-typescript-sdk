import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsActivitiesActivitySeriesSchema,
  type ActWebApiModelsActivitiesActivitySeries,
} from "../models/act-web-api-models-activities-activity-series.js";
import {
  actWebApiModelsActivitiesEmbededActivityContactSchema,
  type ActWebApiModelsActivitiesEmbededActivityContact,
} from "../models/act-web-api-models-activities-embeded-activity-contact.js";
import {
  actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema,
  type ActWebApiModelsActivitiesRecurSpecVariantVdwzqe,
} from "../models/act-web-api-models-activities-recur-spec-variant-vdwzqe.js";
import {
  actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema,
  type ActWebApiModelsAttachmentsAttachmentVariantEvjgva,
} from "../models/act-web-api-models-attachments-attachment-variant-evjgva.js";
import {
  actWebApiModelsCompaniesEmbeddedCompanySchema,
  type ActWebApiModelsCompaniesEmbeddedCompany,
} from "../models/act-web-api-models-companies-embedded-company.js";
import {
  actWebApiModelsGroupsEmbeddedGroupSchema,
  type ActWebApiModelsGroupsEmbeddedGroup,
} from "../models/act-web-api-models-groups-embedded-group.js";
import {
  actWebApiModelsOpportunitiesEmbeddedOpportunitySchema,
  type ActWebApiModelsOpportunitiesEmbeddedOpportunity,
} from "../models/act-web-api-models-opportunities-embedded-opportunity.js";
import { filterBySchema, type FilterBy } from "../models/filter-by.js";
import { formatSchema, type Format } from "../models/format.js";
import type { Servers } from "../servers.js";

export class ActivitySeries {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing series activity
   *
   * @remarks
   * This will not remove activities that were part of the series and were rescheduled.
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link ActivitySeries.ActivitySeriesDeleteDeprecatedFbe2FfcbError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  activitySeriesDeleteDeprecatedFbe2Ffcb(
    request: ActivitySeries.ActivitySeriesDeleteDeprecatedFbe2FfcbRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, ActivitySeries.ActivitySeriesDeleteDeprecatedFbe2FfcbError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/ActivitySeries/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: ActivitySeries.ActivitySeriesDeleteDeprecatedFbe2FfcbError,
      },
      options,
    );
  }

  /**
   * Get a specific series activity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link ActivitySeries.ActivitySeriesGetDeprecated1026Bb09Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  activitySeriesGetDeprecated1026Bb09(
    request: ActivitySeries.ActivitySeriesGetDeprecated1026Bb09Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeries,
    ActivitySeries.ActivitySeriesGetDeprecated1026Bb09Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/ActivitySeries/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesActivitySeriesSchema },
        errorFactory: ActivitySeries.ActivitySeriesGetDeprecated1026Bb09Error,
      },
      options,
    );
  }

  /**
   * Get all series activities matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link ActivitySeries.ActivitySeriesGetDeprecatedFe2F02D8Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  activitySeriesGetDeprecatedFe2F02D8(
    request: ActivitySeries.ActivitySeriesGetDeprecatedFe2F02D8Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeries[],
    ActivitySeries.ActivitySeriesGetDeprecatedFe2F02D8Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/ActivitySeries"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) },
          { name: "filterBy", value: request.filterBy, schema: s.optional(s.lazy(() => filterBySchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivitySeriesSchema)),
        },
        errorFactory: ActivitySeries.ActivitySeriesGetDeprecatedFe2F02D8Error,
      },
      options,
    );
  }

  /**
   * Partially update an already existing series activity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link ActivitySeries.ActivitySeriesPatchDeprecated70F1Ee46Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  activitySeriesPatchDeprecated70F1Ee46(
    request: ActivitySeries.ActivitySeriesPatchDeprecated70F1Ee46Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeries,
    ActivitySeries.ActivitySeriesPatchDeprecated70F1Ee46Error
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/ActivitySeries/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "isCleared", value: request.isCleared, schema: s.optional(s.boolean()) },
            { name: "isAlarmCleared", value: request.isAlarmCleared, schema: s.optional(s.boolean()) },
            { name: "isAlarmed", value: request.isAlarmed, schema: s.optional(s.boolean()) },
            { name: "leadMinutes", value: request.leadMinutes, schema: s.optional(s.int()) },
            { name: "alarmDue", value: request.alarmDue, schema: s.optional(s.string()) },
            { name: "originalTime", value: request.originalTime, schema: s.optional(s.dateTime()) },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
            { name: "externalId", value: request.externalId, schema: s.optional(s.string()) },
            { name: "calendarUid", value: request.calendarUid, schema: s.optional(s.string()) },
            { name: "duration", value: request.duration, schema: s.optional(s.string()) },
            { name: "durationDisplay", value: request.durationDisplay, schema: s.optional(s.string()) },
            { name: "location", value: request.location, schema: s.optional(s.string()) },
            { name: "isTimeless", value: request.isTimeless, schema: s.optional(s.boolean()) },
            { name: "isAllDay", value: request.isAllDay, schema: s.optional(s.boolean()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "isRecurring", value: request.isRecurring, schema: s.optional(s.boolean()) },
            { name: "activityPriorityId", value: request.activityPriorityId, schema: s.optional(s.int()) },
            {
              name: "activityPriorityName",
              value: request.activityPriorityName,
              schema: s.optional(s.string()),
            },
            { name: "activityTypeId", value: request.activityTypeId, schema: s.optional(s.int()) },
            { name: "activityTypeName", value: request.activityTypeName, schema: s.optional(s.string()) },
            {
              name: "attachment",
              value: request.attachment,
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema)),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            { name: "scheduledById", value: request.scheduledById, schema: s.optional(s.string()) },
            { name: "scheduledBy", value: request.scheduledBy, schema: s.optional(s.string()) },
            { name: "scheduledForId", value: request.scheduledForId, schema: s.optional(s.string()) },
            { name: "scheduledFor", value: request.scheduledFor, schema: s.optional(s.string()) },
            {
              name: "scheduledWithCompany",
              value: request.scheduledWithCompany,
              schema: s.optional(s.string()),
            },
            { name: "scheduledWithEmail", value: request.scheduledWithEmail, schema: s.optional(s.string()) },
            { name: "scheduledWithPhone", value: request.scheduledWithPhone, schema: s.optional(s.string()) },
            {
              name: "scheduledWithPhoneExt",
              value: request.scheduledWithPhoneExt,
              schema: s.optional(s.string()),
            },
            {
              name: "companies",
              value: request.companies,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
            },
            {
              name: "contacts",
              value: request.contacts,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsActivitiesEmbededActivityContactSchema)),
              ),
            },
            {
              name: "groups",
              value: request.groups,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
            },
            {
              name: "opportunities",
              value: request.opportunities,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsOpportunitiesEmbeddedOpportunitySchema)),
              ),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesActivitySeriesSchema },
        errorFactory: ActivitySeries.ActivitySeriesPatchDeprecated70F1Ee46Error,
      },
      options,
    );
  }

  /**
   * Create a new series activity
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link ActivitySeries.ActivitySeriesPostDeprecated3028Aef2Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  activitySeriesPostDeprecated3028Aef2(
    request: ActivitySeries.ActivitySeriesPostDeprecated3028Aef2Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeries,
    ActivitySeries.ActivitySeriesPostDeprecated3028Aef2Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/ActivitySeries"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "isCleared", value: request.isCleared, schema: s.optional(s.boolean()) },
            { name: "isAlarmCleared", value: request.isAlarmCleared, schema: s.optional(s.boolean()) },
            { name: "isAlarmed", value: request.isAlarmed, schema: s.optional(s.boolean()) },
            { name: "leadMinutes", value: request.leadMinutes, schema: s.optional(s.int()) },
            { name: "alarmDue", value: request.alarmDue, schema: s.optional(s.string()) },
            { name: "originalTime", value: request.originalTime, schema: s.optional(s.dateTime()) },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
            { name: "externalId", value: request.externalId, schema: s.optional(s.string()) },
            { name: "calendarUid", value: request.calendarUid, schema: s.optional(s.string()) },
            { name: "duration", value: request.duration, schema: s.optional(s.string()) },
            { name: "durationDisplay", value: request.durationDisplay, schema: s.optional(s.string()) },
            { name: "location", value: request.location, schema: s.optional(s.string()) },
            { name: "isTimeless", value: request.isTimeless, schema: s.optional(s.boolean()) },
            { name: "isAllDay", value: request.isAllDay, schema: s.optional(s.boolean()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "isRecurring", value: request.isRecurring, schema: s.optional(s.boolean()) },
            { name: "activityPriorityId", value: request.activityPriorityId, schema: s.optional(s.int()) },
            {
              name: "activityPriorityName",
              value: request.activityPriorityName,
              schema: s.optional(s.string()),
            },
            { name: "activityTypeId", value: request.activityTypeId, schema: s.optional(s.int()) },
            { name: "activityTypeName", value: request.activityTypeName, schema: s.optional(s.string()) },
            {
              name: "attachment",
              value: request.attachment,
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema)),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            { name: "scheduledById", value: request.scheduledById, schema: s.optional(s.string()) },
            { name: "scheduledBy", value: request.scheduledBy, schema: s.optional(s.string()) },
            { name: "scheduledForId", value: request.scheduledForId, schema: s.optional(s.string()) },
            { name: "scheduledFor", value: request.scheduledFor, schema: s.optional(s.string()) },
            {
              name: "scheduledWithCompany",
              value: request.scheduledWithCompany,
              schema: s.optional(s.string()),
            },
            { name: "scheduledWithEmail", value: request.scheduledWithEmail, schema: s.optional(s.string()) },
            { name: "scheduledWithPhone", value: request.scheduledWithPhone, schema: s.optional(s.string()) },
            {
              name: "scheduledWithPhoneExt",
              value: request.scheduledWithPhoneExt,
              schema: s.optional(s.string()),
            },
            {
              name: "companies",
              value: request.companies,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
            },
            {
              name: "contacts",
              value: request.contacts,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsActivitiesEmbededActivityContactSchema)),
              ),
            },
            {
              name: "groups",
              value: request.groups,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
            },
            {
              name: "opportunities",
              value: request.opportunities,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsOpportunitiesEmbeddedOpportunitySchema)),
              ),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesActivitySeriesSchema },
        errorFactory: ActivitySeries.ActivitySeriesPostDeprecated3028Aef2Error,
      },
      options,
    );
  }

  /**
   * Update an already existing series activity
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link ActivitySeries.ActivitySeriesPutDeprecatedCda0E3CcError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   *
   * @deprecated
   */
  activitySeriesPutDeprecatedCda0E3Cc(
    request: ActivitySeries.ActivitySeriesPutDeprecatedCda0E3CcRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeries,
    ActivitySeries.ActivitySeriesPutDeprecatedCda0E3CcError
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/ActivitySeries/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "isCleared", value: request.isCleared, schema: s.optional(s.boolean()) },
            { name: "isAlarmCleared", value: request.isAlarmCleared, schema: s.optional(s.boolean()) },
            { name: "isAlarmed", value: request.isAlarmed, schema: s.optional(s.boolean()) },
            { name: "leadMinutes", value: request.leadMinutes, schema: s.optional(s.int()) },
            { name: "alarmDue", value: request.alarmDue, schema: s.optional(s.string()) },
            { name: "originalTime", value: request.originalTime, schema: s.optional(s.dateTime()) },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
            { name: "externalId", value: request.externalId, schema: s.optional(s.string()) },
            { name: "calendarUid", value: request.calendarUid, schema: s.optional(s.string()) },
            { name: "duration", value: request.duration, schema: s.optional(s.string()) },
            { name: "durationDisplay", value: request.durationDisplay, schema: s.optional(s.string()) },
            { name: "location", value: request.location, schema: s.optional(s.string()) },
            { name: "isTimeless", value: request.isTimeless, schema: s.optional(s.boolean()) },
            { name: "isAllDay", value: request.isAllDay, schema: s.optional(s.boolean()) },
            { name: "isPrivate", value: request.isPrivate, schema: s.optional(s.boolean()) },
            { name: "isRecurring", value: request.isRecurring, schema: s.optional(s.boolean()) },
            { name: "activityPriorityId", value: request.activityPriorityId, schema: s.optional(s.int()) },
            {
              name: "activityPriorityName",
              value: request.activityPriorityName,
              schema: s.optional(s.string()),
            },
            { name: "activityTypeId", value: request.activityTypeId, schema: s.optional(s.int()) },
            { name: "activityTypeName", value: request.activityTypeName, schema: s.optional(s.string()) },
            {
              name: "attachment",
              value: request.attachment,
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema)),
            },
            { name: "created", value: request.created, schema: s.optional(s.dateTime()) },
            { name: "edited", value: request.edited, schema: s.optional(s.dateTime()) },
            { name: "scheduledById", value: request.scheduledById, schema: s.optional(s.string()) },
            { name: "scheduledBy", value: request.scheduledBy, schema: s.optional(s.string()) },
            { name: "scheduledForId", value: request.scheduledForId, schema: s.optional(s.string()) },
            { name: "scheduledFor", value: request.scheduledFor, schema: s.optional(s.string()) },
            {
              name: "scheduledWithCompany",
              value: request.scheduledWithCompany,
              schema: s.optional(s.string()),
            },
            { name: "scheduledWithEmail", value: request.scheduledWithEmail, schema: s.optional(s.string()) },
            { name: "scheduledWithPhone", value: request.scheduledWithPhone, schema: s.optional(s.string()) },
            {
              name: "scheduledWithPhoneExt",
              value: request.scheduledWithPhoneExt,
              schema: s.optional(s.string()),
            },
            {
              name: "companies",
              value: request.companies,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
            },
            {
              name: "contacts",
              value: request.contacts,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsActivitiesEmbededActivityContactSchema)),
              ),
            },
            {
              name: "groups",
              value: request.groups,
              schema: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
            },
            {
              name: "opportunities",
              value: request.opportunities,
              schema: s.optional(
                s.array(s.lazy(() => actWebApiModelsOpportunitiesEmbeddedOpportunitySchema)),
              ),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesActivitySeriesSchema },
        errorFactory: ActivitySeries.ActivitySeriesPutDeprecatedCda0E3CcError,
      },
      options,
    );
  }
}

export namespace ActivitySeries {
  export type ActivitySeriesDeleteDeprecatedFbe2FfcbRequest = {
    /** The unique identifier (id) for a given series activity. */
    id: string;
  };

  export class ActivitySeriesDeleteDeprecatedFbe2FfcbError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ActivitySeriesDeleteDeprecatedFbe2FfcbError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ActivitySeriesGetDeprecated1026Bb09Request = {
    /** The unique identifier (id) for a given series activity. */
    id: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class ActivitySeriesGetDeprecated1026Bb09Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ActivitySeriesGetDeprecated1026Bb09Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ActivitySeriesGetDeprecatedFe2F02D8Request = {
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    filterBy?: FilterBy;
  };

  export class ActivitySeriesGetDeprecatedFe2F02D8Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ActivitySeriesGetDeprecatedFe2F02D8Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ActivitySeriesPatchDeprecated70F1Ee46Request = {
    /** The unique identifier (id) for a given series activity. */
    idTemplate: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    /** A unique identifier that represents the activity. */
    id?: string;
    /** Indicates that the activity has been cleared. */
    isCleared?: boolean;
    isAlarmCleared?: boolean;
    isAlarmed?: boolean;
    leadMinutes?: number;
    alarmDue?: string;
    /** Gets the date and time for which this activity was originally scheduled. */
    originalTime?: Date;
    /** The time the activity is to begin */
    startTime?: Date;
    /** The time the activity is to end */
    endTime?: Date;
    /** Provides a unique identifier to an external system. */
    externalId?: string;
    /** Provides a unique calendar uid, common for all invited users. */
    calendarUid?: string;
    /** Representing the difference between the start time and end time of the activity. */
    duration?: string;
    /**
     * Human-readable representation of the activity's duration (e.g. "1 hour"), formatted
     * identically to the Duration string on ActivityOccurrence.
     */
    durationDisplay?: string;
    /** Describes the physical location that the activity is to take place. */
    location?: string;
    /** Indicates whether a specifies action is to be completed at a specific time-of-day. */
    isTimeless?: boolean;
    /** Indicates whether a specified activity takes up entire day. */
    isAllDay?: boolean;
    /** Indicates elevated security that only the creator/owner has access to this activity. */
    isPrivate?: boolean;
    /** True: if activity is recurring, otherwise false. */
    isRecurring?: boolean;
    /** Displays the type of the activity. */
    activityPriorityId?: number;
    /** Displays the priority of the activity. */
    activityPriorityName?: string;
    /** Displays the type of the activity. */
    activityTypeId?: number;
    /** Displays the type of the activity. */
    activityTypeName?: string;
    /** Gets the attachment referenced by this note. */
    attachment?: ActWebApiModelsAttachmentsAttachmentVariantEvjgva;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpecVariantVdwzqe;
    /** The date and time the activity was created. */
    created?: Date;
    /** The date and time the activity was last updated. */
    edited?: Date;
    /** The id of the activity's organizer. */
    scheduledById?: string;
    /** The contact who created this activity. */
    scheduledBy?: string;
    /** The id of the activity's organizer. */
    scheduledForId?: string;
    /** The name of the activity's organizer. */
    scheduledFor?: string;
    /**
     * Company name of the contact with whom this activity was scheduled. If more than one contact,
     * first encountered
     */
    scheduledWithCompany?: string;
    /**
     * Business Email address of the contact with whom this activity was scheduled. If more than one
     * contact, first encountered is used
     */
    scheduledWithEmail?: string;
    /**
     * Phone number of the contact with whom this activity was scheduled. If more than one contact,
     * first encountered is used
     */
    scheduledWithPhone?: string;
    /**
     * Phone number extension of the contact with whom this activity was scheduled. If more than one
     * contact, first encountered is used
     */
    scheduledWithPhoneExt?: string;
    /** List of companies that are associated to this activity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** The attendees scheduled for the activity. Note: at least one contact is required. */
    contacts?: ActWebApiModelsActivitiesEmbededActivityContact[];
    /** List a groups that are associated to this activity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** List a opportunities that are associated to this activity. */
    opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
  };

  export class ActivitySeriesPatchDeprecated70F1Ee46Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ActivitySeriesPatchDeprecated70F1Ee46Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ActivitySeriesPostDeprecated3028Aef2Request = {
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    /** A unique identifier that represents the activity. */
    id?: string;
    /** Indicates that the activity has been cleared. */
    isCleared?: boolean;
    isAlarmCleared?: boolean;
    isAlarmed?: boolean;
    leadMinutes?: number;
    alarmDue?: string;
    /** Gets the date and time for which this activity was originally scheduled. */
    originalTime?: Date;
    /** The time the activity is to begin */
    startTime?: Date;
    /** The time the activity is to end */
    endTime?: Date;
    /** Provides a unique identifier to an external system. */
    externalId?: string;
    /** Provides a unique calendar uid, common for all invited users. */
    calendarUid?: string;
    /** Representing the difference between the start time and end time of the activity. */
    duration?: string;
    /**
     * Human-readable representation of the activity's duration (e.g. "1 hour"), formatted
     * identically to the Duration string on ActivityOccurrence.
     */
    durationDisplay?: string;
    /** Describes the physical location that the activity is to take place. */
    location?: string;
    /** Indicates whether a specifies action is to be completed at a specific time-of-day. */
    isTimeless?: boolean;
    /** Indicates whether a specified activity takes up entire day. */
    isAllDay?: boolean;
    /** Indicates elevated security that only the creator/owner has access to this activity. */
    isPrivate?: boolean;
    /** True: if activity is recurring, otherwise false. */
    isRecurring?: boolean;
    /** Displays the type of the activity. */
    activityPriorityId?: number;
    /** Displays the priority of the activity. */
    activityPriorityName?: string;
    /** Displays the type of the activity. */
    activityTypeId?: number;
    /** Displays the type of the activity. */
    activityTypeName?: string;
    /** Gets the attachment referenced by this note. */
    attachment?: ActWebApiModelsAttachmentsAttachmentVariantEvjgva;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpecVariantVdwzqe;
    /** The date and time the activity was created. */
    created?: Date;
    /** The date and time the activity was last updated. */
    edited?: Date;
    /** The id of the activity's organizer. */
    scheduledById?: string;
    /** The contact who created this activity. */
    scheduledBy?: string;
    /** The id of the activity's organizer. */
    scheduledForId?: string;
    /** The name of the activity's organizer. */
    scheduledFor?: string;
    /**
     * Company name of the contact with whom this activity was scheduled. If more than one contact,
     * first encountered
     */
    scheduledWithCompany?: string;
    /**
     * Business Email address of the contact with whom this activity was scheduled. If more than one
     * contact, first encountered is used
     */
    scheduledWithEmail?: string;
    /**
     * Phone number of the contact with whom this activity was scheduled. If more than one contact,
     * first encountered is used
     */
    scheduledWithPhone?: string;
    /**
     * Phone number extension of the contact with whom this activity was scheduled. If more than one
     * contact, first encountered is used
     */
    scheduledWithPhoneExt?: string;
    /** List of companies that are associated to this activity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** The attendees scheduled for the activity. Note: at least one contact is required. */
    contacts?: ActWebApiModelsActivitiesEmbededActivityContact[];
    /** List a groups that are associated to this activity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** List a opportunities that are associated to this activity. */
    opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
  };

  export class ActivitySeriesPostDeprecated3028Aef2Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ActivitySeriesPostDeprecated3028Aef2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ActivitySeriesPutDeprecatedCda0E3CcRequest = {
    /** The unique identifier (id) for a given series activity. */
    idTemplate: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    /** A unique identifier that represents the activity. */
    id?: string;
    /** Indicates that the activity has been cleared. */
    isCleared?: boolean;
    isAlarmCleared?: boolean;
    isAlarmed?: boolean;
    leadMinutes?: number;
    alarmDue?: string;
    /** Gets the date and time for which this activity was originally scheduled. */
    originalTime?: Date;
    /** The time the activity is to begin */
    startTime?: Date;
    /** The time the activity is to end */
    endTime?: Date;
    /** Provides a unique identifier to an external system. */
    externalId?: string;
    /** Provides a unique calendar uid, common for all invited users. */
    calendarUid?: string;
    /** Representing the difference between the start time and end time of the activity. */
    duration?: string;
    /**
     * Human-readable representation of the activity's duration (e.g. "1 hour"), formatted
     * identically to the Duration string on ActivityOccurrence.
     */
    durationDisplay?: string;
    /** Describes the physical location that the activity is to take place. */
    location?: string;
    /** Indicates whether a specifies action is to be completed at a specific time-of-day. */
    isTimeless?: boolean;
    /** Indicates whether a specified activity takes up entire day. */
    isAllDay?: boolean;
    /** Indicates elevated security that only the creator/owner has access to this activity. */
    isPrivate?: boolean;
    /** True: if activity is recurring, otherwise false. */
    isRecurring?: boolean;
    /** Displays the type of the activity. */
    activityPriorityId?: number;
    /** Displays the priority of the activity. */
    activityPriorityName?: string;
    /** Displays the type of the activity. */
    activityTypeId?: number;
    /** Displays the type of the activity. */
    activityTypeName?: string;
    /** Gets the attachment referenced by this note. */
    attachment?: ActWebApiModelsAttachmentsAttachmentVariantEvjgva;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpecVariantVdwzqe;
    /** The date and time the activity was created. */
    created?: Date;
    /** The date and time the activity was last updated. */
    edited?: Date;
    /** The id of the activity's organizer. */
    scheduledById?: string;
    /** The contact who created this activity. */
    scheduledBy?: string;
    /** The id of the activity's organizer. */
    scheduledForId?: string;
    /** The name of the activity's organizer. */
    scheduledFor?: string;
    /**
     * Company name of the contact with whom this activity was scheduled. If more than one contact,
     * first encountered
     */
    scheduledWithCompany?: string;
    /**
     * Business Email address of the contact with whom this activity was scheduled. If more than one
     * contact, first encountered is used
     */
    scheduledWithEmail?: string;
    /**
     * Phone number of the contact with whom this activity was scheduled. If more than one contact,
     * first encountered is used
     */
    scheduledWithPhone?: string;
    /**
     * Phone number extension of the contact with whom this activity was scheduled. If more than one
     * contact, first encountered is used
     */
    scheduledWithPhoneExt?: string;
    /** List of companies that are associated to this activity. */
    companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
    /** The attendees scheduled for the activity. Note: at least one contact is required. */
    contacts?: ActWebApiModelsActivitiesEmbededActivityContact[];
    /** List a groups that are associated to this activity. */
    groups?: ActWebApiModelsGroupsEmbeddedGroup[];
    /** List a opportunities that are associated to this activity. */
    opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
  };

  export class ActivitySeriesPutDeprecatedCda0E3CcError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ActivitySeriesPutDeprecatedCda0E3CcError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
