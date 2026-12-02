import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsActivitiesActivityOccurrenceSchema,
  type ActWebApiModelsActivitiesActivityOccurrence,
} from "../models/act-web-api-models-activities-activity-occurrence.js";
import {
  actWebApiModelsActivitiesActivityPrioritySchema,
  type ActWebApiModelsActivitiesActivityPriority,
} from "../models/act-web-api-models-activities-activity-priority.js";
import {
  actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema,
  type ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi,
} from "../models/act-web-api-models-activities-activity-series-act-web-api-tasks-api.js";
import {
  actWebApiModelsActivitiesAlarmedActivityChangesSchema,
  type ActWebApiModelsActivitiesAlarmedActivityChanges,
} from "../models/act-web-api-models-activities-alarmed-activity-changes.js";
import {
  actWebApiModelsActivitiesAlarmedActivitySchema,
  type ActWebApiModelsActivitiesAlarmedActivity,
} from "../models/act-web-api-models-activities-alarmed-activity.js";
import {
  actWebApiModelsActivitiesClearActivitySchema,
  type ActWebApiModelsActivitiesClearActivity,
} from "../models/act-web-api-models-activities-clear-activity.js";
import {
  actWebApiModelsActivitiesEmbededActivityContactSchema,
  type ActWebApiModelsActivitiesEmbededActivityContact,
} from "../models/act-web-api-models-activities-embeded-activity-contact.js";
import {
  actWebApiModelsActivitiesRecurSpec2Schema,
  type ActWebApiModelsActivitiesRecurSpec2,
} from "../models/act-web-api-models-activities-recur-spec2.js";
import {
  actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema,
  type ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi,
} from "../models/act-web-api-models-attachments-attachment1-act-web-api-tasks-api.js";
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
import {
  actWebApiModelsTasksClearResultTypeSchema,
  type ActWebApiModelsTasksClearResultType,
} from "../models/act-web-api-models-tasks-clear-result-type.js";
import {
  actWebApiModelsTasksClearTaskHistorySchema,
  type ActWebApiModelsTasksClearTaskHistory,
} from "../models/act-web-api-models-tasks-clear-task-history.js";
import { filterBySchema, type FilterBy } from "../models/filter-by.js";
import { formatSchema, type Format } from "../models/format.js";
import { restrictionSchema, type Restriction } from "../models/restriction.js";
import { showForSchema, type ShowFor } from "../models/show-for.js";
import type { Servers } from "../servers.js";

export class Tasks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Disassociate a task from a contact
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksDeleteAssociatedTasksFromContactB922C336Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksDeleteAssociatedTasksFromContactB922C336(
    request: Tasks.TasksDeleteAssociatedTasksFromContactB922C336Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteAssociatedTasksFromContactB922C336Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-tasks/{taskId}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "taskId", value: request.taskId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksDeleteAssociatedTasksFromContactB922C336Error,
      },
      options,
    );
  }

  /**
   * UnclearTasks an activity
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksDeleteClearTask3Dc85A04Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksDeleteClearTask3Dc85A04(
    request: Tasks.TasksDeleteClearTask3Dc85A04Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteClearTask3Dc85A04Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/tasks/{taskId}/clear"),
        auth: noneAuth,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksDeleteClearTask3Dc85A04Error,
      },
      options,
    );
  }

  /**
   * UnclearTasks a cleared task
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksDeleteClearTaskE382B558Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksDeleteClearTaskE382B558(
    request: Tasks.TasksDeleteClearTaskE382B558Request = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteClearTaskE382B558Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/tasks/clear"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "tasks", value: request.tasks, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksDeleteClearTaskE382B558Error,
      },
      options,
    );
  }

  /**
   * Delete an existing recurring tasks
   *
   * @remarks
   * This will not remove activities that were part of the series and were rescheduled.
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksDeleteRecurringTasks82Deae6FError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksDeleteRecurringTasks82Deae6F(
    request: Tasks.TasksDeleteRecurringTasks82Deae6FRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteRecurringTasks82Deae6FError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/recurring-tasks/{recurringId}"),
        auth: noneAuth,
        pathParams: [{ name: "recurringId", value: request.recurringId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksDeleteRecurringTasks82Deae6FError,
      },
      options,
    );
  }

  /**
   * Delete an existing task
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksDeleteTask79C0B39FError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksDeleteTask79C0B39F(
    request: Tasks.TasksDeleteTask79C0B39FRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteTask79C0B39FError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/tasks/{taskId}"),
        auth: noneAuth,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksDeleteTask79C0B39FError,
      },
      options,
    );
  }

  /**
   * Delete an existing task
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksDeleteTasks1Fef77B8Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksDeleteTasks1Fef77B8(
    request: Tasks.TasksDeleteTasks1Fef77B8Request = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteTasks1Fef77B8Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/tasks"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "tasks", value: request.tasks, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksDeleteTasks1Fef77B8Error,
      },
      options,
    );
  }

  /**
   * Get tasks associations with a given company…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetAssociatedTasksFromCompanyEb48D54FError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetAssociatedTasksFromCompanyEb48D54F(
    request: Tasks.TasksGetAssociatedTasksFromCompanyEb48D54FRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivityOccurrence[],
    Tasks.TasksGetAssociatedTasksFromCompanyEb48D54FError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/companies/{companyId}/associated-tasks"),
        auth: noneAuth,
        pathParams: [{ name: "companyId", value: request.companyId, schema: s.string() }],
        query: [
          { name: "showFor", value: request.showFor, schema: s.optional(s.lazy(() => showForSchema)) },
          { name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivityOccurrenceSchema)),
        },
        errorFactory: Tasks.TasksGetAssociatedTasksFromCompanyEb48D54FError,
      },
      options,
    );
  }

  /**
   * Get all tasks that are associated with a given contact and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetAssociatedTasksFromContact416Bb7A5Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetAssociatedTasksFromContact416Bb7A5(
    request: Tasks.TasksGetAssociatedTasksFromContact416Bb7A5Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivityOccurrence[],
    Tasks.TasksGetAssociatedTasksFromContact416Bb7A5Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-tasks"),
        auth: noneAuth,
        pathParams: [{ name: "contactId", value: request.contactId, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivityOccurrenceSchema)),
        },
        errorFactory: Tasks.TasksGetAssociatedTasksFromContact416Bb7A5Error,
      },
      options,
    );
  }

  /**
   * Get all tasks that are associated with a given contact and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetAssociatedTasksFromGroupDcedde6DError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetAssociatedTasksFromGroupDcedde6D(
    request: Tasks.TasksGetAssociatedTasksFromGroupDcedde6DRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivityOccurrence[],
    Tasks.TasksGetAssociatedTasksFromGroupDcedde6DError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/groups/{groupId}/associated-tasks"),
        auth: noneAuth,
        pathParams: [{ name: "groupId", value: request.groupId, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivityOccurrenceSchema)),
        },
        errorFactory: Tasks.TasksGetAssociatedTasksFromGroupDcedde6DError,
      },
      options,
    );
  }

  /**
   * Get all tasks that are associated with a given opportunity and matching an…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetAssociatedTasksFromOpportunityA2697D87Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetAssociatedTasksFromOpportunityA2697D87(
    request: Tasks.TasksGetAssociatedTasksFromOpportunityA2697D87Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivityOccurrence[],
    Tasks.TasksGetAssociatedTasksFromOpportunityA2697D87Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/{opportunityId}/associated-tasks"),
        auth: noneAuth,
        pathParams: [{ name: "opportunityId", value: request.opportunityId, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivityOccurrenceSchema)),
        },
        errorFactory: Tasks.TasksGetAssociatedTasksFromOpportunityA2697D87Error,
      },
      options,
    );
  }

  /**
   * Get all recurring tasks matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetRecurringTasks662Bb41BError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetRecurringTasks662Bb41B(
    request: Tasks.TasksGetRecurringTasks662Bb41BRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi[],
    Tasks.TasksGetRecurringTasks662Bb41BError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/recurring-tasks"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) },
          {
            name: "restriction",
            value: request.restriction,
            schema: s.optional(s.lazy(() => restrictionSchema)),
          },
          { name: "filterBy", value: request.filterBy, schema: s.optional(s.lazy(() => filterBySchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema)),
        },
        errorFactory: Tasks.TasksGetRecurringTasks662Bb41BError,
      },
      options,
    );
  }

  /**
   * Get a specific recurring tasks
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetRecurringTasks6D8Fb44EError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetRecurringTasks6D8Fb44E(
    request: Tasks.TasksGetRecurringTasks6D8Fb44ERequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi,
    Tasks.TasksGetRecurringTasks6D8Fb44EError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/recurring-tasks/{recurringId}"),
        auth: noneAuth,
        pathParams: [{ name: "recurringId", value: request.recurringId, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema },
        errorFactory: Tasks.TasksGetRecurringTasks6D8Fb44EError,
      },
      options,
    );
  }

  /**
   * Gets the current alarm state for a set of activities the client is tracking…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetTaskAlarmUpdates31784C81Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetTaskAlarmUpdates31784C81(
    request: Tasks.TasksGetTaskAlarmUpdates31784C81Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesAlarmedActivityChanges,
    Tasks.TasksGetTaskAlarmUpdates31784C81Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/tasks/alarms/updates"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "activityIds", value: request.activityIds, schema: s.array(s.string()) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesAlarmedActivityChangesSchema },
        errorFactory: Tasks.TasksGetTaskAlarmUpdates31784C81Error,
      },
      options,
    );
  }

  /**
   * Gets all currently alarmed activities for the logged-in user
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetTaskAlarmsE7125A25Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetTaskAlarmsE7125A25(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesAlarmedActivity[], Tasks.TasksGetTaskAlarmsE7125A25Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/tasks/alarms"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesAlarmedActivitySchema)),
        },
        errorFactory: Tasks.TasksGetTaskAlarmsE7125A25Error,
      },
      options,
    );
  }

  /**
   * Get all activity priorities
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetTaskPriorities7082F9FfError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetTaskPriorities7082F9Ff(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesActivityPriority, Tasks.TasksGetTaskPriorities7082F9FfError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/tasks/priorities"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesActivityPrioritySchema },
        errorFactory: Tasks.TasksGetTaskPriorities7082F9FfError,
      },
      options,
    );
  }

  /**
   * Get all task matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetTasks82532732Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetTasks82532732(
    request: Tasks.TasksGetTasks82532732Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksGetTasks82532732Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/tasks"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivityOccurrenceSchema)),
        },
        errorFactory: Tasks.TasksGetTasks82532732Error,
      },
      options,
    );
  }

  /**
   * Get a a list of task matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetTasks95690A14Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetTasks95690A14(
    request: Tasks.TasksGetTasks95690A14Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksGetTasks95690A14Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/tasks-lists"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "taskIds", value: request.taskIds, schema: s.array(s.string()) },
          { name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivityOccurrenceSchema)),
        },
        errorFactory: Tasks.TasksGetTasks95690A14Error,
      },
      options,
    );
  }

  /**
   * Get a specific tasks
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksGetTasksA7Ae9362Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksGetTasksA7Ae9362(
    request: Tasks.TasksGetTasksA7Ae9362Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksGetTasksA7Ae9362Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/tasks/{taskId}"),
        auth: noneAuth,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [{ name: "format", value: request.format, schema: s.optional(s.lazy(() => formatSchema)) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesActivityOccurrenceSchema },
        errorFactory: Tasks.TasksGetTasksA7Ae9362Error,
      },
      options,
    );
  }

  /**
   * Partially update an already existing recurring tasks
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPatchRecurringTasksAe95Dd6CError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPatchRecurringTasksAe95Dd6C(
    request: Tasks.TasksPatchRecurringTasksAe95Dd6CRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi,
    Tasks.TasksPatchRecurringTasksAe95Dd6CError
  > {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/recurring-tasks/{recurringId}"),
        auth: noneAuth,
        pathParams: [{ name: "recurringId", value: request.recurringId, schema: s.string() }],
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpec2Schema)),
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
        success: { kind: "json", schema: actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema },
        errorFactory: Tasks.TasksPatchRecurringTasksAe95Dd6CError,
      },
      options,
    );
  }

  /**
   * Partially update an existing tasks (Recur Spec will be ignored)
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPatchTasks419Eca90Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPatchTasks419Eca90(
    request: Tasks.TasksPatchTasks419Eca90Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksPatchTasks419Eca90Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/tasks/{taskId}"),
        auth: noneAuth,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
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
            { name: "seriesID", value: request.seriesId, schema: s.optional(s.string()) },
            { name: "originalTime", value: request.originalTime, schema: s.optional(s.dateTime()) },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
            { name: "duration", value: request.duration, schema: s.optional(s.string()) },
            { name: "externalId", value: request.externalId, schema: s.optional(s.string()) },
            { name: "calendarUid", value: request.calendarUid, schema: s.optional(s.string()) },
            { name: "accessorId", value: request.accessorId, schema: s.optional(s.string()) },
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpec2Schema)),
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
        success: { kind: "json", schema: actWebApiModelsActivitiesActivityOccurrenceSchema },
        errorFactory: Tasks.TasksPatchTasks419Eca90Error,
      },
      options,
    );
  }

  /**
   * Create a new recurring tasks
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Tasks.TasksPostRecurringTask6D08C5A4Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPostRecurringTask6D08C5A4(
    request: Tasks.TasksPostRecurringTask6D08C5A4Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi,
    Tasks.TasksPostRecurringTask6D08C5A4Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/recurring-tasks"),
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpec2Schema)),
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
        success: { kind: "json", schema: actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema },
        errorFactory: Tasks.TasksPostRecurringTask6D08C5A4Error,
      },
      options,
    );
  }

  /**
   * Create a new task on behalf of (ScheduleFor)
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Tasks.TasksPostScheduledForActivity8C8B84E3Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPostScheduledForActivity8C8B84E3(
    request: Tasks.TasksPostScheduledForActivity8C8B84E3Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivityOccurrence,
    Tasks.TasksPostScheduledForActivity8C8B84E3Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/organizers/{userId}/tasks"),
        auth: noneAuth,
        pathParams: [{ name: "userId", value: request.userId, schema: s.string() }],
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
            { name: "seriesID", value: request.seriesId, schema: s.optional(s.string()) },
            { name: "originalTime", value: request.originalTime, schema: s.optional(s.dateTime()) },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
            { name: "duration", value: request.duration, schema: s.optional(s.string()) },
            { name: "externalId", value: request.externalId, schema: s.optional(s.string()) },
            { name: "calendarUid", value: request.calendarUid, schema: s.optional(s.string()) },
            { name: "accessorId", value: request.accessorId, schema: s.optional(s.string()) },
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpec2Schema)),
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
        success: { kind: "json", schema: actWebApiModelsActivitiesActivityOccurrenceSchema },
        errorFactory: Tasks.TasksPostScheduledForActivity8C8B84E3Error,
      },
      options,
    );
  }

  /**
   * Create a new tasks (Recur Spec will be ignored)
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Tasks.TasksPostTasks87E31868Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPostTasks87E31868(
    request: Tasks.TasksPostTasks87E31868Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksPostTasks87E31868Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/tasks"),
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
            { name: "seriesID", value: request.seriesId, schema: s.optional(s.string()) },
            { name: "originalTime", value: request.originalTime, schema: s.optional(s.dateTime()) },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
            { name: "duration", value: request.duration, schema: s.optional(s.string()) },
            { name: "externalId", value: request.externalId, schema: s.optional(s.string()) },
            { name: "calendarUid", value: request.calendarUid, schema: s.optional(s.string()) },
            { name: "accessorId", value: request.accessorId, schema: s.optional(s.string()) },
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpec2Schema)),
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
        success: { kind: "json", schema: actWebApiModelsActivitiesActivityOccurrenceSchema },
        errorFactory: Tasks.TasksPostTasks87E31868Error,
      },
      options,
    );
  }

  /**
   * Associate the contact (if it is not already present) to an task
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPutAssociatedTasksFromContact70092312Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutAssociatedTasksFromContact70092312(
    request: Tasks.TasksPutAssociatedTasksFromContact70092312Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivityOccurrence,
    Tasks.TasksPutAssociatedTasksFromContact70092312Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/contacts/{contactId}/associated-tasks/{taskId}"),
        auth: noneAuth,
        pathParams: [
          { name: "contactId", value: request.contactId, schema: s.string() },
          { name: "taskId", value: request.taskId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesActivityOccurrenceSchema },
        errorFactory: Tasks.TasksPutAssociatedTasksFromContact70092312Error,
      },
      options,
    );
  }

  /**
   * Clears all alarms for the current user
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksPutClearAllTaskAlarmsBfab9D20Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutClearAllTaskAlarmsBfab9D20(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksPutClearAllTaskAlarmsBfab9D20Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/clear-all-alarms"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksPutClearAllTaskAlarmsBfab9D20Error,
      },
      options,
    );
  }

  /**
   * Clears alarms for the specified activities
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksPutClearTaskAlarmsMulti6D1600DdError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutClearTaskAlarmsMulti6D1600Dd(
    request: Tasks.TasksPutClearTaskAlarmsMulti6D1600DdRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksPutClearTaskAlarmsMulti6D1600DdError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/clear-alarms"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "ids", value: request.ids, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksPutClearTaskAlarmsMulti6D1600DdError,
      },
      options,
    );
  }

  /**
   * Clears the alarm for a single task.
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPutClearTaskAlarmsA1Bc070FError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutClearTaskAlarmsA1Bc070F(
    request: Tasks.TasksPutClearTaskAlarmsA1Bc070FRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesClearActivity, Tasks.TasksPutClearTaskAlarmsA1Bc070FError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/{id}/clear-alarms"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesClearActivitySchema },
        errorFactory: Tasks.TasksPutClearTaskAlarmsA1Bc070FError,
      },
      options,
    );
  }

  /**
   * History a list of task
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPutClearTask0212212AError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutClearTask0212212A(
    request: Tasks.TasksPutClearTask0212212ARequest = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesClearActivity, Tasks.TasksPutClearTask0212212AError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/clear"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "result",
              value: request.result,
              schema: s.optional(s.lazy(() => actWebApiModelsTasksClearResultTypeSchema)),
            },
            {
              name: "history",
              value: request.history,
              schema: s.optional(s.lazy(() => actWebApiModelsTasksClearTaskHistorySchema)),
            },
            { name: "tasks", value: request.tasks, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesClearActivitySchema },
        errorFactory: Tasks.TasksPutClearTask0212212AError,
      },
      options,
    );
  }

  /**
   * History a task
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPutClearTask4Bc27298Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutClearTask4Bc27298(
    request: Tasks.TasksPutClearTask4Bc27298Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesClearActivity, Tasks.TasksPutClearTask4Bc27298Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/{taskId}/clear"),
        auth: noneAuth,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "result",
              value: request.result,
              schema: s.optional(s.lazy(() => actWebApiModelsTasksClearResultTypeSchema)),
            },
            {
              name: "history",
              value: request.history,
              schema: s.optional(s.lazy(() => actWebApiModelsTasksClearTaskHistorySchema)),
            },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsActivitiesClearActivitySchema },
        errorFactory: Tasks.TasksPutClearTask4Bc27298Error,
      },
      options,
    );
  }

  /**
   * Duplicate a list of task
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPutDuplicateTasks207483BeError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutDuplicateTasks207483Be(
    request: Tasks.TasksPutDuplicateTasks207483BeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksPutDuplicateTasks207483BeError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/duplicate"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "tasks", value: request.tasks, schema: s.optional(s.array(s.string())) }],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivityOccurrenceSchema)),
        },
        errorFactory: Tasks.TasksPutDuplicateTasks207483BeError,
      },
      options,
    );
  }

  /**
   * Duplicate task
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPutDuplicateTasks315F2Fb1Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutDuplicateTasks315F2Fb1(
    request: Tasks.TasksPutDuplicateTasks315F2Fb1Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksPutDuplicateTasks315F2Fb1Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/{taskId}/duplicate"),
        auth: noneAuth,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsActivitiesActivityOccurrenceSchema)),
        },
        errorFactory: Tasks.TasksPutDuplicateTasks315F2Fb1Error,
      },
      options,
    );
  }

  /**
   * Marks all active snoozes as read for the current user
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksPutMarkAllTaskSnoozeAlarmsRead25Db106BError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutMarkAllTaskSnoozeAlarmsRead25Db106B(
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksPutMarkAllTaskSnoozeAlarmsRead25Db106BError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/alarms/mark-all-snooze-read"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksPutMarkAllTaskSnoozeAlarmsRead25Db106BError,
      },
      options,
    );
  }

  /**
   * Marks active snoozes as read for the specified activities
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86(
    request: Tasks.TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Request = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/alarms/mark-snooze-read"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "activityIds", value: request.activityIds, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Error,
      },
      options,
    );
  }

  /**
   * Update an already existing recurring tasks
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPutRecurringTask0777Aa11Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutRecurringTask0777Aa11(
    request: Tasks.TasksPutRecurringTask0777Aa11Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi,
    Tasks.TasksPutRecurringTask0777Aa11Error
  > {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/recurring-tasks/{recurringId}"),
        auth: noneAuth,
        pathParams: [{ name: "recurringId", value: request.recurringId, schema: s.string() }],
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpec2Schema)),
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
        success: { kind: "json", schema: actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema },
        errorFactory: Tasks.TasksPutRecurringTask0777Aa11Error,
      },
      options,
    );
  }

  /**
   * Modify an existing task on behalf of (ScheduleFor)
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksPutScheduledForActivity625FbbdcError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutScheduledForActivity625Fbbdc(
    request: Tasks.TasksPutScheduledForActivity625FbbdcRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksPutScheduledForActivity625FbbdcError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/organizers/{userId}/tasks/{taskId}"),
        auth: noneAuth,
        pathParams: [
          { name: "taskId", value: request.taskId, schema: s.string() },
          { name: "userId", value: request.userId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksPutScheduledForActivity625FbbdcError,
      },
      options,
    );
  }

  /**
   * Snoozes the alarms for the specified activities
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Tasks.TasksPutSnoozeTaskAlarms0Badf053Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutSnoozeTaskAlarms0Badf053(
    request: Tasks.TasksPutSnoozeTaskAlarms0Badf053Request = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Tasks.TasksPutSnoozeTaskAlarms0Badf053Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/alarms/snooze"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "activityIds", value: request.activityIds, schema: s.optional(s.array(s.string())) },
            { name: "snoozeMinutes", value: request.snoozeMinutes, schema: s.optional(s.int()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Tasks.TasksPutSnoozeTaskAlarms0Badf053Error,
      },
      options,
    );
  }

  /**
   * Update an already existing task (Recur Spec will be ignored)
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Tasks.TasksPutTasksF1B2C288Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  tasksPutTasksF1B2C288(
    request: Tasks.TasksPutTasksF1B2C288Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksPutTasksF1B2C288Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/tasks/{taskId}"),
        auth: noneAuth,
        pathParams: [{ name: "taskId", value: request.taskId, schema: s.string() }],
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
            { name: "seriesID", value: request.seriesId, schema: s.optional(s.string()) },
            { name: "originalTime", value: request.originalTime, schema: s.optional(s.dateTime()) },
            { name: "startTime", value: request.startTime, schema: s.optional(s.dateTime()) },
            { name: "endTime", value: request.endTime, schema: s.optional(s.dateTime()) },
            { name: "duration", value: request.duration, schema: s.optional(s.string()) },
            { name: "externalId", value: request.externalId, schema: s.optional(s.string()) },
            { name: "calendarUid", value: request.calendarUid, schema: s.optional(s.string()) },
            { name: "accessorId", value: request.accessorId, schema: s.optional(s.string()) },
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
              schema: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema)),
            },
            { name: "bannerColor", value: request.bannerColor, schema: s.optional(s.string()) },
            { name: "details", value: request.details, schema: s.optional(s.string()) },
            { name: "subject", value: request.subject, schema: s.optional(s.string()) },
            {
              name: "recurSpec",
              value: request.recurSpec,
              schema: s.optional(s.lazy(() => actWebApiModelsActivitiesRecurSpec2Schema)),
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
        success: { kind: "json", schema: actWebApiModelsActivitiesActivityOccurrenceSchema },
        errorFactory: Tasks.TasksPutTasksF1B2C288Error,
      },
      options,
    );
  }
}

export namespace Tasks {
  export type TasksDeleteAssociatedTasksFromContactB922C336Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** The unique identifier (id) for a given task. */
    taskId: string;
  };

  export class TasksDeleteAssociatedTasksFromContactB922C336Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksDeleteAssociatedTasksFromContactB922C336Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksDeleteClearTask3Dc85A04Request = {
    /** The unique identifier (id) for a given tasks. */
    taskId: string;
  };

  export class TasksDeleteClearTask3Dc85A04Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksDeleteClearTask3Dc85A04Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksDeleteClearTaskE382B558Request = {
    /** List of tasks identifiers. */
    tasks?: string[];
  };

  export class TasksDeleteClearTaskE382B558Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksDeleteClearTaskE382B558Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksDeleteRecurringTasks82Deae6FRequest = {
    /** The unique identifier (id) for a given recurring tasks. */
    recurringId: string;
  };

  export class TasksDeleteRecurringTasks82Deae6FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksDeleteRecurringTasks82Deae6FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksDeleteTask79C0B39FRequest = {
    /** A unique identifier (id) for a given task. */
    taskId: string;
  };

  export class TasksDeleteTask79C0B39FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksDeleteTask79C0B39FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksDeleteTasks1Fef77B8Request = {
    /** List of tasks identifiers. */
    tasks?: string[];
  };

  export class TasksDeleteTasks1Fef77B8Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksDeleteTasks1Fef77B8Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetAssociatedTasksFromCompanyEb48D54FRequest = {
    /** The unique identifier (id) for a given company that is associated with a task. */
    companyId: string;
    /**
     * Filtering based on associations: 0 = All associations, 1 = Company associations, 2 = Company
     * contact associations.
     */
    showFor?: ShowFor;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class TasksGetAssociatedTasksFromCompanyEb48D54FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetAssociatedTasksFromCompanyEb48D54FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetAssociatedTasksFromContact416Bb7A5Request = {
    /** The unique identifier (id) for a given contact that is associated with a tasks. */
    contactId: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class TasksGetAssociatedTasksFromContact416Bb7A5Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetAssociatedTasksFromContact416Bb7A5Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetAssociatedTasksFromGroupDcedde6DRequest = {
    /** The unique identifier (id) for a given group that is associated with a tasks. */
    groupId: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class TasksGetAssociatedTasksFromGroupDcedde6DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetAssociatedTasksFromGroupDcedde6DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetAssociatedTasksFromOpportunityA2697D87Request = {
    /** The unique identifier (id) for a given opportunity that is associated with a task. */
    opportunityId: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class TasksGetAssociatedTasksFromOpportunityA2697D87Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetAssociatedTasksFromOpportunityA2697D87Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetRecurringTasks662Bb41BRequest = {
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
    /**
     * Controls how each recurring series is represented: All (every occurrence), FirstOccurrence
     * (the first occurrence of each series - the default), or FirstUnclearedOccurrence (the first
     * uncleared occurrence). Defaults to FirstOccurrence.
     */
    restriction?: Restriction;
    /**
     * Controls how a startTime filter is interpreted: InRange (the default - the filter selects
     * occurrences in the range, so a series spanning several ranges is returned once per range) or
     * InSeries (the filter is applied to the first occurrence of the whole series, so each series
     * is returned only from the range containing its first occurrence). InSeries requires a
     * startTime filter and cannot be combined with restriction=FirstUnclearedOccurrence.
     */
    filterBy?: FilterBy;
  };

  export class TasksGetRecurringTasks662Bb41BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetRecurringTasks662Bb41BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetRecurringTasks6D8Fb44ERequest = {
    /** The unique identifier (id) for a given recurring tasks. */
    recurringId: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class TasksGetRecurringTasks6D8Fb44EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetRecurringTasks6D8Fb44EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetTaskAlarmUpdates31784C81Request = {
    /** The activity IDs to check. */
    activityIds: string[];
  };

  export class TasksGetTaskAlarmUpdates31784C81Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetTaskAlarmUpdates31784C81Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class TasksGetTaskAlarmsE7125A25Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetTaskAlarmsE7125A25Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class TasksGetTaskPriorities7082F9FfError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetTaskPriorities7082F9FfError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetTasks82532732Request = {
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class TasksGetTasks82532732Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetTasks82532732Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetTasks95690A14Request = {
    /** An array of unique identifier (id) for a given tasks. */
    taskIds: string[];
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class TasksGetTasks95690A14Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetTasks95690A14Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksGetTasksA7Ae9362Request = {
    /** The unique identifier (id) for a given tasks. */
    taskId: string;
    /**
     * Specifics different formats that the API can convert the details ((RichText (Default),
     * PlainText, and HyperText).
     */
    format?: Format;
  };

  export class TasksGetTasksA7Ae9362Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksGetTasksA7Ae9362Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPatchRecurringTasksAe95Dd6CRequest = {
    /** The unique identifier (id) for a given recurring tasks. */
    recurringId: string;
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
    attachment?: ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpec2;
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

  export class TasksPatchRecurringTasksAe95Dd6CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPatchRecurringTasksAe95Dd6CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPatchTasks419Eca90Request = {
    /** The unique identifier (id) for a given tasks. */
    taskId: string;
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
    /** Turns on/off an alarm for this activity. */
    isAlarmed?: boolean;
    /**
     * Indicates the number of minutes the alarm will sounds before an activity is scheduled to
     * start.
     */
    leadMinutes?: number;
    alarmDue?: string;
    /**
     * A unique identifier that represents the activity. The id that is returned is based on if it
     * is a recurring or not. Recurrent activity: RecurSourceActivityId or Single Occurence
     * activity: ActivityID
     */
    seriesId?: string;
    /** Gets the date and time for which this activity was originally scheduled. */
    originalTime?: Date;
    /** The time the activity is to begin */
    startTime?: Date;
    /** The time the activity is to end */
    endTime?: Date;
    /**
     * The difference between the start time and end time of the
     * {act.web.api.models.Activities.ActivityOccurrence}.
     */
    duration?: string;
    /** Provides a unique identifier to an external system. */
    externalId?: string;
    /** Provides a unique calendar uid, common for all invited users. */
    calendarUid?: string;
    /** The unique id of the activity accessor who's view of the this. */
    accessorId?: string;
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
    attachment?: ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpec2;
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

  export class TasksPatchTasks419Eca90Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPatchTasks419Eca90Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPostRecurringTask6D08C5A4Request = {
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
    attachment?: ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpec2;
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

  export class TasksPostRecurringTask6D08C5A4Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPostRecurringTask6D08C5A4Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPostScheduledForActivity8C8B84E3Request = {
    /** The unique identifier (id) for the user that is organizing the task (ScheduledFor). */
    userId: string;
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
    /** Turns on/off an alarm for this activity. */
    isAlarmed?: boolean;
    /**
     * Indicates the number of minutes the alarm will sounds before an activity is scheduled to
     * start.
     */
    leadMinutes?: number;
    alarmDue?: string;
    /**
     * A unique identifier that represents the activity. The id that is returned is based on if it
     * is a recurring or not. Recurrent activity: RecurSourceActivityId or Single Occurence
     * activity: ActivityID
     */
    seriesId?: string;
    /** Gets the date and time for which this activity was originally scheduled. */
    originalTime?: Date;
    /** The time the activity is to begin */
    startTime?: Date;
    /** The time the activity is to end */
    endTime?: Date;
    /**
     * The difference between the start time and end time of the
     * {act.web.api.models.Activities.ActivityOccurrence}.
     */
    duration?: string;
    /** Provides a unique identifier to an external system. */
    externalId?: string;
    /** Provides a unique calendar uid, common for all invited users. */
    calendarUid?: string;
    /** The unique id of the activity accessor who's view of the this. */
    accessorId?: string;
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
    attachment?: ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpec2;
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

  export class TasksPostScheduledForActivity8C8B84E3Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPostScheduledForActivity8C8B84E3Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPostTasks87E31868Request = {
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
    /** Turns on/off an alarm for this activity. */
    isAlarmed?: boolean;
    /**
     * Indicates the number of minutes the alarm will sounds before an activity is scheduled to
     * start.
     */
    leadMinutes?: number;
    alarmDue?: string;
    /**
     * A unique identifier that represents the activity. The id that is returned is based on if it
     * is a recurring or not. Recurrent activity: RecurSourceActivityId or Single Occurence
     * activity: ActivityID
     */
    seriesId?: string;
    /** Gets the date and time for which this activity was originally scheduled. */
    originalTime?: Date;
    /** The time the activity is to begin */
    startTime?: Date;
    /** The time the activity is to end */
    endTime?: Date;
    /**
     * The difference between the start time and end time of the
     * {act.web.api.models.Activities.ActivityOccurrence}.
     */
    duration?: string;
    /** Provides a unique identifier to an external system. */
    externalId?: string;
    /** Provides a unique calendar uid, common for all invited users. */
    calendarUid?: string;
    /** The unique id of the activity accessor who's view of the this. */
    accessorId?: string;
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
    attachment?: ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpec2;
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

  export class TasksPostTasks87E31868Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPostTasks87E31868Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutAssociatedTasksFromContact70092312Request = {
    /** The unique identifier (id) for a given contact. */
    contactId: string;
    /** The unique identifier (id) for a given task. */
    taskId: string;
  };

  export class TasksPutAssociatedTasksFromContact70092312Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutAssociatedTasksFromContact70092312Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class TasksPutClearAllTaskAlarmsBfab9D20Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutClearAllTaskAlarmsBfab9D20Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutClearTaskAlarmsMulti6D1600DdRequest = {
    /**
     * IDs of the alarms to clear. Accepts either the 44-character composite format (activityId +
     * MMddyyyy, as returned by the alarms endpoint) or a plain 36-character GUID (activityId only).
     * When a GUID-only ID is provided, all occurrences of that activity within the configured
     * search range are cleared.
     */
    ids?: string[];
  };

  export class TasksPutClearTaskAlarmsMulti6D1600DdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutClearTaskAlarmsMulti6D1600DdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutClearTaskAlarmsA1Bc070FRequest = {
    /**
     * The alarm identifier — either the 44-character composite format (activityId+MMddyyyy) or a
     * plain 36-character activity GUID.
     */
    id: string;
  };

  export class TasksPutClearTaskAlarmsA1Bc070FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutClearTaskAlarmsA1Bc070FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutClearTask0212212ARequest = {
    result?: ActWebApiModelsTasksClearResultType;
    /** Creates a history when clearing an activity */
    history?: ActWebApiModelsTasksClearTaskHistory;
    /** List of tasks identifiers. */
    tasks?: string[];
  };

  export class TasksPutClearTask0212212AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutClearTask0212212AError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutClearTask4Bc27298Request = {
    /** The unique identifier (id) for a given tasks. */
    taskId: string;
    result?: ActWebApiModelsTasksClearResultType;
    /** Creates a history when clearing an activity */
    history?: ActWebApiModelsTasksClearTaskHistory;
  };

  export class TasksPutClearTask4Bc27298Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutClearTask4Bc27298Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutDuplicateTasks207483BeRequest = {
    /** List of tasks identifiers. */
    tasks?: string[];
  };

  export class TasksPutDuplicateTasks207483BeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutDuplicateTasks207483BeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutDuplicateTasks315F2Fb1Request = {
    /** The unique identifier (id) for a given tasks. */
    taskId: string;
  };

  export class TasksPutDuplicateTasks315F2Fb1Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutDuplicateTasks315F2Fb1Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class TasksPutMarkAllTaskSnoozeAlarmsRead25Db106BError extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutMarkAllTaskSnoozeAlarmsRead25Db106BError> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Request = {
    /**
     * The ActivityID values of the activities to act on. Corresponds to the ActivityID field
     * returned by the alarm endpoints.
     */
    activityIds?: string[];
  };

  export class TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutRecurringTask0777Aa11Request = {
    /** The unique identifier (id) for a given recurring tasks. */
    recurringId: string;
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
    attachment?: ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpec2;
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

  export class TasksPutRecurringTask0777Aa11Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutRecurringTask0777Aa11Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutScheduledForActivity625FbbdcRequest = {
    /** The unique identifier (id) for a given task. */
    taskId: string;
    /** The unique identifier (id) for the user that is organizing the task (ScheduledFor). */
    userId: string;
  };

  export class TasksPutScheduledForActivity625FbbdcError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutScheduledForActivity625FbbdcError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutSnoozeTaskAlarms0Badf053Request = {
    /**
     * The ActivityID values of the activities whose alarms should be snoozed. Corresponds to the
     * ActivityID field returned by the alarm endpoints.
     */
    activityIds?: string[];
    /** The number of minutes to snooze the alarms for. */
    snoozeMinutes?: number;
  };

  export class TasksPutSnoozeTaskAlarms0Badf053Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutSnoozeTaskAlarms0Badf053Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type TasksPutTasksF1B2C288Request = {
    /** The unique identifier (id) for a given task. */
    taskId: string;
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
    /** Turns on/off an alarm for this activity. */
    isAlarmed?: boolean;
    /**
     * Indicates the number of minutes the alarm will sounds before an activity is scheduled to
     * start.
     */
    leadMinutes?: number;
    alarmDue?: string;
    /**
     * A unique identifier that represents the activity. The id that is returned is based on if it
     * is a recurring or not. Recurrent activity: RecurSourceActivityId or Single Occurence
     * activity: ActivityID
     */
    seriesId?: string;
    /** Gets the date and time for which this activity was originally scheduled. */
    originalTime?: Date;
    /** The time the activity is to begin */
    startTime?: Date;
    /** The time the activity is to end */
    endTime?: Date;
    /**
     * The difference between the start time and end time of the
     * {act.web.api.models.Activities.ActivityOccurrence}.
     */
    duration?: string;
    /** Provides a unique identifier to an external system. */
    externalId?: string;
    /** Provides a unique calendar uid, common for all invited users. */
    calendarUid?: string;
    /** The unique id of the activity accessor who's view of the this. */
    accessorId?: string;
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
    attachment?: ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi;
    /** The banner color. */
    bannerColor?: string;
    /** Additional detailed information about the activity. */
    details?: string;
    /** A description of the action to be completed. */
    subject?: string;
    /** The recurrence pattern for the activity. */
    recurSpec?: ActWebApiModelsActivitiesRecurSpec2;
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

  export class TasksPutTasksF1B2C288Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<TasksPutTasksF1B2C288Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
