<!-- Generated file — do not edit; regenerated with the SDK. -->

# HistoryTypes — operations

Accessor: `client.historyTypes` · Source: `src/resources/history-types.ts` · 5 operations · Request and error types: namespace `HistoryTypes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### historyTypesGetDeprecatedHistoryTypeByName3232927F

- **Signature**: `historyTypesGetDeprecatedHistoryTypeByName3232927F(request: HistoryTypes.HistoryTypesGetDeprecatedHistoryTypeByName3232927FRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesActivityType[], HistoryTypes.HistoryTypesGetDeprecatedHistoryTypeByName3232927FError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/historytypes/{name}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesActivityType[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `HistoryTypes.HistoryTypesGetDeprecatedHistoryTypeByName3232927FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HistoryTypes.HistoryTypesGetDeprecatedHistoryTypeByName3232927FRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesActivityType` | `actWebApiModelsMetaDataTypeCodesActivityTypeSchema` | `src/models/act-web-api-models-meta-data-type-codes-activity-type.ts` |

### historyTypesGetDeprecatedHistoryTypes76F493Ab

- **Signature**: `historyTypesGetDeprecatedHistoryTypes76F493Ab(options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesHistoryType[], HistoryTypes.HistoryTypesGetDeprecatedHistoryTypes76F493AbError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/historytypes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesHistoryType[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `HistoryTypes.HistoryTypesGetDeprecatedHistoryTypes76F493AbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesHistoryType` | `actWebApiModelsMetaDataTypeCodesHistoryTypeSchema` | `src/models/act-web-api-models-meta-data-type-codes-history-type.ts` |

### historyTypesGetHistoryTypeById4E0Af16E

- **Signature**: `historyTypesGetHistoryTypeById4E0Af16E(request: HistoryTypes.HistoryTypesGetHistoryTypeById4E0Af16ERequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesHistoryType, HistoryTypes.HistoryTypesGetHistoryTypeById4E0Af16EError>`
- **Wire**: `GET /api/history-types/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesHistoryType`
- **Error**: `ActError` with `kind: "api"`, an instance of `HistoryTypes.HistoryTypesGetHistoryTypeById4E0Af16EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HistoryTypes.HistoryTypesGetHistoryTypeById4E0Af16ERequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesHistoryType` | `actWebApiModelsMetaDataTypeCodesHistoryTypeSchema` | `src/models/act-web-api-models-meta-data-type-codes-history-type.ts` |

### historyTypesGetHistoryTypesByTaskTypeIdC004Badf

- **Signature**: `historyTypesGetHistoryTypesByTaskTypeIdC004Badf(request: HistoryTypes.HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesHistoryType[], HistoryTypes.HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfError>`
- **Wire**: `GET /api/task-types/{id}/history-types`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesHistoryType[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `HistoryTypes.HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `HistoryTypes.HistoryTypesGetHistoryTypesByTaskTypeIdC004BadfRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `number` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesHistoryType` | `actWebApiModelsMetaDataTypeCodesHistoryTypeSchema` | `src/models/act-web-api-models-meta-data-type-codes-history-type.ts` |

### historyTypesGetHistoryTypes2691B741

- **Signature**: `historyTypesGetHistoryTypes2691B741(options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesHistoryType[], HistoryTypes.HistoryTypesGetHistoryTypes2691B741Error>`
- **Wire**: `GET /api/history-types`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesHistoryType[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `HistoryTypes.HistoryTypesGetHistoryTypes2691B741Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesHistoryType` | `actWebApiModelsMetaDataTypeCodesHistoryTypeSchema` | `src/models/act-web-api-models-meta-data-type-codes-history-type.ts` |

