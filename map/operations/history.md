<!-- Generated file — do not edit; regenerated with the SDK. -->

# History — operations

Accessor: `client.history` · Source: `src/resources/history.ts` · 13 operations · Request and error types: namespace `History`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### historyDeleteContact20F52D44

- **Signature**: `historyDeleteContact20F52D44(request: History.HistoryDeleteContact20F52D44Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, History.HistoryDeleteContact20F52D44Error>`
- **Wire**: `DELETE /api/history/{id}/contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryDeleteContact20F52D44Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryDeleteContact20F52D44Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

### historyDeleteBd3B55A2

- **Signature**: `historyDeleteBd3B55A2(request: History.HistoryDeleteBd3B55A2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, History.HistoryDeleteBd3B55A2Error>`
- **Wire**: `DELETE /api/History/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryDeleteBd3B55A2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryDeleteBd3B55A2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### historyGetByActivity18775420

- **Signature**: `historyGetByActivity18775420(request: History.HistoryGetByActivity18775420Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByActivity18775420Error>`
- **Wire**: `GET /api/activities/{id}/history`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryGetByActivity18775420Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryGetByActivity18775420Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyGetByCompanyD8603D38

- **Signature**: `historyGetByCompanyD8603D38(request: History.HistoryGetByCompanyD8603D38Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByCompanyD8603D38Error>`
- **Wire**: `GET /api/companies/{id}/history`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryGetByCompanyD8603D38Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryGetByCompanyD8603D38Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `showFor` | `query` | `ShowFor` | no |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ShowFor` | `showForSchema` | `src/models/show-for.ts` |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyGetByContact6664D670

- **Signature**: `historyGetByContact6664D670(request: History.HistoryGetByContact6664D670Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByContact6664D670Error>`
- **Wire**: `GET /api/contacts/{id}/history`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryGetByContact6664D670Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryGetByContact6664D670Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyGetByGroupB093613F

- **Signature**: `historyGetByGroupB093613F(request: History.HistoryGetByGroupB093613FRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByGroupB093613FError>`
- **Wire**: `GET /api/groups/{id}/history`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryGetByGroupB093613FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryGetByGroupB093613FRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `showFor` | `query` | `ShowForHistoryGetByGroupB093613F` | no |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ShowForHistoryGetByGroupB093613F` | `showForHistoryGetByGroupB093613FSchema` | `src/models/show-for-history-get-by-group-b093613-f.ts` |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyGetByOpportunityBc00064D

- **Signature**: `historyGetByOpportunityBc00064D(request: History.HistoryGetByOpportunityBc00064DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetByOpportunityBc00064DError>`
- **Wire**: `GET /api/opportunities/{id}/history`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryGetByOpportunityBc00064DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryGetByOpportunityBc00064DRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyGetE89Efec9

- **Signature**: `historyGetE89Efec9(request: History.HistoryGetE89Efec9Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryGetE89Efec9Error>`
- **Wire**: `GET /api/History/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory`
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryGetE89Efec9Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryGetE89Efec9Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyGetF9Fa0741

- **Signature**: `historyGetF9Fa0741(request?: History.HistoryGetF9Fa0741Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], History.HistoryGetF9Fa0741Error>`
- **Wire**: `GET /api/History`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryGetF9Fa0741Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryGetF9Fa0741Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyPatchB2B2Dd81

- **Signature**: `historyPatchB2B2Dd81(request: History.HistoryPatchB2B2Dd81Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryPatchB2B2Dd81Error>`
- **Wire**: `PATCH /api/History/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsHistoriesHistory`
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryPatchB2B2Dd81Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryPatchB2B2Dd81Request` (29):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `recordManager` | `form` | — | `string` | no |
| `createUserId` | `form` | `createUserID` | `string` | no |
| `createUserName` | `form` | — | `string` | no |
| `editUserId` | `form` | `editUserID` | `string` | no |
| `editUserName` | `form` | — | `string` | no |
| `contactEmail` | `form` | — | `string` | no |
| `contactPhone` | `form` | — | `string` | no |
| `contactPhoneExt` | `form` | — | `string` | no |
| `contactCompany` | `form` | — | `string` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `details` | `form` | — | `string` | no |
| `regarding` | `form` | — | `string` | no |
| `duration` | `form` | — | `string` | no |
| `startTime` | `form` | — | `Date` (date-time) | no |
| `endTime` | `form` | — | `Date` (date-time) | no |
| `outlookId` | `form` | `outlookID` | `string` | no |
| `historyTypeId` | `form` | `historyTypeID` | `number` | no |
| `historyType` | `form` | — | `ActWebApiModelsHistoriesHistoryType` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsContactsEmbeddedContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachmentVariantCzfkdr` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistoryType` | `actWebApiModelsHistoriesHistoryTypeSchema` | `src/models/act-web-api-models-histories-history-type.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsContactsEmbeddedContact` | `actWebApiModelsContactsEmbeddedContactSchema` | `src/models/act-web-api-models-contacts-embedded-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsAttachmentsAttachmentVariantCzfkdr` | `actWebApiModelsAttachmentsAttachmentVariantCzfkdrSchema` | `src/models/act-web-api-models-attachments-attachment-variant-czfkdr.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyPostE2B6Cabd

- **Signature**: `historyPostE2B6Cabd(request?: History.HistoryPostE2B6CabdRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryPostE2B6CabdError>`
- **Wire**: `POST /api/History`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsHistoriesHistory`
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryPostE2B6CabdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryPostE2B6CabdRequest` (28):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `recordManager` | `form` | — | `string` | no |
| `createUserId` | `form` | `createUserID` | `string` | no |
| `createUserName` | `form` | — | `string` | no |
| `editUserId` | `form` | `editUserID` | `string` | no |
| `editUserName` | `form` | — | `string` | no |
| `contactEmail` | `form` | — | `string` | no |
| `contactPhone` | `form` | — | `string` | no |
| `contactPhoneExt` | `form` | — | `string` | no |
| `contactCompany` | `form` | — | `string` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `details` | `form` | — | `string` | no |
| `regarding` | `form` | — | `string` | no |
| `duration` | `form` | — | `string` | no |
| `startTime` | `form` | — | `Date` (date-time) | no |
| `endTime` | `form` | — | `Date` (date-time) | no |
| `outlookId` | `form` | `outlookID` | `string` | no |
| `historyTypeId` | `form` | `historyTypeID` | `number` | no |
| `historyType` | `form` | — | `ActWebApiModelsHistoriesHistoryType` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsContactsEmbeddedContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachmentVariantCzfkdr` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistoryType` | `actWebApiModelsHistoriesHistoryTypeSchema` | `src/models/act-web-api-models-histories-history-type.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsContactsEmbeddedContact` | `actWebApiModelsContactsEmbeddedContactSchema` | `src/models/act-web-api-models-contacts-embedded-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsAttachmentsAttachmentVariantCzfkdr` | `actWebApiModelsAttachmentsAttachmentVariantCzfkdrSchema` | `src/models/act-web-api-models-attachments-attachment-variant-czfkdr.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyPutContactInHistory59F6F097

- **Signature**: `historyPutContactInHistory59F6F097(request: History.HistoryPutContactInHistory59F6F097Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryPutContactInHistory59F6F097Error>`
- **Wire**: `PUT /api/history/{id}/contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsHistoriesHistory`
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryPutContactInHistory59F6F097Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryPutContactInHistory59F6F097Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### historyPut5Ef99B3D

- **Signature**: `historyPut5Ef99B3D(request: History.HistoryPut5Ef99B3DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory, History.HistoryPut5Ef99B3DError>`
- **Wire**: `PUT /api/History/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsHistoriesHistory`
- **Error**: `ActError` with `kind: "api"`, an instance of `History.HistoryPut5Ef99B3DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `History.HistoryPut5Ef99B3DRequest` (29):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `recordManager` | `form` | — | `string` | no |
| `createUserId` | `form` | `createUserID` | `string` | no |
| `createUserName` | `form` | — | `string` | no |
| `editUserId` | `form` | `editUserID` | `string` | no |
| `editUserName` | `form` | — | `string` | no |
| `contactEmail` | `form` | — | `string` | no |
| `contactPhone` | `form` | — | `string` | no |
| `contactPhoneExt` | `form` | — | `string` | no |
| `contactCompany` | `form` | — | `string` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `details` | `form` | — | `string` | no |
| `regarding` | `form` | — | `string` | no |
| `duration` | `form` | — | `string` | no |
| `startTime` | `form` | — | `Date` (date-time) | no |
| `endTime` | `form` | — | `Date` (date-time) | no |
| `outlookId` | `form` | `outlookID` | `string` | no |
| `historyTypeId` | `form` | `historyTypeID` | `number` | no |
| `historyType` | `form` | — | `ActWebApiModelsHistoriesHistoryType` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsContactsEmbeddedContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachmentVariantCzfkdr` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistoryType` | `actWebApiModelsHistoriesHistoryTypeSchema` | `src/models/act-web-api-models-histories-history-type.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsContactsEmbeddedContact` | `actWebApiModelsContactsEmbeddedContactSchema` | `src/models/act-web-api-models-contacts-embedded-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsAttachmentsAttachmentVariantCzfkdr` | `actWebApiModelsAttachmentsAttachmentVariantCzfkdrSchema` | `src/models/act-web-api-models-attachments-attachment-variant-czfkdr.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

