<!-- Generated file — do not edit; regenerated with the SDK. -->

# Documents — operations

Accessor: `client.documents` · Source: `src/resources/documents.ts` · 9 operations · Request and error types: namespace `Documents`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### documentsDelete279427F5

- **Signature**: `documentsDelete279427F5(request: Documents.DocumentsDelete279427F5Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Documents.DocumentsDelete279427F5Error>`
- **Wire**: `DELETE /api/Documents/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Documents.DocumentsDelete279427F5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error423"` [423] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DocumentsDelete279427F5Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### documentsGetByCompanyC720909D

- **Signature**: `documentsGetByCompanyC720909D(request: Documents.DocumentsGetByCompanyC720909DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetByCompanyC720909DError>`
- **Wire**: `GET /api/companies/{id}/documents`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Documents.DocumentsGetByCompanyC720909DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DocumentsGetByCompanyC720909DRequest` (3):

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

### documentsGetByContact82B4A666

- **Signature**: `documentsGetByContact82B4A666(request: Documents.DocumentsGetByContact82B4A666Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetByContact82B4A666Error>`
- **Wire**: `GET /api/contacts/{id}/documents`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Documents.DocumentsGetByContact82B4A666Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DocumentsGetByContact82B4A666Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### documentsGetByGroupEe07Fd6E

- **Signature**: `documentsGetByGroupEe07Fd6E(request: Documents.DocumentsGetByGroupEe07Fd6ERequest, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetByGroupEe07Fd6EError>`
- **Wire**: `GET /api/groups/{id}/documents`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Documents.DocumentsGetByGroupEe07Fd6EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DocumentsGetByGroupEe07Fd6ERequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `showFor` | `query` | `ShowForDocumentsGetByGroupEe07Fd6E` | no |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ShowForDocumentsGetByGroupEe07Fd6E` | `showForDocumentsGetByGroupEe07Fd6ESchema` | `src/models/show-for-documents-get-by-group-ee07-fd6-e.ts` |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### documentsGetByOpportunityFcf404D8

- **Signature**: `documentsGetByOpportunityFcf404D8(request: Documents.DocumentsGetByOpportunityFcf404D8Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetByOpportunityFcf404D8Error>`
- **Wire**: `GET /api/opportunities/{id}/documents`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Documents.DocumentsGetByOpportunityFcf404D8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DocumentsGetByOpportunityFcf404D8Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### documentsGet7Bf30D0C

- **Signature**: `documentsGet7Bf30D0C(request: Documents.DocumentsGet7Bf30D0CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory, Documents.DocumentsGet7Bf30D0CError>`
- **Wire**: `GET /api/Documents/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory`
- **Error**: `ActError` with `kind: "api"`, an instance of `Documents.DocumentsGet7Bf30D0CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DocumentsGet7Bf30D0CRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### documentsGetB0F423Df

- **Signature**: `documentsGetB0F423Df(request?: Documents.DocumentsGetB0F423DfRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory[], Documents.DocumentsGetB0F423DfError>`
- **Wire**: `GET /api/Documents`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsHistoriesHistory[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Documents.DocumentsGetB0F423DfError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DocumentsGetB0F423DfRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsHistoriesHistory` | `actWebApiModelsHistoriesHistorySchema` | `src/models/act-web-api-models-histories-history.ts` |

### documentsPostEff22Da1

- **Signature**: `documentsPostEff22Da1(request?: Documents.DocumentsPostEff22Da1Request, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory, Documents.DocumentsPostEff22Da1Error>`
- **Wire**: `POST /api/Documents`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsHistoriesHistory`
- **Error**: `ActError` with `kind: "api"`, an instance of `Documents.DocumentsPostEff22Da1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DocumentsPostEff22Da1Request` (28):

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

### documentsPut33A1Cd5B

- **Signature**: `documentsPut33A1Cd5B(request: Documents.DocumentsPut33A1Cd5BRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsHistoriesHistory, Documents.DocumentsPut33A1Cd5BError>`
- **Wire**: `PUT /api/Documents/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsHistoriesHistory`
- **Error**: `ActError` with `kind: "api"`, an instance of `Documents.DocumentsPut33A1Cd5BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Documents.DocumentsPut33A1Cd5BRequest` (29):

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

