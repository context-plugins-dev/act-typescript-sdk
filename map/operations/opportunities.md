<!-- Generated file — do not edit; regenerated with the SDK. -->

# Opportunities — operations

Accessor: `client.opportunities` · Source: `src/resources/opportunities.ts` · 45 operations · Request and error types: namespace `Opportunities`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### opportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2

- **Signature**: `opportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2(request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Error>`
- **Wire**: `DELETE /api/companies/{companyId}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `opportunities` | `form` | `string[]` | no |

### opportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28F

- **Signature**: `opportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28F(request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FError>`
- **Wire**: `DELETE /api/companies/{companyId}/associated-opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28FRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `opportunityId` | `path` | `string` | yes |

### opportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219C

- **Signature**: `opportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219C(request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CError>`
- **Wire**: `DELETE /api/contacts/{contactId}/associated-opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219CRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `opportunityId` | `path` | `string` | yes |

### opportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205

- **Signature**: `opportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205(request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Error>`
- **Wire**: `DELETE /api/contacts/{contactId}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `opportunities` | `form` | `string[]` | no |

### opportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409

- **Signature**: `opportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409(request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Error>`
- **Wire**: `DELETE /api/groups/{groupId}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `opportunities` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315Ea

- **Signature**: `opportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315Ea(request: Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaError>`
- **Wire**: `DELETE /api/groups/{groupId}/associated-opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315EaRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `opportunityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesDeleteOpportunityProcess97684F2C

- **Signature**: `opportunitiesDeleteOpportunityProcess97684F2C(request: Opportunities.OpportunitiesDeleteOpportunityProcess97684F2CRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteOpportunityProcess97684F2CError>`
- **Wire**: `DELETE /api/opportunities/processes/{processId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteOpportunityProcess97684F2CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteOpportunityProcess97684F2CRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `processId` | `path` | `string` | yes |

### opportunitiesDeleteOpportunityProduct82B0765D

- **Signature**: `opportunitiesDeleteOpportunityProduct82B0765D(request: Opportunities.OpportunitiesDeleteOpportunityProduct82B0765DRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteOpportunityProduct82B0765DError>`
- **Wire**: `DELETE /api/opportunities/{opportunityId}/products/{productId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteOpportunityProduct82B0765DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteOpportunityProduct82B0765DRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `productId` | `path` | `string` | yes |

### opportunitiesDeleteOpportunityStageFbc359Ae

- **Signature**: `opportunitiesDeleteOpportunityStageFbc359Ae(request: Opportunities.OpportunitiesDeleteOpportunityStageFbc359AeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteOpportunityStageFbc359AeError>`
- **Wire**: `DELETE /api/opportunities/stages/{stageId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteOpportunityStageFbc359AeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteOpportunityStageFbc359AeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `stageId` | `path` | `string` | yes |

### opportunitiesDeleteOpportunityC205C3A0

- **Signature**: `opportunitiesDeleteOpportunityC205C3A0(request: Opportunities.OpportunitiesDeleteOpportunityC205C3A0Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Opportunities.OpportunitiesDeleteOpportunityC205C3A0Error>`
- **Wire**: `DELETE /api/opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesDeleteOpportunityC205C3A0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesDeleteOpportunityC205C3A0Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |

### opportunitiesGetAssociatedOpportunitiesFromCompanyD898E4Cf

- **Signature**: `opportunitiesGetAssociatedOpportunitiesFromCompanyD898E4Cf(request: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfError>`
- **Wire**: `GET /api/companies/{companyId}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCompanyD898E4CfRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesGetAssociatedOpportunitiesFromContactDfc33Eae

- **Signature**: `opportunitiesGetAssociatedOpportunitiesFromContactDfc33Eae(request: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeError>`
- **Wire**: `GET /api/contacts/{contactId}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetAssociatedOpportunitiesFromContactDfc33EaeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5

- **Signature**: `opportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5(request: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Error>`
- **Wire**: `GET /api/{entityName}/{id}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8

- **Signature**: `opportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8(request: Opportunities.OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Error>`
- **Wire**: `GET /api/groups/{groupId}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesGetLookupBee648B9

- **Signature**: `opportunitiesGetLookupBee648B9(options?: RequestOptions): ApiPromise<Record<string, unknown>, ApiError>`
- **Wire**: `GET /api/opportunities/lookup`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

### opportunitiesGetOpportunitiesDc941A41

- **Signature**: `opportunitiesGetOpportunitiesDc941A41(options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesGetOpportunitiesDc941A41Error>`
- **Wire**: `GET /api/opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunitiesDc941A41Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesGetOpportunityAccessLevel8D67555D

- **Signature**: `opportunitiesGetOpportunityAccessLevel8D67555D(request: Opportunities.OpportunitiesGetOpportunityAccessLevel8D67555DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Opportunities.OpportunitiesGetOpportunityAccessLevel8D67555DError>`
- **Wire**: `GET /api/opportunities/{opportunityId}/access`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityAccessLevel8D67555DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetOpportunityAccessLevel8D67555DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsAccessLevel` | `actWebApiModelsContactsAccessLevelSchema` | `src/models/act-web-api-models-contacts-access-level.ts` |

### opportunitiesGetOpportunityListCda0Cd53

- **Signature**: `opportunitiesGetOpportunityListCda0Cd53(request: Opportunities.OpportunitiesGetOpportunityListCda0Cd53Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesGetOpportunityListCda0Cd53Error>`
- **Wire**: `GET /api/opportunity-lists`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityListCda0Cd53Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetOpportunityListCda0Cd53Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ids` | `query` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesGetOpportunityProcessD2Caf9Ee

- **Signature**: `opportunitiesGetOpportunityProcessD2Caf9Ee(request: Opportunities.OpportunitiesGetOpportunityProcessD2Caf9EeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi, Opportunities.OpportunitiesGetOpportunityProcessD2Caf9EeError>`
- **Wire**: `GET /api/opportunities/processes/{processId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityProcessD2Caf9EeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetOpportunityProcessD2Caf9EeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `processId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-process-act-web-api-opportunities-api.ts` |

### opportunitiesGetOpportunityProcesses5865E751

- **Signature**: `opportunitiesGetOpportunityProcesses5865E751(options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi[], Opportunities.OpportunitiesGetOpportunityProcesses5865E751Error>`
- **Wire**: `GET /api/opportunities/processes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityProcesses5865E751Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-process-act-web-api-opportunities-api.ts` |

### opportunitiesGetOpportunityProductB07Eb976

- **Signature**: `opportunitiesGetOpportunityProductB07Eb976(request: Opportunities.OpportunitiesGetOpportunityProductB07Eb976Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityProduct, Opportunities.OpportunitiesGetOpportunityProductB07Eb976Error>`
- **Wire**: `GET /api/opportunities/{opportunityId}/products/{productId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityProduct`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityProductB07Eb976Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetOpportunityProductB07Eb976Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `productId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityProduct` | `actWebApiModelsOpportunitiesOpportunityProductSchema` | `src/models/act-web-api-models-opportunities-opportunity-product.ts` |

### opportunitiesGetOpportunityProducts8E133Cee

- **Signature**: `opportunitiesGetOpportunityProducts8E133Cee(request: Opportunities.OpportunitiesGetOpportunityProducts8E133CeeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityProduct[], Opportunities.OpportunitiesGetOpportunityProducts8E133CeeError>`
- **Wire**: `GET /api/opportunities/{opportunityId}/products`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityProduct[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityProducts8E133CeeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetOpportunityProducts8E133CeeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityProduct` | `actWebApiModelsOpportunitiesOpportunityProductSchema` | `src/models/act-web-api-models-opportunities-opportunity-product.ts` |

### opportunitiesGetOpportunityStageAcc53B3A

- **Signature**: `opportunitiesGetOpportunityStageAcc53B3A(request: Opportunities.OpportunitiesGetOpportunityStageAcc53B3ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi, Opportunities.OpportunitiesGetOpportunityStageAcc53B3AError>`
- **Wire**: `GET /api/opportunities/stages/{stageId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityStageAcc53B3AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetOpportunityStageAcc53B3ARequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `stageId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.ts` |

### opportunitiesGetOpportunityStagesByProcessB86A73Fe

- **Signature**: `opportunitiesGetOpportunityStagesByProcessB86A73Fe(request: Opportunities.OpportunitiesGetOpportunityStagesByProcessB86A73FeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[], Opportunities.OpportunitiesGetOpportunityStagesByProcessB86A73FeError>`
- **Wire**: `GET /api/opportunities/processes/{processId}/stages`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityStagesByProcessB86A73FeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetOpportunityStagesByProcessB86A73FeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `processId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.ts` |

### opportunitiesGetOpportunityStages6D9C2133

- **Signature**: `opportunitiesGetOpportunityStages6D9C2133(options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[], Opportunities.OpportunitiesGetOpportunityStages6D9C2133Error>`
- **Wire**: `GET /api/opportunities/stages`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityStages6D9C2133Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.ts` |

### opportunitiesGetOpportunityE0756909

- **Signature**: `opportunitiesGetOpportunityE0756909(request: Opportunities.OpportunitiesGetOpportunityE0756909Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi, Opportunities.OpportunitiesGetOpportunityE0756909Error>`
- **Wire**: `GET /api/opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesGetOpportunityE0756909Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesGetOpportunityE0756909Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesPatchOpportunityProcess06A5Ec19

- **Signature**: `opportunitiesPatchOpportunityProcess06A5Ec19(request: Opportunities.OpportunitiesPatchOpportunityProcess06A5Ec19Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi, Opportunities.OpportunitiesPatchOpportunityProcess06A5Ec19Error>`
- **Wire**: `PATCH /api/opportunities/processes/{processId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPatchOpportunityProcess06A5Ec19Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPatchOpportunityProcess06A5Ec19Request` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `processId` | `path` | `string` | yes |
| `id` | `form` | `string` | no |
| `name` | `form` | `string` | no |
| `description` | `form` | `string` | no |
| `status` | `form` | `StatusActWebApiGroupsApi` | no |
| `stagesCount` | `form` | `number` | no |
| `stages` | `form` | `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusActWebApiGroupsApi` | `statusActWebApiGroupsApiSchema` | `src/models/status-act-web-api-groups-api.ts` |
| `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.ts` |
| `ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-process-act-web-api-opportunities-api.ts` |

### opportunitiesPatchOpportunityProduct647E55Bb

- **Signature**: `opportunitiesPatchOpportunityProduct647E55Bb(request: Opportunities.OpportunitiesPatchOpportunityProduct647E55BbRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityProduct, Opportunities.OpportunitiesPatchOpportunityProduct647E55BbError>`
- **Wire**: `PATCH /api/opportunities/{opportunityId}/products/{productId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityProduct`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPatchOpportunityProduct647E55BbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPatchOpportunityProduct647E55BbRequest` (22):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `opportunityIdTemplate` | `path` | `opportunityId` | `string` | yes |
| `productIdTemplate` | `path` | `productId` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `cost` | `form` | — | `number` | no |
| `createDate` | `form` | — | `Date` (date-time) | no |
| `discount` | `form` | — | `number` | no |
| `discountPrice` | `form` | — | `number` | no |
| `editDate` | `form` | — | `Date` (date-time) | no |
| `itemNumber` | `form` | — | `string` | no |
| `opportunityId` | `form` | `opportunityID` | `string` | no |
| `price` | `form` | — | `number` | no |
| `productId` | `form` | `productID` | `string` | no |
| `quantity` | `form` | — | `number` | no |
| `type` | `form` | — | `string` | no |
| `total` | `form` | — | `number` | no |
| `isQuickbooksProduct` | `form` | — | `boolean` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityProduct` | `actWebApiModelsOpportunitiesOpportunityProductSchema` | `src/models/act-web-api-models-opportunities-opportunity-product.ts` |

### opportunitiesPatchOpportunityStage33Fd1F55

- **Signature**: `opportunitiesPatchOpportunityStage33Fd1F55(request: Opportunities.OpportunitiesPatchOpportunityStage33Fd1F55Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi, Opportunities.OpportunitiesPatchOpportunityStage33Fd1F55Error>`
- **Wire**: `PATCH /api/opportunities/stages/{stageId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPatchOpportunityStage33Fd1F55Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPatchOpportunityStage33Fd1F55Request` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `stageId` | `path` | `string` | yes |
| `id` | `form` | `string` | no |
| `name` | `form` | `string` | no |
| `description` | `form` | `string` | no |
| `probability` | `form` | `number` | no |
| `number` | `form` | `number` | no |
| `process` | `form` | `ActWebApiModelsOpportunitiesProcessVariantAziqqt` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesProcessVariantAziqqt` | `actWebApiModelsOpportunitiesProcessVariantAziqqtSchema` | `src/models/act-web-api-models-opportunities-process-variant-aziqqt.ts` |
| `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.ts` |

### opportunitiesPatchOpportunity254E3997

- **Signature**: `opportunitiesPatchOpportunity254E3997(request: Opportunities.OpportunitiesPatchOpportunity254E3997Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi, Opportunities.OpportunitiesPatchOpportunity254E3997Error>`
- **Wire**: `PATCH /api/opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPatchOpportunity254E3997Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPatchOpportunity254E3997Request` (40):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `opportunityId` | `path` | — | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `actualCloseDate` | `form` | — | `Date` (date-time) | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `competitor` | `form` | — | `string` | no |
| `contactNames` | `form` | — | `string` | no |
| `contacts` | `form` | — | `ActWebApiModelsContactsEmbeddedContact[]` | no |
| `creator` | `form` | — | `string` | no |
| `daysOpen` | `form` | — | `number` | no |
| `daysInStage` | `form` | — | `number` | no |
| `estimatedCloseDate` | `form` | — | `Date` (date-time) | no |
| `stageStartDate` | `form` | — | `Date` (date-time) | no |
| `grossMargin` | `form` | — | `number` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `openDate` | `form` | — | `Date` (date-time) | no |
| `probability` | `form` | — | `number` | no |
| `productTotal` | `form` | — | `number` | no |
| `product` | `form` | — | `string` | no |
| `reason` | `form` | — | `string` | no |
| `source` | `form` | — | `string` | no |
| `sourceId` | `form` | — | `string` | no |
| `stage` | `form` | — | `ActWebApiModelsOpportunitiesStageVariantVthvwc` | no |
| `status` | `form` | — | `StatusOpen` | no |
| `statusName` | `form` | — | `string` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `totalPerCompany` | `form` | — | `number` | no |
| `totalPerContact` | `form` | — | `number` | no |
| `totalPerGroup` | `form` | — | `number` | no |
| `weightedTotal` | `form` | — | `number` | no |
| `quickbooksInvoiceId` | `form` | — | `string` | no |
| `relatedEntitiesResolver` | `form` | — | `boolean` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsContactsEmbeddedContact` | `actWebApiModelsContactsEmbeddedContactSchema` | `src/models/act-web-api-models-contacts-embedded-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesStageVariantVthvwc` | `actWebApiModelsOpportunitiesStageVariantVthvwcSchema` | `src/models/act-web-api-models-opportunities-stage-variant-vthvwc.ts` |
| `StatusOpen` | `statusOpenSchema` | `src/models/status-open.ts` |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesPostOpportunityProcess4F592A0C

- **Signature**: `opportunitiesPostOpportunityProcess4F592A0C(request?: Opportunities.OpportunitiesPostOpportunityProcess4F592A0CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesProcessRequest, Opportunities.OpportunitiesPostOpportunityProcess4F592A0CError>`
- **Wire**: `POST /api/opportunities/processes`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesProcessRequest`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPostOpportunityProcess4F592A0CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPostOpportunityProcess4F592A0CRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `form` | `string` | no |
| `status` | `form` | `StatusVariantHzilgy` | no |
| `description` | `form` | `string` | no |
| `stages` | `form` | `ActWebApiModelsOpportunitiesStageInfo[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusVariantHzilgy` | `statusVariantHzilgySchema` | `src/models/status-variant-hzilgy.ts` |
| `ActWebApiModelsOpportunitiesStageInfo` | `actWebApiModelsOpportunitiesStageInfoSchema` | `src/models/act-web-api-models-opportunities-stage-info.ts` |
| `ActWebApiModelsOpportunitiesProcessRequest` | `actWebApiModelsOpportunitiesProcessRequestSchema` | `src/models/act-web-api-models-opportunities-process-request.ts` |

### opportunitiesPostOpportunityProduct128Dc173

- **Signature**: `opportunitiesPostOpportunityProduct128Dc173(request: Opportunities.OpportunitiesPostOpportunityProduct128Dc173Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityProduct, Opportunities.OpportunitiesPostOpportunityProduct128Dc173Error>`
- **Wire**: `POST /api/opportunities/{opportunityId}/products`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityProduct`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPostOpportunityProduct128Dc173Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPostOpportunityProduct128Dc173Request` (21):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `opportunityIdTemplate` | `path` | `opportunityId` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `cost` | `form` | — | `number` | no |
| `createDate` | `form` | — | `Date` (date-time) | no |
| `discount` | `form` | — | `number` | no |
| `discountPrice` | `form` | — | `number` | no |
| `editDate` | `form` | — | `Date` (date-time) | no |
| `itemNumber` | `form` | — | `string` | no |
| `opportunityId` | `form` | `opportunityID` | `string` | no |
| `price` | `form` | — | `number` | no |
| `productId` | `form` | `productID` | `string` | no |
| `quantity` | `form` | — | `number` | no |
| `type` | `form` | — | `string` | no |
| `total` | `form` | — | `number` | no |
| `isQuickbooksProduct` | `form` | — | `boolean` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityProduct` | `actWebApiModelsOpportunitiesOpportunityProductSchema` | `src/models/act-web-api-models-opportunities-opportunity-product.ts` |

### opportunitiesPostOpportunityStageB14F6438

- **Signature**: `opportunitiesPostOpportunityStageB14F6438(request: Opportunities.OpportunitiesPostOpportunityStageB14F6438Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi, Opportunities.OpportunitiesPostOpportunityStageB14F6438Error>`
- **Wire**: `POST /api/opportunities/processes/{processId}/stages`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPostOpportunityStageB14F6438Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPostOpportunityStageB14F6438Request` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `processId` | `path` | `string` | yes |
| `name` | `form` | `string` | no |
| `description` | `form` | `string` | no |
| `probability` | `form` | `number` | no |
| `number` | `form` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.ts` |

### opportunitiesPostOpportunityA5Efcd6E

- **Signature**: `opportunitiesPostOpportunityA5Efcd6E(request?: Opportunities.OpportunitiesPostOpportunityA5Efcd6ERequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi, Opportunities.OpportunitiesPostOpportunityA5Efcd6EError>`
- **Wire**: `POST /api/opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPostOpportunityA5Efcd6EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPostOpportunityA5Efcd6ERequest` (39):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `actualCloseDate` | `form` | — | `Date` (date-time) | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `competitor` | `form` | — | `string` | no |
| `contactNames` | `form` | — | `string` | no |
| `contacts` | `form` | — | `ActWebApiModelsContactsEmbeddedContact[]` | no |
| `creator` | `form` | — | `string` | no |
| `daysOpen` | `form` | — | `number` | no |
| `daysInStage` | `form` | — | `number` | no |
| `estimatedCloseDate` | `form` | — | `Date` (date-time) | no |
| `stageStartDate` | `form` | — | `Date` (date-time) | no |
| `grossMargin` | `form` | — | `number` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `openDate` | `form` | — | `Date` (date-time) | no |
| `probability` | `form` | — | `number` | no |
| `productTotal` | `form` | — | `number` | no |
| `product` | `form` | — | `string` | no |
| `reason` | `form` | — | `string` | no |
| `source` | `form` | — | `string` | no |
| `sourceId` | `form` | — | `string` | no |
| `stage` | `form` | — | `ActWebApiModelsOpportunitiesStageVariantVthvwc` | no |
| `status` | `form` | — | `StatusOpen` | no |
| `statusName` | `form` | — | `string` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `totalPerCompany` | `form` | — | `number` | no |
| `totalPerContact` | `form` | — | `number` | no |
| `totalPerGroup` | `form` | — | `number` | no |
| `weightedTotal` | `form` | — | `number` | no |
| `quickbooksInvoiceId` | `form` | — | `string` | no |
| `relatedEntitiesResolver` | `form` | — | `boolean` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsContactsEmbeddedContact` | `actWebApiModelsContactsEmbeddedContactSchema` | `src/models/act-web-api-models-contacts-embedded-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesStageVariantVthvwc` | `actWebApiModelsOpportunitiesStageVariantVthvwcSchema` | `src/models/act-web-api-models-opportunities-stage-variant-vthvwc.ts` |
| `StatusOpen` | `statusOpenSchema` | `src/models/status-open.ts` |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesPutAssociatedOpportunitiesToCompany9E6C3979

- **Signature**: `opportunitiesPutAssociatedOpportunitiesToCompany9E6C3979(request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Error>`
- **Wire**: `PUT /api/companies/{companyId}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompany9E6C3979Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |
| `opportunities` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesPutAssociatedOpportunitiesToCompanyB42852B2

- **Signature**: `opportunitiesPutAssociatedOpportunitiesToCompanyB42852B2(request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Error>`
- **Wire**: `PUT /api/companies/{companyId}/associated-opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutAssociatedOpportunitiesToCompanyB42852B2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `opportunityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesPutAssociatedOpportunitiesToContact11F1253C

- **Signature**: `opportunitiesPutAssociatedOpportunitiesToContact11F1253C(request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToContact11F1253CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesPutAssociatedOpportunitiesToContact11F1253CError>`
- **Wire**: `PUT /api/contacts/{contactId}/associated-opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutAssociatedOpportunitiesToContact11F1253CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutAssociatedOpportunitiesToContact11F1253CRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `opportunityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesPutAssociatedOpportunitiesToContactA692E128

- **Signature**: `opportunitiesPutAssociatedOpportunitiesToContactA692E128(request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToContactA692E128Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesPutAssociatedOpportunitiesToContactA692E128Error>`
- **Wire**: `PUT /api/contacts/{contactId}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutAssociatedOpportunitiesToContactA692E128Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutAssociatedOpportunitiesToContactA692E128Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `opportunities` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesPutAssociatedOpportunitiesToGroup1Af6F015

- **Signature**: `opportunitiesPutAssociatedOpportunitiesToGroup1Af6F015(request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Error>`
- **Wire**: `PUT /api/groups/{groupId}/associated-opportunities`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup1Af6F015Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |
| `opportunities` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesPutAssociatedOpportunitiesToGroup5Bc8251D

- **Signature**: `opportunitiesPutAssociatedOpportunitiesToGroup5Bc8251D(request: Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[], Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DError>`
- **Wire**: `PUT /api/groups/{groupId}/associated-opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutAssociatedOpportunitiesToGroup5Bc8251DRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `opportunityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

### opportunitiesPutOpportunityAccessors9206D7E6

- **Signature**: `opportunitiesPutOpportunityAccessors9206D7E6(request: Opportunities.OpportunitiesPutOpportunityAccessors9206D7E6Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Opportunities.OpportunitiesPutOpportunityAccessors9206D7E6Error>`
- **Wire**: `PUT /api/opportunities/{opportunityId}/access`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutOpportunityAccessors9206D7E6Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutOpportunityAccessors9206D7E6Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `type` | `form` | `Type` | no |
| `accessors` | `form` | `ActWebApiModelsUsersAccessor[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Type` | `typeSchema` | `src/models/type.ts` |
| `ActWebApiModelsUsersAccessor` | `actWebApiModelsUsersAccessorSchema` | `src/models/act-web-api-models-users-accessor.ts` |
| `ActWebApiModelsContactsAccessLevel` | `actWebApiModelsContactsAccessLevelSchema` | `src/models/act-web-api-models-contacts-access-level.ts` |

### opportunitiesPutOpportunityProcess2391Cbff

- **Signature**: `opportunitiesPutOpportunityProcess2391Cbff(request: Opportunities.OpportunitiesPutOpportunityProcess2391CbffRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi, Opportunities.OpportunitiesPutOpportunityProcess2391CbffError>`
- **Wire**: `PUT /api/opportunities/processes/{processId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutOpportunityProcess2391CbffError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutOpportunityProcess2391CbffRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `processId` | `path` | `string` | yes |
| `id` | `form` | `string` | no |
| `name` | `form` | `string` | no |
| `description` | `form` | `string` | no |
| `status` | `form` | `StatusActWebApiGroupsApi` | no |
| `stagesCount` | `form` | `number` | no |
| `stages` | `form` | `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusActWebApiGroupsApi` | `statusActWebApiGroupsApiSchema` | `src/models/status-act-web-api-groups-api.ts` |
| `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.ts` |
| `ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-process-act-web-api-opportunities-api.ts` |

### opportunitiesPutOpportunityProduct9E7Ea7C6

- **Signature**: `opportunitiesPutOpportunityProduct9E7Ea7C6(request: Opportunities.OpportunitiesPutOpportunityProduct9E7Ea7C6Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityProduct, Opportunities.OpportunitiesPutOpportunityProduct9E7Ea7C6Error>`
- **Wire**: `PUT /api/opportunities/{opportunityId}/products/{productId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityProduct`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutOpportunityProduct9E7Ea7C6Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutOpportunityProduct9E7Ea7C6Request` (22):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `opportunityIdTemplate` | `path` | `opportunityId` | `string` | yes |
| `productIdTemplate` | `path` | `productId` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `cost` | `form` | — | `number` | no |
| `createDate` | `form` | — | `Date` (date-time) | no |
| `discount` | `form` | — | `number` | no |
| `discountPrice` | `form` | — | `number` | no |
| `editDate` | `form` | — | `Date` (date-time) | no |
| `itemNumber` | `form` | — | `string` | no |
| `opportunityId` | `form` | `opportunityID` | `string` | no |
| `price` | `form` | — | `number` | no |
| `productId` | `form` | `productID` | `string` | no |
| `quantity` | `form` | — | `number` | no |
| `type` | `form` | — | `string` | no |
| `total` | `form` | — | `number` | no |
| `isQuickbooksProduct` | `form` | — | `boolean` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunityProduct` | `actWebApiModelsOpportunitiesOpportunityProductSchema` | `src/models/act-web-api-models-opportunities-opportunity-product.ts` |

### opportunitiesPutOpportunityStageC1A3196D

- **Signature**: `opportunitiesPutOpportunityStageC1A3196D(request: Opportunities.OpportunitiesPutOpportunityStageC1A3196DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi, Opportunities.OpportunitiesPutOpportunityStageC1A3196DError>`
- **Wire**: `PUT /api/opportunities/stages/{stageId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutOpportunityStageC1A3196DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutOpportunityStageC1A3196DRequest` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `stageId` | `path` | `string` | yes |
| `id` | `form` | `string` | no |
| `name` | `form` | `string` | no |
| `description` | `form` | `string` | no |
| `probability` | `form` | `number` | no |
| `number` | `form` | `number` | no |
| `process` | `form` | `ActWebApiModelsOpportunitiesProcessVariantAziqqt` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesProcessVariantAziqqt` | `actWebApiModelsOpportunitiesProcessVariantAziqqtSchema` | `src/models/act-web-api-models-opportunities-process-variant-aziqqt.ts` |
| `ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.ts` |

### opportunitiesPutOpportunityA7A0Ec30

- **Signature**: `opportunitiesPutOpportunityA7A0Ec30(request: Opportunities.OpportunitiesPutOpportunityA7A0Ec30Request, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi, Opportunities.OpportunitiesPutOpportunityA7A0Ec30Error>`
- **Wire**: `PUT /api/opportunities/{opportunityId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Opportunities.OpportunitiesPutOpportunityA7A0Ec30Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Opportunities.OpportunitiesPutOpportunityA7A0Ec30Request` (40):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `opportunityId` | `path` | — | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `actualCloseDate` | `form` | — | `Date` (date-time) | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `competitor` | `form` | — | `string` | no |
| `contactNames` | `form` | — | `string` | no |
| `contacts` | `form` | — | `ActWebApiModelsContactsEmbeddedContact[]` | no |
| `creator` | `form` | — | `string` | no |
| `daysOpen` | `form` | — | `number` | no |
| `daysInStage` | `form` | — | `number` | no |
| `estimatedCloseDate` | `form` | — | `Date` (date-time) | no |
| `stageStartDate` | `form` | — | `Date` (date-time) | no |
| `grossMargin` | `form` | — | `number` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `openDate` | `form` | — | `Date` (date-time) | no |
| `probability` | `form` | — | `number` | no |
| `productTotal` | `form` | — | `number` | no |
| `product` | `form` | — | `string` | no |
| `reason` | `form` | — | `string` | no |
| `source` | `form` | — | `string` | no |
| `sourceId` | `form` | — | `string` | no |
| `stage` | `form` | — | `ActWebApiModelsOpportunitiesStageVariantVthvwc` | no |
| `status` | `form` | — | `StatusOpen` | no |
| `statusName` | `form` | — | `string` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `totalPerCompany` | `form` | — | `number` | no |
| `totalPerContact` | `form` | — | `number` | no |
| `totalPerGroup` | `form` | — | `number` | no |
| `weightedTotal` | `form` | — | `number` | no |
| `quickbooksInvoiceId` | `form` | — | `string` | no |
| `relatedEntitiesResolver` | `form` | — | `boolean` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsContactsEmbeddedContact` | `actWebApiModelsContactsEmbeddedContactSchema` | `src/models/act-web-api-models-contacts-embedded-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesStageVariantVthvwc` | `actWebApiModelsOpportunitiesStageVariantVthvwcSchema` | `src/models/act-web-api-models-opportunities-stage-variant-vthvwc.ts` |
| `StatusOpen` | `statusOpenSchema` | `src/models/status-open.ts` |
| `ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi` | `actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema` | `src/models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.ts` |

