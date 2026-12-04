<!-- Generated file — do not edit; regenerated with the SDK. -->

# MetadataInfo — operations

Accessor: `client.metadataInfo` · Source: `src/resources/metadata-info.ts` · 22 operations · Request and error types: namespace `MetadataInfo`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### metadataInfoDeleteDropDownList796D9B2D

- **Signature**: `metadataInfoDeleteDropDownList796D9B2D(request: MetadataInfo.MetadataInfoDeleteDropDownList796D9B2DRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, MetadataInfo.MetadataInfoDeleteDropDownList796D9B2DError>`
- **Wire**: `DELETE /api/metadata/drop-down/lists/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoDeleteDropDownList796D9B2DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoDeleteDropDownList796D9B2DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### metadataInfoDeleteField96Acdbd0

- **Signature**: `metadataInfoDeleteField96Acdbd0(request: MetadataInfo.MetadataInfoDeleteField96Acdbd0Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, MetadataInfo.MetadataInfoDeleteField96Acdbd0Error>`
- **Wire**: `DELETE /api/metadata/{recordType}/fields/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoDeleteField96Acdbd0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoDeleteField96Acdbd0Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

### metadataInfoDeleteTable98A5268E

- **Signature**: `metadataInfoDeleteTable98A5268E(request: MetadataInfo.MetadataInfoDeleteTable98A5268ERequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, MetadataInfo.MetadataInfoDeleteTable98A5268EError>`
- **Wire**: `DELETE /api/metadata/entities/{recordType}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoDeleteTable98A5268EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoDeleteTable98A5268ERequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `path` | `string` | yes |

### metadataInfoGetAllowedDataTypesC0Bd5F64

- **Signature**: `metadataInfoGetAllowedDataTypesC0Bd5F64(request?: MetadataInfo.MetadataInfoGetAllowedDataTypesC0Bd5F64Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesEnumTypes[], MetadataInfo.MetadataInfoGetAllowedDataTypesC0Bd5F64Error>`
- **Wire**: `GET /api/metadata/datatypes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesEnumTypes[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetAllowedDataTypesC0Bd5F64Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetAllowedDataTypesC0Bd5F64Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesEnumTypes` | `actWebApiModelsMetaDataTypeCodesEnumTypesSchema` | `src/models/act-web-api-models-meta-data-type-codes-enum-types.ts` |

### metadataInfoGetCacheRefresh2B36A257

- **Signature**: `metadataInfoGetCacheRefresh2B36A257(options?: RequestOptions): ApiPromise<undefined, MetadataInfo.MetadataInfoGetCacheRefresh2B36A257Error>`
- **Wire**: `GET /api/cache-refresh`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetCacheRefresh2B36A257Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### metadataInfoGetDropDownListE02B587D

- **Signature**: `metadataInfoGetDropDownListE02B587D(request: MetadataInfo.MetadataInfoGetDropDownListE02B587DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataPicklistsDropDownList, MetadataInfo.MetadataInfoGetDropDownListE02B587DError>`
- **Wire**: `GET /api/metadata/drop-down/lists/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataPicklistsDropDownList`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetDropDownListE02B587DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetDropDownListE02B587DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataPicklistsDropDownList` | `actWebApiModelsMetaDataPicklistsDropDownListSchema` | `src/models/act-web-api-models-meta-data-picklists-drop-down-list.ts` |

### metadataInfoGetDropDownLists1C3E17D1

- **Signature**: `metadataInfoGetDropDownLists1C3E17D1(options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataPicklistsDropDownList[], MetadataInfo.MetadataInfoGetDropDownLists1C3E17D1Error>`
- **Wire**: `GET /api/metadata/drop-down/lists`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataPicklistsDropDownList[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetDropDownLists1C3E17D1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataPicklistsDropDownList` | `actWebApiModelsMetaDataPicklistsDropDownListSchema` | `src/models/act-web-api-models-meta-data-picklists-drop-down-list.ts` |

### metadataInfoGetDropDownPickListItemC1E8E2A4

- **Signature**: `metadataInfoGetDropDownPickListItemC1E8E2A4(request: MetadataInfo.MetadataInfoGetDropDownPickListItemC1E8E2A4Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataPicklistsDropDownPickListItem, MetadataInfo.MetadataInfoGetDropDownPickListItemC1E8E2A4Error>`
- **Wire**: `GET /api/metadata/drop-down/lists/{list}/items/{item}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataPicklistsDropDownPickListItem`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetDropDownPickListItemC1E8E2A4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetDropDownPickListItemC1E8E2A4Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `list` | `path` | `string` | yes |
| `item` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataPicklistsDropDownPickListItem` | `actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema` | `src/models/act-web-api-models-meta-data-picklists-drop-down-pick-list-item.ts` |

### metadataInfoGetDropDownPickListItems452A074F

- **Signature**: `metadataInfoGetDropDownPickListItems452A074F(request: MetadataInfo.MetadataInfoGetDropDownPickListItems452A074FRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataPicklistsDropDownPickListItem[], MetadataInfo.MetadataInfoGetDropDownPickListItems452A074FError>`
- **Wire**: `GET /api/metadata/drop-down/lists/{list}/items`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataPicklistsDropDownPickListItem[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetDropDownPickListItems452A074FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetDropDownPickListItems452A074FRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `list` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataPicklistsDropDownPickListItem` | `actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema` | `src/models/act-web-api-models-meta-data-picklists-drop-down-pick-list-item.ts` |

### metadataInfoGetEntities76Edef77

- **Signature**: `metadataInfoGetEntities76Edef77(options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataSchemaColumn[], MetadataInfo.MetadataInfoGetEntities76Edef77Error>`
- **Wire**: `GET /api/metadata/entities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataSchemaColumn[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetEntities76Edef77Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataSchemaColumn` | `actWebApiModelsMetaDataSchemaColumnSchema` | `src/models/act-web-api-models-meta-data-schema-column.ts` |

### metadataInfoGetField43A47Ef1

- **Signature**: `metadataInfoGetField43A47Ef1(request: MetadataInfo.MetadataInfoGetField43A47Ef1Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataSchemaColumn, MetadataInfo.MetadataInfoGetField43A47Ef1Error>`
- **Wire**: `GET /api/metadata/{recordType}/fields/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataSchemaColumn`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetField43A47Ef1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetField43A47Ef1Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataSchemaColumn` | `actWebApiModelsMetaDataSchemaColumnSchema` | `src/models/act-web-api-models-meta-data-schema-column.ts` |

### metadataInfoGetField76332063

- **Signature**: `metadataInfoGetField76332063(request?: MetadataInfo.MetadataInfoGetField76332063Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataSchemaColumn, MetadataInfo.MetadataInfoGetField76332063Error>`
- **Wire**: `GET /api/metadata/fields`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataSchemaColumn`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetField76332063Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetField76332063Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `showAll` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataSchemaColumn` | `actWebApiModelsMetaDataSchemaColumnSchema` | `src/models/act-web-api-models-meta-data-schema-column.ts` |

### metadataInfoGetField92E2951A

- **Signature**: `metadataInfoGetField92E2951A(request: MetadataInfo.MetadataInfoGetField92E2951ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataSchemaColumn, MetadataInfo.MetadataInfoGetField92E2951AError>`
- **Wire**: `GET /api/metadata/fields/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataSchemaColumn`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetField92E2951AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetField92E2951ARequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataSchemaColumn` | `actWebApiModelsMetaDataSchemaColumnSchema` | `src/models/act-web-api-models-meta-data-schema-column.ts` |

### metadataInfoGetFields387Ca408

- **Signature**: `metadataInfoGetFields387Ca408(request: MetadataInfo.MetadataInfoGetFields387Ca408Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataSchemaColumn[], MetadataInfo.MetadataInfoGetFields387Ca408Error>`
- **Wire**: `GET /api/metadata/{recordType}/fields`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataSchemaColumn[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetFields387Ca408Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetFields387Ca408Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `path` | `string` | yes |
| `showAll` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataSchemaColumn` | `actWebApiModelsMetaDataSchemaColumnSchema` | `src/models/act-web-api-models-meta-data-schema-column.ts` |

### metadataInfoGetPicklist0Eaac225

- **Signature**: `metadataInfoGetPicklist0Eaac225(request: MetadataInfo.MetadataInfoGetPicklist0Eaac225Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataPicklistsPickList, MetadataInfo.MetadataInfoGetPicklist0Eaac225Error>`
- **Wire**: `GET /api/metadata/{recordType}/picklists/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataPicklistsPickList`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetPicklist0Eaac225Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetPicklist0Eaac225Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `recordType` | `path` | `string` | yes |
| `showAll` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataPicklistsPickList` | `actWebApiModelsMetaDataPicklistsPickListSchema` | `src/models/act-web-api-models-meta-data-picklists-pick-list.ts` |

### metadataInfoGetPicklists8295Bdc6

- **Signature**: `metadataInfoGetPicklists8295Bdc6(request: MetadataInfo.MetadataInfoGetPicklists8295Bdc6Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataPicklistsPickList[], MetadataInfo.MetadataInfoGetPicklists8295Bdc6Error>`
- **Wire**: `GET /api/metadata/{recordType}/picklists`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataPicklistsPickList[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoGetPicklists8295Bdc6Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoGetPicklists8295Bdc6Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `path` | `string` | yes |
| `showAll` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataPicklistsPickList` | `actWebApiModelsMetaDataPicklistsPickListSchema` | `src/models/act-web-api-models-meta-data-picklists-pick-list.ts` |

### metadataInfoPostCacheRefreshD813A0E2

- **Signature**: `metadataInfoPostCacheRefreshD813A0E2(options?: RequestOptions): ApiPromise<undefined, MetadataInfo.MetadataInfoPostCacheRefreshD813A0E2Error>`
- **Wire**: `POST /api/cache-refresh`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoPostCacheRefreshD813A0E2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### metadataInfoPostDropDownList15B36751

- **Signature**: `metadataInfoPostDropDownList15B36751(request: MetadataInfo.MetadataInfoPostDropDownList15B36751Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataPicklistsDropDownList, MetadataInfo.MetadataInfoPostDropDownList15B36751Error>`
- **Wire**: `POST /api/metadata/drop-down/lists`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsMetaDataPicklistsDropDownList`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoPostDropDownList15B36751Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoPostDropDownList15B36751Request` (6):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `form` | `string` | yes |
| `type` | `form` | `TypeActWebApiMetadataInfoApi` | yes |
| `description` | `form` | `string` | no |
| `isEditable` | `form` | `boolean` | no |
| `isAutoInsert` | `form` | `boolean` | no |
| `items` | `form` | `ActWebApiModelsMetaDataPicklistsDropDownPickListItem[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeActWebApiMetadataInfoApi` | `typeActWebApiMetadataInfoApiSchema` | `src/models/type-act-web-api-metadata-info-api.ts` |
| `ActWebApiModelsMetaDataPicklistsDropDownPickListItem` | `actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema` | `src/models/act-web-api-models-meta-data-picklists-drop-down-pick-list-item.ts` |
| `ActWebApiModelsMetaDataPicklistsDropDownList` | `actWebApiModelsMetaDataPicklistsDropDownListSchema` | `src/models/act-web-api-models-meta-data-picklists-drop-down-list.ts` |

### metadataInfoPostFieldAd1Fa9C5

- **Signature**: `metadataInfoPostFieldAd1Fa9C5(request: MetadataInfo.MetadataInfoPostFieldAd1Fa9C5Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataSchemaNewColumn, MetadataInfo.MetadataInfoPostFieldAd1Fa9C5Error>`
- **Wire**: `POST /api/metadata/{recordType}/fields`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsMetaDataSchemaNewColumn`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoPostFieldAd1Fa9C5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoPostFieldAd1Fa9C5Request` (16):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `path` | `string` | yes |
| `name` | `form` | `string` | yes |
| `type` | `form` | `TypeYesNo` | yes |
| `length` | `form` | `number` | no |
| `precision` | `form` | `number` | no |
| `scale` | `form` | `number` | no |
| `defaultValue` | `form` | `string` | no |
| `fieldFormat` | `form` | `string` | no |
| `isPrimary` | `form` | `boolean` | no |
| `isAllowBlank` | `form` | `boolean` | no |
| `isTracked` | `form` | `boolean` | no |
| `changeEvent` | `form` | `string` | no |
| `enterEvent` | `form` | `string` | no |
| `leaveEvent` | `form` | `string` | no |
| `picklist` | `form` | `ActWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdf` | no |
| `calculated` | `form` | `ActWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkw` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypeYesNo` | `typeYesNoSchema` | `src/models/type-yes-no.ts` |
| `ActWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdf` | `actWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdfSchema` | `src/models/act-web-api-models-meta-data-schema-assign-picklist-variant-atrbdf.ts` |
| `ActWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkw` | `actWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkwSchema` | `src/models/act-web-api-models-meta-data-schema-field-behavior-variant-qglvkw.ts` |
| `ActWebApiModelsMetaDataSchemaNewColumn` | `actWebApiModelsMetaDataSchemaNewColumnSchema` | `src/models/act-web-api-models-meta-data-schema-new-column.ts` |

### metadataInfoPostTable6Abdbd3A

- **Signature**: `metadataInfoPostTable6Abdbd3A(request: MetadataInfo.MetadataInfoPostTable6Abdbd3ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataSchemaEntity, MetadataInfo.MetadataInfoPostTable6Abdbd3AError>`
- **Wire**: `POST /api/metadata/entities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsMetaDataSchemaEntity`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoPostTable6Abdbd3AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoPostTable6Abdbd3ARequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `form` | `string` | yes |
| `displayName` | `form` | `string` | yes |
| `description` | `form` | `string` | no |
| `isDefineField` | `form` | `boolean` | no |
| `parentEntities` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataSchemaEntity` | `actWebApiModelsMetaDataSchemaEntitySchema` | `src/models/act-web-api-models-meta-data-schema-entity.ts` |

### metadataInfoPutDropDownList235230B0

- **Signature**: `metadataInfoPutDropDownList235230B0(request: MetadataInfo.MetadataInfoPutDropDownList235230B0Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataPicklistsDropDownList, MetadataInfo.MetadataInfoPutDropDownList235230B0Error>`
- **Wire**: `PUT /api/metadata/drop-down/lists/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsMetaDataPicklistsDropDownList`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoPutDropDownList235230B0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoPutDropDownList235230B0Request` (10):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `type` | `form` | — | `string` | no |
| `isEditable` | `form` | — | `boolean` | no |
| `isAutoInsert` | `form` | — | `boolean` | no |
| `description` | `form` | — | `string` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `items` | `form` | — | `ActWebApiModelsMetaDataPicklistsDropDownPickListItem[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataPicklistsDropDownPickListItem` | `actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema` | `src/models/act-web-api-models-meta-data-picklists-drop-down-pick-list-item.ts` |
| `ActWebApiModelsMetaDataPicklistsDropDownList` | `actWebApiModelsMetaDataPicklistsDropDownListSchema` | `src/models/act-web-api-models-meta-data-picklists-drop-down-list.ts` |

### metadataInfoPutFieldE8Fc57Ab

- **Signature**: `metadataInfoPutFieldE8Fc57Ab(request: MetadataInfo.MetadataInfoPutFieldE8Fc57AbRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataSchemaColumn, MetadataInfo.MetadataInfoPutFieldE8Fc57AbError>`
- **Wire**: `PUT /api/metadata/{recordType}/fields/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsMetaDataSchemaColumn`
- **Error**: `ActError` with `kind: "api"`, an instance of `MetadataInfo.MetadataInfoPutFieldE8Fc57AbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MetadataInfo.MetadataInfoPutFieldE8Fc57AbRequest` (42):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `recordTypeTemplate` | `path` | `recordType` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `columnName` | `form` | — | `string` | no |
| `recordType` | `form` | — | `string` | no |
| `aliasName` | `form` | — | `string` | no |
| `columnType` | `form` | — | `string` | no |
| `displayName` | `form` | — | `string` | no |
| `tableName` | `form` | — | `string` | no |
| `type` | `form` | — | `string` | no |
| `dataType` | `form` | — | `string` | no |
| `virtualId` | `form` | — | `string` | no |
| `virtualType` | `form` | — | `string` | no |
| `virtualObject` | `form` | — | `string` | no |
| `virtualField` | `form` | — | `string` | no |
| `length` | `form` | — | `number` | no |
| `minimumLength` | `form` | — | `number` | no |
| `precision` | `form` | — | `number` | no |
| `scale` | `form` | — | `number` | no |
| `minValue` | `form` | — | `string` | no |
| `maxValue` | `form` | — | `string` | no |
| `defaultValue` | `form` | — | `string` | no |
| `fieldFormat` | `form` | — | `string` | no |
| `formula` | `form` | — | `string` | no |
| `calcDisplay` | `form` | — | `string` | no |
| `isAllowBlank` | `form` | — | `boolean` | no |
| `isCustom` | `form` | — | `boolean` | no |
| `isDefinedField` | `form` | — | `boolean` | no |
| `isDisplayed` | `form` | — | `boolean` | no |
| `isNullable` | `form` | — | `boolean` | no |
| `isPrimary` | `form` | — | `boolean` | no |
| `isProtected` | `form` | — | `boolean` | no |
| `isReadOnly` | `form` | — | `boolean` | no |
| `isTracked` | `form` | — | `boolean` | no |
| `isVirtual` | `form` | — | `boolean` | no |
| `createDate` | `form` | — | `Date` (date-time) | no |
| `editDate` | `form` | — | `Date` (date-time) | no |
| `changeEvent` | `form` | — | `string` | no |
| `enterEvent` | `form` | — | `string` | no |
| `leaveEvent` | `form` | — | `string` | no |
| `picklist` | `form` | — | `ActWebApiModelsMetaDataSchemaPickListInfo` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataSchemaPickListInfo` | `actWebApiModelsMetaDataSchemaPickListInfoSchema` | `src/models/act-web-api-models-meta-data-schema-pick-list-info.ts` |
| `ActWebApiModelsMetaDataSchemaColumn` | `actWebApiModelsMetaDataSchemaColumnSchema` | `src/models/act-web-api-models-meta-data-schema-column.ts` |

