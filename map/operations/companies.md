<!-- Generated file — do not edit; regenerated with the SDK. -->

# Companies — operations

Accessor: `client.companies` · Source: `src/resources/companies.ts` · 23 operations · Request and error types: namespace `Companies`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### companiesDeleteAssociatedCompaniesFromContactE46F5427

- **Signature**: `companiesDeleteAssociatedCompaniesFromContactE46F5427(request: Companies.CompaniesDeleteAssociatedCompaniesFromContactE46F5427Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Companies.CompaniesDeleteAssociatedCompaniesFromContactE46F5427Error>`
- **Wire**: `DELETE /api/contacts/{contactId}/associated-companies`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesDeleteAssociatedCompaniesFromContactE46F5427Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesDeleteAssociatedCompaniesFromContactE46F5427Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `companies` | `form` | `string[]` | no |

### companiesDeleteAssociatedCompaniesFromContactF2Baec23

- **Signature**: `companiesDeleteAssociatedCompaniesFromContactF2Baec23(request: Companies.CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Companies.CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Error>`
- **Wire**: `DELETE /api/contacts/{contactId}/associated-companies/{companyId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesDeleteAssociatedCompaniesFromContactF2Baec23Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `companyId` | `path` | `string` | yes |

### companiesDeleteAssociatedCompaniesFromOpportunity5A36C037

- **Signature**: `companiesDeleteAssociatedCompaniesFromOpportunity5A36C037(request: Companies.CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Companies.CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Error>`
- **Wire**: `DELETE /api/opportunities/{opportunityId}/associated-companies/{companyId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesDeleteAssociatedCompaniesFromOpportunity5A36C037Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `companyId` | `path` | `string` | yes |

### companiesDeleteAssociatedCompaniesFromOpportunityC7536000

- **Signature**: `companiesDeleteAssociatedCompaniesFromOpportunityC7536000(request: Companies.CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Companies.CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Error>`
- **Wire**: `DELETE /api/opportunities/{opportunityId}/associated-companies`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesDeleteAssociatedCompaniesFromOpportunityC7536000Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `companies` | `form` | `string[]` | no |

### companiesDeleteCompanyB5D7C6B0

- **Signature**: `companiesDeleteCompanyB5D7C6B0(request: Companies.CompaniesDeleteCompanyB5D7C6B0Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Companies.CompaniesDeleteCompanyB5D7C6B0Error>`
- **Wire**: `DELETE /api/companies/{companyId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesDeleteCompanyB5D7C6B0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesDeleteCompanyB5D7C6B0Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |

### companiesGetAssociatedCompaniesByContact87388C7A

- **Signature**: `companiesGetAssociatedCompaniesByContact87388C7A(request: Companies.CompaniesGetAssociatedCompaniesByContact87388C7ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompany[], Companies.CompaniesGetAssociatedCompaniesByContact87388C7AError>`
- **Wire**: `GET /api/contacts/{contactId}/associated-companies`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCompaniesCompany[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesGetAssociatedCompaniesByContact87388C7AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesGetAssociatedCompaniesByContact87388C7ARequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesCompany` | `actWebApiModelsCompaniesCompanySchema` | `src/models/act-web-api-models-companies-company.ts` |

### companiesGetAssociatedCompaniesFromActivity67Cdae40

- **Signature**: `companiesGetAssociatedCompaniesFromActivity67Cdae40(request: Companies.CompaniesGetAssociatedCompaniesFromActivity67Cdae40Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompany[], Companies.CompaniesGetAssociatedCompaniesFromActivity67Cdae40Error>`
- **Wire**: `GET /api/activities/{activityId}/associated-companies`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCompaniesCompany[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesGetAssociatedCompaniesFromActivity67Cdae40Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesGetAssociatedCompaniesFromActivity67Cdae40Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `activityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesCompany` | `actWebApiModelsCompaniesCompanySchema` | `src/models/act-web-api-models-companies-company.ts` |

### companiesGetAssociatedCompaniesFromCustomEntity86Bb9475

- **Signature**: `companiesGetAssociatedCompaniesFromCustomEntity86Bb9475(request: Companies.CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompany[], Companies.CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Error>`
- **Wire**: `GET /api/{entityName}/{id}/associated-companies`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCompaniesCompany[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesGetAssociatedCompaniesFromCustomEntity86Bb9475Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesCompany` | `actWebApiModelsCompaniesCompanySchema` | `src/models/act-web-api-models-companies-company.ts` |

### companiesGetAssociatedCompaniesFromOpportunity2E5B3F85

- **Signature**: `companiesGetAssociatedCompaniesFromOpportunity2E5B3F85(request: Companies.CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompany[], Companies.CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Error>`
- **Wire**: `GET /api/opportunities/{opportunityId}/associated-companies`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCompaniesCompany[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesGetAssociatedCompaniesFromOpportunity2E5B3F85Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesCompany` | `actWebApiModelsCompaniesCompanySchema` | `src/models/act-web-api-models-companies-company.ts` |

### companiesGetCompaniesBf3259E6

- **Signature**: `companiesGetCompaniesBf3259E6(options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompany[], Companies.CompaniesGetCompaniesBf3259E6Error>`
- **Wire**: `GET /api/companies`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCompaniesCompany[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesGetCompaniesBf3259E6Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesCompany` | `actWebApiModelsCompaniesCompanySchema` | `src/models/act-web-api-models-companies-company.ts` |

### companiesGetCompanyAccessLevelBbd21Bbe

- **Signature**: `companiesGetCompanyAccessLevelBbd21Bbe(request: Companies.CompaniesGetCompanyAccessLevelBbd21BbeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Companies.CompaniesGetCompanyAccessLevelBbd21BbeError>`
- **Wire**: `GET /api/companies/{companyId}/access`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesGetCompanyAccessLevelBbd21BbeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesGetCompanyAccessLevelBbd21BbeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsAccessLevel` | `actWebApiModelsContactsAccessLevelSchema` | `src/models/act-web-api-models-contacts-access-level.ts` |

### companiesGetCompanyDivisionsE369E41D

- **Signature**: `companiesGetCompanyDivisionsE369E41D(request: Companies.CompaniesGetCompanyDivisionsE369E41DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesSubCompany[], Companies.CompaniesGetCompanyDivisionsE369E41DError>`
- **Wire**: `GET /api/companies/{companyId}/divisions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCompaniesSubCompany[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesGetCompanyDivisionsE369E41DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesGetCompanyDivisionsE369E41DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesSubCompany` | `actWebApiModelsCompaniesSubCompanySchema` | `src/models/act-web-api-models-companies-sub-company.ts` |

### companiesGetCompanyWebInfo45513234

- **Signature**: `companiesGetCompanyWebInfo45513234(options?: RequestOptions): ApiPromise<ActWebApiModelsUsersWebInfo[], Companies.CompaniesGetCompanyWebInfo45513234Error>`
- **Wire**: `GET /api/companies/webinfo`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersWebInfo[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesGetCompanyWebInfo45513234Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersWebInfo` | `actWebApiModelsUsersWebInfoSchema` | `src/models/act-web-api-models-users-web-info.ts` |

### companiesGetCompanyAc884Df5

- **Signature**: `companiesGetCompanyAc884Df5(request: Companies.CompaniesGetCompanyAc884Df5Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompany, Companies.CompaniesGetCompanyAc884Df5Error>`
- **Wire**: `GET /api/companies/{companyId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCompaniesCompany`
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesGetCompanyAc884Df5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesGetCompanyAc884Df5Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesCompany` | `actWebApiModelsCompaniesCompanySchema` | `src/models/act-web-api-models-companies-company.ts` |

### companiesPatchCompany316D8304

- **Signature**: `companiesPatchCompany316D8304(request: Companies.CompaniesPatchCompany316D8304Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompany, Companies.CompaniesPatchCompany316D8304Error>`
- **Wire**: `PATCH /api/companies/{companyId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsCompaniesCompany`
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesPatchCompany316D8304Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesPatchCompany316D8304Request` (37):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `companyId` | `path` | — | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `address` | `form` | — | `ActWebApiModelsAddressVariantSuwimi` | no |
| `billingAddress` | `form` | — | `ActWebApiModelsAddressVariantWxdvxv` | no |
| `description` | `form` | — | `string` | no |
| `division` | `form` | — | `string` | no |
| `fax` | `form` | — | `string` | no |
| `faxExtension` | `form` | — | `string` | no |
| `hasDivisions` | `form` | — | `boolean` | no |
| `hierarchyLevel` | `form` | — | `number` | no |
| `idStatus` | `form` | — | `string` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `industry` | `form` | — | `string` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `numberOfEmployees` | `form` | — | `number` | no |
| `rootParentId` | `form` | `rootParentID` | `string` | no |
| `parentId` | `form` | `parentID` | `string` | no |
| `phone` | `form` | — | `string` | no |
| `phoneExtension` | `form` | — | `string` | no |
| `referredBy` | `form` | — | `string` | no |
| `region` | `form` | — | `string` | no |
| `revenue` | `form` | — | `number` | no |
| `shippingAddress` | `form` | — | `ActWebApiModelsAddressVariantUbgfaa` | no |
| `sicCode` | `form` | — | `string` | no |
| `territory` | `form` | — | `string` | no |
| `tickerSymbol` | `form` | — | `string` | no |
| `tollFreePhone` | `form` | — | `string` | no |
| `tollFreeExtension` | `form` | — | `string` | no |
| `website` | `form` | — | `string` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAddressVariantSuwimi` | `actWebApiModelsAddressVariantSuwimiSchema` | `src/models/act-web-api-models-address-variant-suwimi.ts` |
| `ActWebApiModelsAddressVariantWxdvxv` | `actWebApiModelsAddressVariantWxdvxvSchema` | `src/models/act-web-api-models-address-variant-wxdvxv.ts` |
| `ActWebApiModelsAddressVariantUbgfaa` | `actWebApiModelsAddressVariantUbgfaaSchema` | `src/models/act-web-api-models-address-variant-ubgfaa.ts` |
| `ActWebApiModelsCompaniesCompany` | `actWebApiModelsCompaniesCompanySchema` | `src/models/act-web-api-models-companies-company.ts` |

### companiesPostCompany6941Acd1

- **Signature**: `companiesPostCompany6941Acd1(request?: Companies.CompaniesPostCompany6941Acd1Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompany, Companies.CompaniesPostCompany6941Acd1Error>`
- **Wire**: `POST /api/companies`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsCompaniesCompany`
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesPostCompany6941Acd1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesPostCompany6941Acd1Request` (36):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `address` | `form` | — | `ActWebApiModelsAddressVariantSuwimi` | no |
| `billingAddress` | `form` | — | `ActWebApiModelsAddressVariantWxdvxv` | no |
| `description` | `form` | — | `string` | no |
| `division` | `form` | — | `string` | no |
| `fax` | `form` | — | `string` | no |
| `faxExtension` | `form` | — | `string` | no |
| `hasDivisions` | `form` | — | `boolean` | no |
| `hierarchyLevel` | `form` | — | `number` | no |
| `idStatus` | `form` | — | `string` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `industry` | `form` | — | `string` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `numberOfEmployees` | `form` | — | `number` | no |
| `rootParentId` | `form` | `rootParentID` | `string` | no |
| `parentId` | `form` | `parentID` | `string` | no |
| `phone` | `form` | — | `string` | no |
| `phoneExtension` | `form` | — | `string` | no |
| `referredBy` | `form` | — | `string` | no |
| `region` | `form` | — | `string` | no |
| `revenue` | `form` | — | `number` | no |
| `shippingAddress` | `form` | — | `ActWebApiModelsAddressVariantUbgfaa` | no |
| `sicCode` | `form` | — | `string` | no |
| `territory` | `form` | — | `string` | no |
| `tickerSymbol` | `form` | — | `string` | no |
| `tollFreePhone` | `form` | — | `string` | no |
| `tollFreeExtension` | `form` | — | `string` | no |
| `website` | `form` | — | `string` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAddressVariantSuwimi` | `actWebApiModelsAddressVariantSuwimiSchema` | `src/models/act-web-api-models-address-variant-suwimi.ts` |
| `ActWebApiModelsAddressVariantWxdvxv` | `actWebApiModelsAddressVariantWxdvxvSchema` | `src/models/act-web-api-models-address-variant-wxdvxv.ts` |
| `ActWebApiModelsAddressVariantUbgfaa` | `actWebApiModelsAddressVariantUbgfaaSchema` | `src/models/act-web-api-models-address-variant-ubgfaa.ts` |
| `ActWebApiModelsCompaniesCompany` | `actWebApiModelsCompaniesCompanySchema` | `src/models/act-web-api-models-companies-company.ts` |

### companiesPutAssociatedCompaniesToContact49B35Db0

- **Signature**: `companiesPutAssociatedCompaniesToContact49B35Db0(request: Companies.CompaniesPutAssociatedCompaniesToContact49B35Db0Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContact[], Companies.CompaniesPutAssociatedCompaniesToContact49B35Db0Error>`
- **Wire**: `PUT /api/contacts/{contactId}/associated-companies/{companyId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContact[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesPutAssociatedCompaniesToContact49B35Db0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesPutAssociatedCompaniesToContact49B35Db0Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `companyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContact` | `actWebApiModelsContactsContactSchema` | `src/models/act-web-api-models-contacts-contact.ts` |

### companiesPutAssociatedCompaniesToContactB13F22Ef

- **Signature**: `companiesPutAssociatedCompaniesToContactB13F22Ef(request: Companies.CompaniesPutAssociatedCompaniesToContactB13F22EfRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContact[], Companies.CompaniesPutAssociatedCompaniesToContactB13F22EfError>`
- **Wire**: `PUT /api/contacts/{contactId}/associated-companies`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContact[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesPutAssociatedCompaniesToContactB13F22EfError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesPutAssociatedCompaniesToContactB13F22EfRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `companies` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContact` | `actWebApiModelsContactsContactSchema` | `src/models/act-web-api-models-contacts-contact.ts` |

### companiesPutAssociatedCompaniesToOpportunityD1Eda1D2

- **Signature**: `companiesPutAssociatedCompaniesToOpportunityD1Eda1D2(request: Companies.CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContact[], Companies.CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Error>`
- **Wire**: `PUT /api/opportunities/{opportunityId}/associated-companies`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContact[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesPutAssociatedCompaniesToOpportunityD1Eda1D2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `companies` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContact` | `actWebApiModelsContactsContactSchema` | `src/models/act-web-api-models-contacts-contact.ts` |

### companiesPutAssociatedCompaniesToOpportunityD9F284C2

- **Signature**: `companiesPutAssociatedCompaniesToOpportunityD9F284C2(request: Companies.CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContact[], Companies.CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Error>`
- **Wire**: `PUT /api/opportunities/{opportunityId}/associated-companies/{companyId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContact[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesPutAssociatedCompaniesToOpportunityD9F284C2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `companyId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContact` | `actWebApiModelsContactsContactSchema` | `src/models/act-web-api-models-contacts-contact.ts` |

### companiesPutCompanyAccessorsF48F95Ca

- **Signature**: `companiesPutCompanyAccessorsF48F95Ca(request: Companies.CompaniesPutCompanyAccessorsF48F95CaRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Companies.CompaniesPutCompanyAccessorsF48F95CaError>`
- **Wire**: `PUT /api/companies/{companyId}/access`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesPutCompanyAccessorsF48F95CaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesPutCompanyAccessorsF48F95CaRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `type` | `form` | `Type` | no |
| `accessors` | `form` | `ActWebApiModelsUsersAccessor[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Type` | `typeSchema` | `src/models/type.ts` |
| `ActWebApiModelsUsersAccessor` | `actWebApiModelsUsersAccessorSchema` | `src/models/act-web-api-models-users-accessor.ts` |
| `ActWebApiModelsContactsAccessLevel` | `actWebApiModelsContactsAccessLevelSchema` | `src/models/act-web-api-models-contacts-access-level.ts` |

### companiesPutCompanyWebInfo3631Acf6

- **Signature**: `companiesPutCompanyWebInfo3631Acf6(request: Companies.CompaniesPutCompanyWebInfo3631Acf6Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Companies.CompaniesPutCompanyWebInfo3631Acf6Error>`
- **Wire**: `PUT /api/companies/webinfo/{id}/HyperLink/{linkId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesPutCompanyWebInfo3631Acf6Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesPutCompanyWebInfo3631Acf6Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `linkId` | `path` | — | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `href` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsAccessLevel` | `actWebApiModelsContactsAccessLevelSchema` | `src/models/act-web-api-models-contacts-access-level.ts` |

### companiesPutCompanyA1350C65

- **Signature**: `companiesPutCompanyA1350C65(request: Companies.CompaniesPutCompanyA1350C65Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompany, Companies.CompaniesPutCompanyA1350C65Error>`
- **Wire**: `PUT /api/companies/{companyId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsCompaniesCompany`
- **Error**: `ActError` with `kind: "api"`, an instance of `Companies.CompaniesPutCompanyA1350C65Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Companies.CompaniesPutCompanyA1350C65Request` (37):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `companyId` | `path` | — | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `address` | `form` | — | `ActWebApiModelsAddressVariantSuwimi` | no |
| `billingAddress` | `form` | — | `ActWebApiModelsAddressVariantWxdvxv` | no |
| `description` | `form` | — | `string` | no |
| `division` | `form` | — | `string` | no |
| `fax` | `form` | — | `string` | no |
| `faxExtension` | `form` | — | `string` | no |
| `hasDivisions` | `form` | — | `boolean` | no |
| `hierarchyLevel` | `form` | — | `number` | no |
| `idStatus` | `form` | — | `string` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `industry` | `form` | — | `string` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `numberOfEmployees` | `form` | — | `number` | no |
| `rootParentId` | `form` | `rootParentID` | `string` | no |
| `parentId` | `form` | `parentID` | `string` | no |
| `phone` | `form` | — | `string` | no |
| `phoneExtension` | `form` | — | `string` | no |
| `referredBy` | `form` | — | `string` | no |
| `region` | `form` | — | `string` | no |
| `revenue` | `form` | — | `number` | no |
| `shippingAddress` | `form` | — | `ActWebApiModelsAddressVariantUbgfaa` | no |
| `sicCode` | `form` | — | `string` | no |
| `territory` | `form` | — | `string` | no |
| `tickerSymbol` | `form` | — | `string` | no |
| `tollFreePhone` | `form` | — | `string` | no |
| `tollFreeExtension` | `form` | — | `string` | no |
| `website` | `form` | — | `string` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAddressVariantSuwimi` | `actWebApiModelsAddressVariantSuwimiSchema` | `src/models/act-web-api-models-address-variant-suwimi.ts` |
| `ActWebApiModelsAddressVariantWxdvxv` | `actWebApiModelsAddressVariantWxdvxvSchema` | `src/models/act-web-api-models-address-variant-wxdvxv.ts` |
| `ActWebApiModelsAddressVariantUbgfaa` | `actWebApiModelsAddressVariantUbgfaaSchema` | `src/models/act-web-api-models-address-variant-ubgfaa.ts` |
| `ActWebApiModelsCompaniesCompany` | `actWebApiModelsCompaniesCompanySchema` | `src/models/act-web-api-models-companies-company.ts` |

