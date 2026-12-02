<!-- Generated file — do not edit; regenerated with the SDK. -->

# Tasks — operations

Accessor: `client.tasks` · Source: `src/resources/tasks.ts` · 37 operations · Request and error types: namespace `Tasks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### tasksDeleteAssociatedTasksFromContactB922C336

- **Signature**: `tasksDeleteAssociatedTasksFromContactB922C336(request: Tasks.TasksDeleteAssociatedTasksFromContactB922C336Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteAssociatedTasksFromContactB922C336Error>`
- **Wire**: `DELETE /api/contacts/{contactId}/associated-tasks/{taskId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksDeleteAssociatedTasksFromContactB922C336Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksDeleteAssociatedTasksFromContactB922C336Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `taskId` | `path` | `string` | yes |

### tasksDeleteClearTask3Dc85A04

- **Signature**: `tasksDeleteClearTask3Dc85A04(request: Tasks.TasksDeleteClearTask3Dc85A04Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteClearTask3Dc85A04Error>`
- **Wire**: `DELETE /api/tasks/{taskId}/clear`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksDeleteClearTask3Dc85A04Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksDeleteClearTask3Dc85A04Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

### tasksDeleteClearTaskE382B558

- **Signature**: `tasksDeleteClearTaskE382B558(request?: Tasks.TasksDeleteClearTaskE382B558Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteClearTaskE382B558Error>`
- **Wire**: `DELETE /api/tasks/clear`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksDeleteClearTaskE382B558Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksDeleteClearTaskE382B558Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tasks` | `form` | `string[]` | no |

### tasksDeleteRecurringTasks82Deae6F

- **Signature**: `tasksDeleteRecurringTasks82Deae6F(request: Tasks.TasksDeleteRecurringTasks82Deae6FRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteRecurringTasks82Deae6FError>`
- **Wire**: `DELETE /api/recurring-tasks/{recurringId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksDeleteRecurringTasks82Deae6FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksDeleteRecurringTasks82Deae6FRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recurringId` | `path` | `string` | yes |

### tasksDeleteTask79C0B39F

- **Signature**: `tasksDeleteTask79C0B39F(request: Tasks.TasksDeleteTask79C0B39FRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteTask79C0B39FError>`
- **Wire**: `DELETE /api/tasks/{taskId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksDeleteTask79C0B39FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksDeleteTask79C0B39FRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

### tasksDeleteTasks1Fef77B8

- **Signature**: `tasksDeleteTasks1Fef77B8(request?: Tasks.TasksDeleteTasks1Fef77B8Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksDeleteTasks1Fef77B8Error>`
- **Wire**: `DELETE /api/tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksDeleteTasks1Fef77B8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksDeleteTasks1Fef77B8Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tasks` | `form` | `string[]` | no |

### tasksGetAssociatedTasksFromCompanyEb48D54F

- **Signature**: `tasksGetAssociatedTasksFromCompanyEb48D54F(request: Tasks.TasksGetAssociatedTasksFromCompanyEb48D54FRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksGetAssociatedTasksFromCompanyEb48D54FError>`
- **Wire**: `GET /api/companies/{companyId}/associated-tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetAssociatedTasksFromCompanyEb48D54FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetAssociatedTasksFromCompanyEb48D54FRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `showFor` | `query` | `ShowFor` | no |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ShowFor` | `showForSchema` | `src/models/show-for.ts` |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksGetAssociatedTasksFromContact416Bb7A5

- **Signature**: `tasksGetAssociatedTasksFromContact416Bb7A5(request: Tasks.TasksGetAssociatedTasksFromContact416Bb7A5Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksGetAssociatedTasksFromContact416Bb7A5Error>`
- **Wire**: `GET /api/contacts/{contactId}/associated-tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetAssociatedTasksFromContact416Bb7A5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetAssociatedTasksFromContact416Bb7A5Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksGetAssociatedTasksFromGroupDcedde6D

- **Signature**: `tasksGetAssociatedTasksFromGroupDcedde6D(request: Tasks.TasksGetAssociatedTasksFromGroupDcedde6DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksGetAssociatedTasksFromGroupDcedde6DError>`
- **Wire**: `GET /api/groups/{groupId}/associated-tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetAssociatedTasksFromGroupDcedde6DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetAssociatedTasksFromGroupDcedde6DRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksGetAssociatedTasksFromOpportunityA2697D87

- **Signature**: `tasksGetAssociatedTasksFromOpportunityA2697D87(request: Tasks.TasksGetAssociatedTasksFromOpportunityA2697D87Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksGetAssociatedTasksFromOpportunityA2697D87Error>`
- **Wire**: `GET /api/opportunities/{opportunityId}/associated-tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetAssociatedTasksFromOpportunityA2697D87Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetAssociatedTasksFromOpportunityA2697D87Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksGetRecurringTasks662Bb41B

- **Signature**: `tasksGetRecurringTasks662Bb41B(request?: Tasks.TasksGetRecurringTasks662Bb41BRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi[], Tasks.TasksGetRecurringTasks662Bb41BError>`
- **Wire**: `GET /api/recurring-tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetRecurringTasks662Bb41BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetRecurringTasks662Bb41BRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `Format` | no |
| `restriction` | `query` | `Restriction` | no |
| `filterBy` | `query` | `FilterBy` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `Restriction` | `restrictionSchema` | `src/models/restriction.ts` |
| `FilterBy` | `filterBySchema` | `src/models/filter-by.ts` |
| `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi` | `actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema` | `src/models/act-web-api-models-activities-activity-series-act-web-api-tasks-api.ts` |

### tasksGetRecurringTasks6D8Fb44E

- **Signature**: `tasksGetRecurringTasks6D8Fb44E(request: Tasks.TasksGetRecurringTasks6D8Fb44ERequest, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi, Tasks.TasksGetRecurringTasks6D8Fb44EError>`
- **Wire**: `GET /api/recurring-tasks/{recurringId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetRecurringTasks6D8Fb44EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetRecurringTasks6D8Fb44ERequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recurringId` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi` | `actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema` | `src/models/act-web-api-models-activities-activity-series-act-web-api-tasks-api.ts` |

### tasksGetTaskAlarmUpdates31784C81

- **Signature**: `tasksGetTaskAlarmUpdates31784C81(request: Tasks.TasksGetTaskAlarmUpdates31784C81Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesAlarmedActivityChanges, Tasks.TasksGetTaskAlarmUpdates31784C81Error>`
- **Wire**: `GET /api/tasks/alarms/updates`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesAlarmedActivityChanges`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetTaskAlarmUpdates31784C81Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetTaskAlarmUpdates31784C81Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `activityIds` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsActivitiesAlarmedActivityChanges` | `actWebApiModelsActivitiesAlarmedActivityChangesSchema` | `src/models/act-web-api-models-activities-alarmed-activity-changes.ts` |

### tasksGetTaskAlarmsE7125A25

- **Signature**: `tasksGetTaskAlarmsE7125A25(options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesAlarmedActivity[], Tasks.TasksGetTaskAlarmsE7125A25Error>`
- **Wire**: `GET /api/tasks/alarms`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesAlarmedActivity[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetTaskAlarmsE7125A25Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsActivitiesAlarmedActivity` | `actWebApiModelsActivitiesAlarmedActivitySchema` | `src/models/act-web-api-models-activities-alarmed-activity.ts` |

### tasksGetTaskPriorities7082F9Ff

- **Signature**: `tasksGetTaskPriorities7082F9Ff(options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityPriority, Tasks.TasksGetTaskPriorities7082F9FfError>`
- **Wire**: `GET /api/tasks/priorities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivityPriority`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetTaskPriorities7082F9FfError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsActivitiesActivityPriority` | `actWebApiModelsActivitiesActivityPrioritySchema` | `src/models/act-web-api-models-activities-activity-priority.ts` |

### tasksGetTasks82532732

- **Signature**: `tasksGetTasks82532732(request?: Tasks.TasksGetTasks82532732Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksGetTasks82532732Error>`
- **Wire**: `GET /api/tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetTasks82532732Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetTasks82532732Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksGetTasks95690A14

- **Signature**: `tasksGetTasks95690A14(request: Tasks.TasksGetTasks95690A14Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksGetTasks95690A14Error>`
- **Wire**: `GET /api/tasks-lists`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetTasks95690A14Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetTasks95690A14Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskIds` | `query` | `string[]` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksGetTasksA7Ae9362

- **Signature**: `tasksGetTasksA7Ae9362(request: Tasks.TasksGetTasksA7Ae9362Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksGetTasksA7Ae9362Error>`
- **Wire**: `GET /api/tasks/{taskId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksGetTasksA7Ae9362Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksGetTasksA7Ae9362Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksPatchRecurringTasksAe95Dd6C

- **Signature**: `tasksPatchRecurringTasksAe95Dd6C(request: Tasks.TasksPatchRecurringTasksAe95Dd6CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi, Tasks.TasksPatchRecurringTasksAe95Dd6CError>`
- **Wire**: `PATCH /api/recurring-tasks/{recurringId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPatchRecurringTasksAe95Dd6CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPatchRecurringTasksAe95Dd6CRequest` (43):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recurringId` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |
| `id` | `form` | `string` | no |
| `isCleared` | `form` | `boolean` | no |
| `isAlarmCleared` | `form` | `boolean` | no |
| `isAlarmed` | `form` | `boolean` | no |
| `leadMinutes` | `form` | `number` | no |
| `alarmDue` | `form` | `string` | no |
| `originalTime` | `form` | `Date` (date-time) | no |
| `startTime` | `form` | `Date` (date-time) | no |
| `endTime` | `form` | `Date` (date-time) | no |
| `externalId` | `form` | `string` | no |
| `calendarUid` | `form` | `string` | no |
| `duration` | `form` | `string` | no |
| `durationDisplay` | `form` | `string` | no |
| `location` | `form` | `string` | no |
| `isTimeless` | `form` | `boolean` | no |
| `isAllDay` | `form` | `boolean` | no |
| `isPrivate` | `form` | `boolean` | no |
| `isRecurring` | `form` | `boolean` | no |
| `activityPriorityId` | `form` | `number` | no |
| `activityPriorityName` | `form` | `string` | no |
| `activityTypeId` | `form` | `number` | no |
| `activityTypeName` | `form` | `string` | no |
| `attachment` | `form` | `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | no |
| `bannerColor` | `form` | `string` | no |
| `details` | `form` | `string` | no |
| `subject` | `form` | `string` | no |
| `recurSpec` | `form` | `ActWebApiModelsActivitiesRecurSpec2` | no |
| `created` | `form` | `Date` (date-time) | no |
| `edited` | `form` | `Date` (date-time) | no |
| `scheduledById` | `form` | `string` | no |
| `scheduledBy` | `form` | `string` | no |
| `scheduledForId` | `form` | `string` | no |
| `scheduledFor` | `form` | `string` | no |
| `scheduledWithCompany` | `form` | `string` | no |
| `scheduledWithEmail` | `form` | `string` | no |
| `scheduledWithPhone` | `form` | `string` | no |
| `scheduledWithPhoneExt` | `form` | `string` | no |
| `companies` | `form` | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | `actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema` | `src/models/act-web-api-models-attachments-attachment1-act-web-api-tasks-api.ts` |
| `ActWebApiModelsActivitiesRecurSpec2` | `actWebApiModelsActivitiesRecurSpec2Schema` | `src/models/act-web-api-models-activities-recur-spec2.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi` | `actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema` | `src/models/act-web-api-models-activities-activity-series-act-web-api-tasks-api.ts` |

### tasksPatchTasks419Eca90

- **Signature**: `tasksPatchTasks419Eca90(request: Tasks.TasksPatchTasks419Eca90Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksPatchTasks419Eca90Error>`
- **Wire**: `PATCH /api/tasks/{taskId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPatchTasks419Eca90Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPatchTasks419Eca90Request` (44):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | — | `string` | yes |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `isCleared` | `form` | — | `boolean` | no |
| `isAlarmCleared` | `form` | — | `boolean` | no |
| `isAlarmed` | `form` | — | `boolean` | no |
| `leadMinutes` | `form` | — | `number` | no |
| `alarmDue` | `form` | — | `string` | no |
| `seriesId` | `form` | `seriesID` | `string` | no |
| `originalTime` | `form` | — | `Date` (date-time) | no |
| `startTime` | `form` | — | `Date` (date-time) | no |
| `endTime` | `form` | — | `Date` (date-time) | no |
| `duration` | `form` | — | `string` | no |
| `externalId` | `form` | — | `string` | no |
| `calendarUid` | `form` | — | `string` | no |
| `accessorId` | `form` | — | `string` | no |
| `location` | `form` | — | `string` | no |
| `isTimeless` | `form` | — | `boolean` | no |
| `isAllDay` | `form` | — | `boolean` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `isRecurring` | `form` | — | `boolean` | no |
| `activityPriorityId` | `form` | — | `number` | no |
| `activityPriorityName` | `form` | — | `string` | no |
| `activityTypeId` | `form` | — | `number` | no |
| `activityTypeName` | `form` | — | `string` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | no |
| `bannerColor` | `form` | — | `string` | no |
| `details` | `form` | — | `string` | no |
| `subject` | `form` | — | `string` | no |
| `recurSpec` | `form` | — | `ActWebApiModelsActivitiesRecurSpec2` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `scheduledById` | `form` | — | `string` | no |
| `scheduledBy` | `form` | — | `string` | no |
| `scheduledForId` | `form` | — | `string` | no |
| `scheduledFor` | `form` | — | `string` | no |
| `scheduledWithCompany` | `form` | — | `string` | no |
| `scheduledWithEmail` | `form` | — | `string` | no |
| `scheduledWithPhone` | `form` | — | `string` | no |
| `scheduledWithPhoneExt` | `form` | — | `string` | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | `actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema` | `src/models/act-web-api-models-attachments-attachment1-act-web-api-tasks-api.ts` |
| `ActWebApiModelsActivitiesRecurSpec2` | `actWebApiModelsActivitiesRecurSpec2Schema` | `src/models/act-web-api-models-activities-recur-spec2.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksPostRecurringTask6D08C5A4

- **Signature**: `tasksPostRecurringTask6D08C5A4(request?: Tasks.TasksPostRecurringTask6D08C5A4Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi, Tasks.TasksPostRecurringTask6D08C5A4Error>`
- **Wire**: `POST /api/recurring-tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPostRecurringTask6D08C5A4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPostRecurringTask6D08C5A4Request` (42):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `Format` | no |
| `id` | `form` | `string` | no |
| `isCleared` | `form` | `boolean` | no |
| `isAlarmCleared` | `form` | `boolean` | no |
| `isAlarmed` | `form` | `boolean` | no |
| `leadMinutes` | `form` | `number` | no |
| `alarmDue` | `form` | `string` | no |
| `originalTime` | `form` | `Date` (date-time) | no |
| `startTime` | `form` | `Date` (date-time) | no |
| `endTime` | `form` | `Date` (date-time) | no |
| `externalId` | `form` | `string` | no |
| `calendarUid` | `form` | `string` | no |
| `duration` | `form` | `string` | no |
| `durationDisplay` | `form` | `string` | no |
| `location` | `form` | `string` | no |
| `isTimeless` | `form` | `boolean` | no |
| `isAllDay` | `form` | `boolean` | no |
| `isPrivate` | `form` | `boolean` | no |
| `isRecurring` | `form` | `boolean` | no |
| `activityPriorityId` | `form` | `number` | no |
| `activityPriorityName` | `form` | `string` | no |
| `activityTypeId` | `form` | `number` | no |
| `activityTypeName` | `form` | `string` | no |
| `attachment` | `form` | `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | no |
| `bannerColor` | `form` | `string` | no |
| `details` | `form` | `string` | no |
| `subject` | `form` | `string` | no |
| `recurSpec` | `form` | `ActWebApiModelsActivitiesRecurSpec2` | no |
| `created` | `form` | `Date` (date-time) | no |
| `edited` | `form` | `Date` (date-time) | no |
| `scheduledById` | `form` | `string` | no |
| `scheduledBy` | `form` | `string` | no |
| `scheduledForId` | `form` | `string` | no |
| `scheduledFor` | `form` | `string` | no |
| `scheduledWithCompany` | `form` | `string` | no |
| `scheduledWithEmail` | `form` | `string` | no |
| `scheduledWithPhone` | `form` | `string` | no |
| `scheduledWithPhoneExt` | `form` | `string` | no |
| `companies` | `form` | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | `actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema` | `src/models/act-web-api-models-attachments-attachment1-act-web-api-tasks-api.ts` |
| `ActWebApiModelsActivitiesRecurSpec2` | `actWebApiModelsActivitiesRecurSpec2Schema` | `src/models/act-web-api-models-activities-recur-spec2.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi` | `actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema` | `src/models/act-web-api-models-activities-activity-series-act-web-api-tasks-api.ts` |

### tasksPostScheduledForActivity8C8B84E3

- **Signature**: `tasksPostScheduledForActivity8C8B84E3(request: Tasks.TasksPostScheduledForActivity8C8B84E3Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksPostScheduledForActivity8C8B84E3Error>`
- **Wire**: `POST /api/organizers/{userId}/tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPostScheduledForActivity8C8B84E3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPostScheduledForActivity8C8B84E3Request` (44):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userId` | `path` | — | `string` | yes |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `isCleared` | `form` | — | `boolean` | no |
| `isAlarmCleared` | `form` | — | `boolean` | no |
| `isAlarmed` | `form` | — | `boolean` | no |
| `leadMinutes` | `form` | — | `number` | no |
| `alarmDue` | `form` | — | `string` | no |
| `seriesId` | `form` | `seriesID` | `string` | no |
| `originalTime` | `form` | — | `Date` (date-time) | no |
| `startTime` | `form` | — | `Date` (date-time) | no |
| `endTime` | `form` | — | `Date` (date-time) | no |
| `duration` | `form` | — | `string` | no |
| `externalId` | `form` | — | `string` | no |
| `calendarUid` | `form` | — | `string` | no |
| `accessorId` | `form` | — | `string` | no |
| `location` | `form` | — | `string` | no |
| `isTimeless` | `form` | — | `boolean` | no |
| `isAllDay` | `form` | — | `boolean` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `isRecurring` | `form` | — | `boolean` | no |
| `activityPriorityId` | `form` | — | `number` | no |
| `activityPriorityName` | `form` | — | `string` | no |
| `activityTypeId` | `form` | — | `number` | no |
| `activityTypeName` | `form` | — | `string` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | no |
| `bannerColor` | `form` | — | `string` | no |
| `details` | `form` | — | `string` | no |
| `subject` | `form` | — | `string` | no |
| `recurSpec` | `form` | — | `ActWebApiModelsActivitiesRecurSpec2` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `scheduledById` | `form` | — | `string` | no |
| `scheduledBy` | `form` | — | `string` | no |
| `scheduledForId` | `form` | — | `string` | no |
| `scheduledFor` | `form` | — | `string` | no |
| `scheduledWithCompany` | `form` | — | `string` | no |
| `scheduledWithEmail` | `form` | — | `string` | no |
| `scheduledWithPhone` | `form` | — | `string` | no |
| `scheduledWithPhoneExt` | `form` | — | `string` | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | `actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema` | `src/models/act-web-api-models-attachments-attachment1-act-web-api-tasks-api.ts` |
| `ActWebApiModelsActivitiesRecurSpec2` | `actWebApiModelsActivitiesRecurSpec2Schema` | `src/models/act-web-api-models-activities-recur-spec2.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksPostTasks87E31868

- **Signature**: `tasksPostTasks87E31868(request?: Tasks.TasksPostTasks87E31868Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksPostTasks87E31868Error>`
- **Wire**: `POST /api/tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPostTasks87E31868Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPostTasks87E31868Request` (43):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `isCleared` | `form` | — | `boolean` | no |
| `isAlarmCleared` | `form` | — | `boolean` | no |
| `isAlarmed` | `form` | — | `boolean` | no |
| `leadMinutes` | `form` | — | `number` | no |
| `alarmDue` | `form` | — | `string` | no |
| `seriesId` | `form` | `seriesID` | `string` | no |
| `originalTime` | `form` | — | `Date` (date-time) | no |
| `startTime` | `form` | — | `Date` (date-time) | no |
| `endTime` | `form` | — | `Date` (date-time) | no |
| `duration` | `form` | — | `string` | no |
| `externalId` | `form` | — | `string` | no |
| `calendarUid` | `form` | — | `string` | no |
| `accessorId` | `form` | — | `string` | no |
| `location` | `form` | — | `string` | no |
| `isTimeless` | `form` | — | `boolean` | no |
| `isAllDay` | `form` | — | `boolean` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `isRecurring` | `form` | — | `boolean` | no |
| `activityPriorityId` | `form` | — | `number` | no |
| `activityPriorityName` | `form` | — | `string` | no |
| `activityTypeId` | `form` | — | `number` | no |
| `activityTypeName` | `form` | — | `string` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | no |
| `bannerColor` | `form` | — | `string` | no |
| `details` | `form` | — | `string` | no |
| `subject` | `form` | — | `string` | no |
| `recurSpec` | `form` | — | `ActWebApiModelsActivitiesRecurSpec2` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `scheduledById` | `form` | — | `string` | no |
| `scheduledBy` | `form` | — | `string` | no |
| `scheduledForId` | `form` | — | `string` | no |
| `scheduledFor` | `form` | — | `string` | no |
| `scheduledWithCompany` | `form` | — | `string` | no |
| `scheduledWithEmail` | `form` | — | `string` | no |
| `scheduledWithPhone` | `form` | — | `string` | no |
| `scheduledWithPhoneExt` | `form` | — | `string` | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | `actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema` | `src/models/act-web-api-models-attachments-attachment1-act-web-api-tasks-api.ts` |
| `ActWebApiModelsActivitiesRecurSpec2` | `actWebApiModelsActivitiesRecurSpec2Schema` | `src/models/act-web-api-models-activities-recur-spec2.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksPutAssociatedTasksFromContact70092312

- **Signature**: `tasksPutAssociatedTasksFromContact70092312(request: Tasks.TasksPutAssociatedTasksFromContact70092312Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksPutAssociatedTasksFromContact70092312Error>`
- **Wire**: `PUT /api/contacts/{contactId}/associated-tasks/{taskId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutAssociatedTasksFromContact70092312Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutAssociatedTasksFromContact70092312Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksPutClearAllTaskAlarmsBfab9D20

- **Signature**: `tasksPutClearAllTaskAlarmsBfab9D20(options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksPutClearAllTaskAlarmsBfab9D20Error>`
- **Wire**: `PUT /api/tasks/clear-all-alarms`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutClearAllTaskAlarmsBfab9D20Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### tasksPutClearTaskAlarmsMulti6D1600Dd

- **Signature**: `tasksPutClearTaskAlarmsMulti6D1600Dd(request?: Tasks.TasksPutClearTaskAlarmsMulti6D1600DdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksPutClearTaskAlarmsMulti6D1600DdError>`
- **Wire**: `PUT /api/tasks/clear-alarms`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutClearTaskAlarmsMulti6D1600DdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutClearTaskAlarmsMulti6D1600DdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ids` | `form` | `string[]` | no |

### tasksPutClearTaskAlarmsA1Bc070F

- **Signature**: `tasksPutClearTaskAlarmsA1Bc070F(request: Tasks.TasksPutClearTaskAlarmsA1Bc070FRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesClearActivity, Tasks.TasksPutClearTaskAlarmsA1Bc070FError>`
- **Wire**: `PUT /api/tasks/{id}/clear-alarms`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesClearActivity`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutClearTaskAlarmsA1Bc070FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutClearTaskAlarmsA1Bc070FRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsActivitiesClearActivity` | `actWebApiModelsActivitiesClearActivitySchema` | `src/models/act-web-api-models-activities-clear-activity.ts` |

### tasksPutClearTask0212212A

- **Signature**: `tasksPutClearTask0212212A(request?: Tasks.TasksPutClearTask0212212ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesClearActivity, Tasks.TasksPutClearTask0212212AError>`
- **Wire**: `PUT /api/tasks/clear`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesClearActivity`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutClearTask0212212AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutClearTask0212212ARequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `result` | `form` | `ActWebApiModelsTasksClearResultType` | no |
| `history` | `form` | `ActWebApiModelsTasksClearTaskHistory` | no |
| `tasks` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTasksClearResultType` | `actWebApiModelsTasksClearResultTypeSchema` | `src/models/act-web-api-models-tasks-clear-result-type.ts` |
| `ActWebApiModelsTasksClearTaskHistory` | `actWebApiModelsTasksClearTaskHistorySchema` | `src/models/act-web-api-models-tasks-clear-task-history.ts` |
| `ActWebApiModelsActivitiesClearActivity` | `actWebApiModelsActivitiesClearActivitySchema` | `src/models/act-web-api-models-activities-clear-activity.ts` |

### tasksPutClearTask4Bc27298

- **Signature**: `tasksPutClearTask4Bc27298(request: Tasks.TasksPutClearTask4Bc27298Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesClearActivity, Tasks.TasksPutClearTask4Bc27298Error>`
- **Wire**: `PUT /api/tasks/{taskId}/clear`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesClearActivity`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutClearTask4Bc27298Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutClearTask4Bc27298Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |
| `result` | `form` | `ActWebApiModelsTasksClearResultType` | no |
| `history` | `form` | `ActWebApiModelsTasksClearTaskHistory` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTasksClearResultType` | `actWebApiModelsTasksClearResultTypeSchema` | `src/models/act-web-api-models-tasks-clear-result-type.ts` |
| `ActWebApiModelsTasksClearTaskHistory` | `actWebApiModelsTasksClearTaskHistorySchema` | `src/models/act-web-api-models-tasks-clear-task-history.ts` |
| `ActWebApiModelsActivitiesClearActivity` | `actWebApiModelsActivitiesClearActivitySchema` | `src/models/act-web-api-models-activities-clear-activity.ts` |

### tasksPutDuplicateTasks207483Be

- **Signature**: `tasksPutDuplicateTasks207483Be(request?: Tasks.TasksPutDuplicateTasks207483BeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksPutDuplicateTasks207483BeError>`
- **Wire**: `PUT /api/tasks/duplicate`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutDuplicateTasks207483BeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutDuplicateTasks207483BeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `tasks` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksPutDuplicateTasks315F2Fb1

- **Signature**: `tasksPutDuplicateTasks315F2Fb1(request: Tasks.TasksPutDuplicateTasks315F2Fb1Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence[], Tasks.TasksPutDuplicateTasks315F2Fb1Error>`
- **Wire**: `PUT /api/tasks/{taskId}/duplicate`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutDuplicateTasks315F2Fb1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutDuplicateTasks315F2Fb1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

### tasksPutMarkAllTaskSnoozeAlarmsRead25Db106B

- **Signature**: `tasksPutMarkAllTaskSnoozeAlarmsRead25Db106B(options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksPutMarkAllTaskSnoozeAlarmsRead25Db106BError>`
- **Wire**: `PUT /api/tasks/alarms/mark-all-snooze-read`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutMarkAllTaskSnoozeAlarmsRead25Db106BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### tasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86

- **Signature**: `tasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86(request?: Tasks.TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Error>`
- **Wire**: `PUT /api/tasks/alarms/mark-snooze-read`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `activityIds` | `form` | `string[]` | no |

### tasksPutRecurringTask0777Aa11

- **Signature**: `tasksPutRecurringTask0777Aa11(request: Tasks.TasksPutRecurringTask0777Aa11Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi, Tasks.TasksPutRecurringTask0777Aa11Error>`
- **Wire**: `PUT /api/recurring-tasks/{recurringId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutRecurringTask0777Aa11Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutRecurringTask0777Aa11Request` (43):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recurringId` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |
| `id` | `form` | `string` | no |
| `isCleared` | `form` | `boolean` | no |
| `isAlarmCleared` | `form` | `boolean` | no |
| `isAlarmed` | `form` | `boolean` | no |
| `leadMinutes` | `form` | `number` | no |
| `alarmDue` | `form` | `string` | no |
| `originalTime` | `form` | `Date` (date-time) | no |
| `startTime` | `form` | `Date` (date-time) | no |
| `endTime` | `form` | `Date` (date-time) | no |
| `externalId` | `form` | `string` | no |
| `calendarUid` | `form` | `string` | no |
| `duration` | `form` | `string` | no |
| `durationDisplay` | `form` | `string` | no |
| `location` | `form` | `string` | no |
| `isTimeless` | `form` | `boolean` | no |
| `isAllDay` | `form` | `boolean` | no |
| `isPrivate` | `form` | `boolean` | no |
| `isRecurring` | `form` | `boolean` | no |
| `activityPriorityId` | `form` | `number` | no |
| `activityPriorityName` | `form` | `string` | no |
| `activityTypeId` | `form` | `number` | no |
| `activityTypeName` | `form` | `string` | no |
| `attachment` | `form` | `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | no |
| `bannerColor` | `form` | `string` | no |
| `details` | `form` | `string` | no |
| `subject` | `form` | `string` | no |
| `recurSpec` | `form` | `ActWebApiModelsActivitiesRecurSpec2` | no |
| `created` | `form` | `Date` (date-time) | no |
| `edited` | `form` | `Date` (date-time) | no |
| `scheduledById` | `form` | `string` | no |
| `scheduledBy` | `form` | `string` | no |
| `scheduledForId` | `form` | `string` | no |
| `scheduledFor` | `form` | `string` | no |
| `scheduledWithCompany` | `form` | `string` | no |
| `scheduledWithEmail` | `form` | `string` | no |
| `scheduledWithPhone` | `form` | `string` | no |
| `scheduledWithPhoneExt` | `form` | `string` | no |
| `companies` | `form` | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | `actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema` | `src/models/act-web-api-models-attachments-attachment1-act-web-api-tasks-api.ts` |
| `ActWebApiModelsActivitiesRecurSpec2` | `actWebApiModelsActivitiesRecurSpec2Schema` | `src/models/act-web-api-models-activities-recur-spec2.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivitySeriesActWebApiTasksApi` | `actWebApiModelsActivitiesActivitySeriesActWebApiTasksApiSchema` | `src/models/act-web-api-models-activities-activity-series-act-web-api-tasks-api.ts` |

### tasksPutScheduledForActivity625Fbbdc

- **Signature**: `tasksPutScheduledForActivity625Fbbdc(request: Tasks.TasksPutScheduledForActivity625FbbdcRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksPutScheduledForActivity625FbbdcError>`
- **Wire**: `PUT /api/organizers/{userId}/tasks/{taskId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutScheduledForActivity625FbbdcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutScheduledForActivity625FbbdcRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskId` | `path` | `string` | yes |
| `userId` | `path` | `string` | yes |

### tasksPutSnoozeTaskAlarms0Badf053

- **Signature**: `tasksPutSnoozeTaskAlarms0Badf053(request?: Tasks.TasksPutSnoozeTaskAlarms0Badf053Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Tasks.TasksPutSnoozeTaskAlarms0Badf053Error>`
- **Wire**: `PUT /api/tasks/alarms/snooze`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutSnoozeTaskAlarms0Badf053Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutSnoozeTaskAlarms0Badf053Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `activityIds` | `form` | `string[]` | no |
| `snoozeMinutes` | `form` | `number` | no |

### tasksPutTasksF1B2C288

- **Signature**: `tasksPutTasksF1B2C288(request: Tasks.TasksPutTasksF1B2C288Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivityOccurrence, Tasks.TasksPutTasksF1B2C288Error>`
- **Wire**: `PUT /api/tasks/{taskId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivityOccurrence`
- **Error**: `ActError` with `kind: "api"`, an instance of `Tasks.TasksPutTasksF1B2C288Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Tasks.TasksPutTasksF1B2C288Request` (44):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `taskId` | `path` | — | `string` | yes |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `isCleared` | `form` | — | `boolean` | no |
| `isAlarmCleared` | `form` | — | `boolean` | no |
| `isAlarmed` | `form` | — | `boolean` | no |
| `leadMinutes` | `form` | — | `number` | no |
| `alarmDue` | `form` | — | `string` | no |
| `seriesId` | `form` | `seriesID` | `string` | no |
| `originalTime` | `form` | — | `Date` (date-time) | no |
| `startTime` | `form` | — | `Date` (date-time) | no |
| `endTime` | `form` | — | `Date` (date-time) | no |
| `duration` | `form` | — | `string` | no |
| `externalId` | `form` | — | `string` | no |
| `calendarUid` | `form` | — | `string` | no |
| `accessorId` | `form` | — | `string` | no |
| `location` | `form` | — | `string` | no |
| `isTimeless` | `form` | — | `boolean` | no |
| `isAllDay` | `form` | — | `boolean` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `isRecurring` | `form` | — | `boolean` | no |
| `activityPriorityId` | `form` | — | `number` | no |
| `activityPriorityName` | `form` | — | `string` | no |
| `activityTypeId` | `form` | — | `number` | no |
| `activityTypeName` | `form` | — | `string` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | no |
| `bannerColor` | `form` | — | `string` | no |
| `details` | `form` | — | `string` | no |
| `subject` | `form` | — | `string` | no |
| `recurSpec` | `form` | — | `ActWebApiModelsActivitiesRecurSpec2` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `scheduledById` | `form` | — | `string` | no |
| `scheduledBy` | `form` | — | `string` | no |
| `scheduledForId` | `form` | — | `string` | no |
| `scheduledFor` | `form` | — | `string` | no |
| `scheduledWithCompany` | `form` | — | `string` | no |
| `scheduledWithEmail` | `form` | — | `string` | no |
| `scheduledWithPhone` | `form` | — | `string` | no |
| `scheduledWithPhoneExt` | `form` | — | `string` | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachment1ActWebApiTasksApi` | `actWebApiModelsAttachmentsAttachment1ActWebApiTasksApiSchema` | `src/models/act-web-api-models-attachments-attachment1-act-web-api-tasks-api.ts` |
| `ActWebApiModelsActivitiesRecurSpec2` | `actWebApiModelsActivitiesRecurSpec2Schema` | `src/models/act-web-api-models-activities-recur-spec2.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivityOccurrence` | `actWebApiModelsActivitiesActivityOccurrenceSchema` | `src/models/act-web-api-models-activities-activity-occurrence.ts` |

