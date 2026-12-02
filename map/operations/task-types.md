<!-- Generated file — do not edit; regenerated with the SDK. -->

# TaskTypes — operations

Accessor: `client.taskTypes` · Source: `src/resources/task-types.ts` · 8 operations · Request and error types: namespace `TaskTypes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### taskTypesDeleteAa10E002

- **Signature**: `taskTypesDeleteAa10E002(request: TaskTypes.TaskTypesDeleteAa10E002Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, TaskTypes.TaskTypesDeleteAa10E002Error>`
- **Wire**: `DELETE /api/task-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `TaskTypes.TaskTypesDeleteAa10E002Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskTypes.TaskTypesDeleteAa10E002Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

### taskTypesGetById82B0E217

- **Signature**: `taskTypesGetById82B0E217(request: TaskTypes.TaskTypesGetById82B0E217Request, options?: RequestOptions): ApiPromise<ActWebApiModelsTaskTypesTaskType, TaskTypes.TaskTypesGetById82B0E217Error>`
- **Wire**: `GET /api/task-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsTaskTypesTaskType`
- **Error**: `ActError` with `kind: "api"`, an instance of `TaskTypes.TaskTypesGetById82B0E217Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskTypes.TaskTypesGetById82B0E217Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTaskTypesTaskType` | `actWebApiModelsTaskTypesTaskTypeSchema` | `src/models/act-web-api-models-task-types-task-type.ts` |

### taskTypesGetRegardingDropdownList9668D3E9

- **Signature**: `taskTypesGetRegardingDropdownList9668D3E9(request: TaskTypes.TaskTypesGetRegardingDropdownList9668D3E9Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataPicklistsDropDownPickListItem[], TaskTypes.TaskTypesGetRegardingDropdownList9668D3E9Error>`
- **Wire**: `GET /api/task-types/{taskTypeId}/regarding-dropdown`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataPicklistsDropDownPickListItem[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `TaskTypes.TaskTypesGetRegardingDropdownList9668D3E9Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskTypes.TaskTypesGetRegardingDropdownList9668D3E9Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `taskTypeId` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataPicklistsDropDownPickListItem` | `actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema` | `src/models/act-web-api-models-meta-data-picklists-drop-down-pick-list-item.ts` |

### taskTypesGetCa70Dd31

- **Signature**: `taskTypesGetCa70Dd31(options?: RequestOptions): ApiPromise<ActWebApiModelsTaskTypesTaskType[], TaskTypes.TaskTypesGetCa70Dd31Error>`
- **Wire**: `GET /api/task-types`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsTaskTypesTaskType[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `TaskTypes.TaskTypesGetCa70Dd31Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTaskTypesTaskType` | `actWebApiModelsTaskTypesTaskTypeSchema` | `src/models/act-web-api-models-task-types-task-type.ts` |

### taskTypesPatchUpdateBatchOfActivityTasksDe61Ffcd

- **Signature**: `taskTypesPatchUpdateBatchOfActivityTasksDe61Ffcd(request: TaskTypes.TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsTaskTypesTaskType[], TaskTypes.TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdError>`
- **Wire**: `PATCH /api/task-types/batch`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsTaskTypesTaskType[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `TaskTypes.TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskTypes.TaskTypesPatchUpdateBatchOfActivityTasksDe61FfcdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ActWebApiModelsTaskTypesTaskType[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTaskTypesTaskType` | `actWebApiModelsTaskTypesTaskTypeSchema` | `src/models/act-web-api-models-task-types-task-type.ts` |

### taskTypesPatchC3E0417B

- **Signature**: `taskTypesPatchC3E0417B(request: TaskTypes.TaskTypesPatchC3E0417BRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsTaskTypesTaskType, TaskTypes.TaskTypesPatchC3E0417BError>`
- **Wire**: `PATCH /api/task-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsTaskTypesTaskType`
- **Error**: `ActError` with `kind: "api"`, an instance of `TaskTypes.TaskTypesPatchC3E0417BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskTypes.TaskTypesPatchC3E0417BRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `number` | yes |
| `id` | `form` | — | `number` | no |
| `name` | `form` | — | `string` | no |
| `description` | `form` | — | `string` | no |
| `isActive` | `form` | — | `boolean` | no |
| `isCustom` | `form` | — | `boolean` | no |
| `isDeletable` | `form` | — | `boolean` | no |
| `taskTypeGuid` | `form` | — | `string` | no |
| `historyTypes` | `form` | — | `ActWebApiModelsTaskTypesTaskTypesHistoryType[]` | no |
| `defaultPreferences` | `form` | — | `ActWebApiModelsPreferencesTaskDefaultPreferences` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTaskTypesTaskTypesHistoryType` | `actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema` | `src/models/act-web-api-models-task-types-task-types-history-type.ts` |
| `ActWebApiModelsPreferencesTaskDefaultPreferences` | `actWebApiModelsPreferencesTaskDefaultPreferencesSchema` | `src/models/act-web-api-models-preferences-task-default-preferences.ts` |
| `ActWebApiModelsTaskTypesTaskType` | `actWebApiModelsTaskTypesTaskTypeSchema` | `src/models/act-web-api-models-task-types-task-type.ts` |

### taskTypesPost49D8Fca6

- **Signature**: `taskTypesPost49D8Fca6(request?: TaskTypes.TaskTypesPost49D8Fca6Request, options?: RequestOptions): ApiPromise<ActWebApiModelsTaskTypesTaskType, TaskTypes.TaskTypesPost49D8Fca6Error>`
- **Wire**: `POST /api/task-types`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsTaskTypesTaskType`
- **Error**: `ActError` with `kind: "api"`, an instance of `TaskTypes.TaskTypesPost49D8Fca6Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskTypes.TaskTypesPost49D8Fca6Request` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `form` | `number` | no |
| `name` | `form` | `string` | no |
| `description` | `form` | `string` | no |
| `isActive` | `form` | `boolean` | no |
| `isCustom` | `form` | `boolean` | no |
| `isDeletable` | `form` | `boolean` | no |
| `taskTypeGuid` | `form` | `string` | no |
| `historyTypes` | `form` | `ActWebApiModelsTaskTypesTaskTypesHistoryType[]` | no |
| `defaultPreferences` | `form` | `ActWebApiModelsPreferencesTaskDefaultPreferences` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTaskTypesTaskTypesHistoryType` | `actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema` | `src/models/act-web-api-models-task-types-task-types-history-type.ts` |
| `ActWebApiModelsPreferencesTaskDefaultPreferences` | `actWebApiModelsPreferencesTaskDefaultPreferencesSchema` | `src/models/act-web-api-models-preferences-task-default-preferences.ts` |
| `ActWebApiModelsTaskTypesTaskType` | `actWebApiModelsTaskTypesTaskTypeSchema` | `src/models/act-web-api-models-task-types-task-type.ts` |

### taskTypesPut85Cd258C

- **Signature**: `taskTypesPut85Cd258C(request: TaskTypes.TaskTypesPut85Cd258CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsTaskTypesTaskType, TaskTypes.TaskTypesPut85Cd258CError>`
- **Wire**: `PUT /api/task-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsTaskTypesTaskType`
- **Error**: `ActError` with `kind: "api"`, an instance of `TaskTypes.TaskTypesPut85Cd258CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TaskTypes.TaskTypesPut85Cd258CRequest` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `number` | yes |
| `id` | `form` | — | `number` | no |
| `name` | `form` | — | `string` | no |
| `description` | `form` | — | `string` | no |
| `isActive` | `form` | — | `boolean` | no |
| `isCustom` | `form` | — | `boolean` | no |
| `isDeletable` | `form` | — | `boolean` | no |
| `taskTypeGuid` | `form` | — | `string` | no |
| `historyTypes` | `form` | — | `ActWebApiModelsTaskTypesTaskTypesHistoryType[]` | no |
| `defaultPreferences` | `form` | — | `ActWebApiModelsPreferencesTaskDefaultPreferences` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTaskTypesTaskTypesHistoryType` | `actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema` | `src/models/act-web-api-models-task-types-task-types-history-type.ts` |
| `ActWebApiModelsPreferencesTaskDefaultPreferences` | `actWebApiModelsPreferencesTaskDefaultPreferencesSchema` | `src/models/act-web-api-models-preferences-task-default-preferences.ts` |
| `ActWebApiModelsTaskTypesTaskType` | `actWebApiModelsTaskTypesTaskTypeSchema` | `src/models/act-web-api-models-task-types-task-type.ts` |

