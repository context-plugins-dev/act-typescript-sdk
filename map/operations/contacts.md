<!-- Generated file — do not edit; regenerated with the SDK. -->

# Contacts — operations

Accessor: `client.contacts` · Source: `src/resources/contacts.ts` · 33 operations · Request and error types: namespace `Contacts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### contactsDeleteAssociatedContactsFromCompany01636144

- **Signature**: `contactsDeleteAssociatedContactsFromCompany01636144(request: Contacts.ContactsDeleteAssociatedContactsFromCompany01636144Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteAssociatedContactsFromCompany01636144Error>`
- **Wire**: `DELETE /api/companies/{companyId}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsDeleteAssociatedContactsFromCompany01636144Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsDeleteAssociatedContactsFromCompany01636144Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `contacts` | `form` | `string[]` | no |

### contactsDeleteAssociatedContactsFromCompanyBf82Bc0F

- **Signature**: `contactsDeleteAssociatedContactsFromCompanyBf82Bc0F(request: Contacts.ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FError>`
- **Wire**: `DELETE /api/companies/{companyId}/associated-contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsDeleteAssociatedContactsFromCompanyBf82Bc0FRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

### contactsDeleteAssociatedContactsFromGroup62F8F0Fa

- **Signature**: `contactsDeleteAssociatedContactsFromGroup62F8F0Fa(request: Contacts.ContactsDeleteAssociatedContactsFromGroup62F8F0FaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteAssociatedContactsFromGroup62F8F0FaError>`
- **Wire**: `DELETE /api/groups/{groupId}/associated-contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsDeleteAssociatedContactsFromGroup62F8F0FaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsDeleteAssociatedContactsFromGroup62F8F0FaRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

### contactsDeleteAssociatedContactsFromGroupAcb6D180

- **Signature**: `contactsDeleteAssociatedContactsFromGroupAcb6D180(request: Contacts.ContactsDeleteAssociatedContactsFromGroupAcb6D180Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteAssociatedContactsFromGroupAcb6D180Error>`
- **Wire**: `DELETE /api/groups/{groupId}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsDeleteAssociatedContactsFromGroupAcb6D180Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsDeleteAssociatedContactsFromGroupAcb6D180Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `contacts` | `form` | `string[]` | no |

### contactsDeleteAssociatedContactsFromOpportunity1D52Afd2

- **Signature**: `contactsDeleteAssociatedContactsFromOpportunity1D52Afd2(request: Contacts.ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Error>`
- **Wire**: `DELETE /api/opportunities/{opportunityId}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsDeleteAssociatedContactsFromOpportunity1D52Afd2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `contacts` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsDeleteAssociatedContactsFromOpportunity474A1A27

- **Signature**: `contactsDeleteAssociatedContactsFromOpportunity474A1A27(request: Contacts.ContactsDeleteAssociatedContactsFromOpportunity474A1A27Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsDeleteAssociatedContactsFromOpportunity474A1A27Error>`
- **Wire**: `DELETE /api/opportunities/{opportunityId}/associated-contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsDeleteAssociatedContactsFromOpportunity474A1A27Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsDeleteAssociatedContactsFromOpportunity474A1A27Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsDeleteContact59870332

- **Signature**: `contactsDeleteContact59870332(request: Contacts.ContactsDeleteContact59870332Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Contacts.ContactsDeleteContact59870332Error>`
- **Wire**: `DELETE /api/contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsDeleteContact59870332Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsDeleteContact59870332Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |

### contactsGetAssociatedContactsFromCompany34A1C438

- **Signature**: `contactsGetAssociatedContactsFromCompany34A1C438(request: Contacts.ContactsGetAssociatedContactsFromCompany34A1C438Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsGetAssociatedContactsFromCompany34A1C438Error>`
- **Wire**: `GET /api/companies/{companyId}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetAssociatedContactsFromCompany34A1C438Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetAssociatedContactsFromCompany34A1C438Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsGetAssociatedContactsFromCustomEntity6197F6E7

- **Signature**: `contactsGetAssociatedContactsFromCustomEntity6197F6E7(request: Contacts.ContactsGetAssociatedContactsFromCustomEntity6197F6E7Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsGetAssociatedContactsFromCustomEntity6197F6E7Error>`
- **Wire**: `GET /api/{entityName}/{id}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetAssociatedContactsFromCustomEntity6197F6E7Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetAssociatedContactsFromCustomEntity6197F6E7Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsGetAssociatedContactsFromGroup8Fb71684

- **Signature**: `contactsGetAssociatedContactsFromGroup8Fb71684(request: Contacts.ContactsGetAssociatedContactsFromGroup8Fb71684Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsGetAssociatedContactsFromGroup8Fb71684Error>`
- **Wire**: `GET /api/groups/{groupId}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetAssociatedContactsFromGroup8Fb71684Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetAssociatedContactsFromGroup8Fb71684Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsGetAssociatedContactsFromOpportunity25342Ca2

- **Signature**: `contactsGetAssociatedContactsFromOpportunity25342Ca2(request: Contacts.ContactsGetAssociatedContactsFromOpportunity25342Ca2Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsGetAssociatedContactsFromOpportunity25342Ca2Error>`
- **Wire**: `GET /api/opportunities/{opportunityId}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetAssociatedContactsFromOpportunity25342Ca2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetAssociatedContactsFromOpportunity25342Ca2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsGetContactAccessLevel1Fd81Cbe

- **Signature**: `contactsGetContactAccessLevel1Fd81Cbe(request: Contacts.ContactsGetContactAccessLevel1Fd81CbeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Contacts.ContactsGetContactAccessLevel1Fd81CbeError>`
- **Wire**: `GET /api/contacts/{contactId}/access`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetContactAccessLevel1Fd81CbeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetContactAccessLevel1Fd81CbeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsAccessLevel` | `actWebApiModelsContactsAccessLevelSchema` | `src/models/act-web-api-models-contacts-access-level.ts` |

### contactsGetContactWebInfo52862Aa8

- **Signature**: `contactsGetContactWebInfo52862Aa8(options?: RequestOptions): ApiPromise<ActWebApiModelsUsersWebInfo[], Contacts.ContactsGetContactWebInfo52862Aa8Error>`
- **Wire**: `GET /api/contacts/webinfo`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersWebInfo[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetContactWebInfo52862Aa8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersWebInfo` | `actWebApiModelsUsersWebInfoSchema` | `src/models/act-web-api-models-users-web-info.ts` |

### contactsGetContactE09Eb702

- **Signature**: `contactsGetContactE09Eb702(request: Contacts.ContactsGetContactE09Eb702Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi, Contacts.ContactsGetContactE09Eb702Error>`
- **Wire**: `GET /api/contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetContactE09Eb702Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetContactE09Eb702Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsGetContactsByGroupArray1477F23B

- **Signature**: `contactsGetContactsByGroupArray1477F23B(request?: Contacts.ContactsGetContactsByGroupArray1477F23BRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsGetContactsByGroupArray1477F23BError>`
- **Wire**: `GET /api/group-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetContactsByGroupArray1477F23BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetContactsByGroupArray1477F23BRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ids` | `query` | `string[]` | no |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsGetContactsByIds55F074Bd

- **Signature**: `contactsGetContactsByIds55F074Bd(request: Contacts.ContactsGetContactsByIds55F074BdRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsGetContactsByIds55F074BdError>`
- **Wire**: `GET /api/contacts/by-ids`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetContactsByIds55F074BdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetContactsByIds55F074BdRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `ids` | `query` | `string[]` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsGetContactsNearby79C9A6E2

- **Signature**: `contactsGetContactsNearby79C9A6E2(request: Contacts.ContactsGetContactsNearby79C9A6E2Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsGetContactsNearby79C9A6E2Error>`
- **Wire**: `GET /api/contacts/nearby`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetContactsNearby79C9A6E2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetContactsNearby79C9A6E2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `latitude` | `query` | `number` | yes |
| `longitude` | `query` | `number` | yes |
| `radius` | `query` | `number` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsGetContacts70C5959A

- **Signature**: `contactsGetContacts70C5959A(request?: Contacts.ContactsGetContacts70C5959ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsGetContacts70C5959AError>`
- **Wire**: `GET /api/contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetContacts70C5959AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetContacts70C5959ARequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsGetMyRecordA9Bca3Eb

- **Signature**: `contactsGetMyRecordA9Bca3Eb(request?: Contacts.ContactsGetMyRecordA9Bca3EbRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi, Contacts.ContactsGetMyRecordA9Bca3EbError>`
- **Wire**: `GET /api/contacts/myrecord`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsGetMyRecordA9Bca3EbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsGetMyRecordA9Bca3EbRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPatchContact7296Ff7D

- **Signature**: `contactsPatchContact7296Ff7D(request: Contacts.ContactsPatchContact7296Ff7DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi, Contacts.ContactsPatchContact7296Ff7DError>`
- **Wire**: `PATCH /api/contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPatchContact7296Ff7DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPatchContact7296Ff7DRequest` (72):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contactId` | `path` | — | `string` | yes |
| `phoneFormat` | `query` | — | `PhoneFormat` | no |
| `id` | `form` | — | `string` | no |
| `idStatus` | `form` | — | `string` | no |
| `isUser` | `form` | — | `boolean` | no |
| `company` | `form` | — | `string` | no |
| `department` | `form` | — | `string` | no |
| `companyId` | `form` | `companyID` | `string` | no |
| `contactType` | `form` | — | `string` | no |
| `namePrefix` | `form` | — | `string` | no |
| `firstName` | `form` | — | `string` | no |
| `middleName` | `form` | — | `string` | no |
| `lastName` | `form` | — | `string` | no |
| `nameSuffix` | `form` | — | `string` | no |
| `fullName` | `form` | — | `string` | no |
| `isFavorite` | `form` | — | `boolean` | no |
| `isImported` | `form` | — | `boolean` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `lastResults` | `form` | — | `string` | no |
| `lastEmail` | `form` | — | `Date` (date-time) | no |
| `lastAttempt` | `form` | — | `Date` (date-time) | no |
| `lastReach` | `form` | — | `Date` (date-time) | no |
| `lastMeeting` | `form` | — | `Date` (date-time) | no |
| `lastLetterSent` | `form` | — | `Date` (date-time) | no |
| `messengerId` | `form` | `messengerID` | `string` | no |
| `referredBy` | `form` | — | `string` | no |
| `salutation` | `form` | — | `string` | no |
| `jobTitle` | `form` | — | `string` | no |
| `amaScore` | `form` | — | `number` | no |
| `emailAddress` | `form` | — | `string` | no |
| `altEmailAddress` | `form` | — | `string` | no |
| `personalEmailAddress` | `form` | — | `string` | no |
| `website` | `form` | — | `string` | no |
| `birthday` | `form` | — | `Date` (date-time) | no |
| `businessAddress` | `form` | — | `ActWebApiModelsAddressVariantHnjfvw` | no |
| `businessPhone` | `form` | — | `string` | no |
| `businessExtension` | `form` | — | `string` | no |
| `businessCountryCode` | `form` | — | `number` | no |
| `businessMaskFormat` | `form` | — | `string` | no |
| `mobilePhone` | `form` | — | `string` | no |
| `mobileExtension` | `form` | — | `string` | no |
| `mobileCountryCode` | `form` | — | `number` | no |
| `mobileMaskFormat` | `form` | — | `string` | no |
| `faxPhone` | `form` | — | `string` | no |
| `faxExtension` | `form` | — | `string` | no |
| `faxCountryCode` | `form` | — | `number` | no |
| `faxMaskFormat` | `form` | — | `string` | no |
| `homeAddress` | `form` | — | `ActWebApiModelsAddressVariantBhwthg` | no |
| `homePhone` | `form` | — | `string` | no |
| `homeExtension` | `form` | — | `string` | no |
| `homeCountryCode` | `form` | — | `number` | no |
| `homeMaskFormat` | `form` | — | `string` | no |
| `alternatePhone` | `form` | — | `string` | no |
| `alternateExtension` | `form` | — | `string` | no |
| `alternateCountryCode` | `form` | — | `number` | no |
| `alternateMaskFormat` | `form` | — | `string` | no |
| `pagerPhone` | `form` | — | `string` | no |
| `pagerExtension` | `form` | — | `string` | no |
| `pagerCountryCode` | `form` | — | `number` | no |
| `pagerMaskFormat` | `form` | — | `string` | no |
| `aemOptOut` | `form` | — | `boolean` | no |
| `aemBounceBack` | `form` | — | `boolean` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `quickbooksId` | `form` | — | `string` | no |
| `nylasContactId` | `form` | — | `string` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsAddressVariantHnjfvw` | `actWebApiModelsAddressVariantHnjfvwSchema` | `src/models/act-web-api-models-address-variant-hnjfvw.ts` |
| `ActWebApiModelsAddressVariantBhwthg` | `actWebApiModelsAddressVariantBhwthgSchema` | `src/models/act-web-api-models-address-variant-bhwthg.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPostContact03914590

- **Signature**: `contactsPostContact03914590(request?: Contacts.ContactsPostContact03914590Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi, Contacts.ContactsPostContact03914590Error>`
- **Wire**: `POST /api/contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPostContact03914590Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPostContact03914590Request` (71):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `phoneFormat` | `query` | — | `PhoneFormat` | no |
| `id` | `form` | — | `string` | no |
| `idStatus` | `form` | — | `string` | no |
| `isUser` | `form` | — | `boolean` | no |
| `company` | `form` | — | `string` | no |
| `department` | `form` | — | `string` | no |
| `companyId` | `form` | `companyID` | `string` | no |
| `contactType` | `form` | — | `string` | no |
| `namePrefix` | `form` | — | `string` | no |
| `firstName` | `form` | — | `string` | no |
| `middleName` | `form` | — | `string` | no |
| `lastName` | `form` | — | `string` | no |
| `nameSuffix` | `form` | — | `string` | no |
| `fullName` | `form` | — | `string` | no |
| `isFavorite` | `form` | — | `boolean` | no |
| `isImported` | `form` | — | `boolean` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `lastResults` | `form` | — | `string` | no |
| `lastEmail` | `form` | — | `Date` (date-time) | no |
| `lastAttempt` | `form` | — | `Date` (date-time) | no |
| `lastReach` | `form` | — | `Date` (date-time) | no |
| `lastMeeting` | `form` | — | `Date` (date-time) | no |
| `lastLetterSent` | `form` | — | `Date` (date-time) | no |
| `messengerId` | `form` | `messengerID` | `string` | no |
| `referredBy` | `form` | — | `string` | no |
| `salutation` | `form` | — | `string` | no |
| `jobTitle` | `form` | — | `string` | no |
| `amaScore` | `form` | — | `number` | no |
| `emailAddress` | `form` | — | `string` | no |
| `altEmailAddress` | `form` | — | `string` | no |
| `personalEmailAddress` | `form` | — | `string` | no |
| `website` | `form` | — | `string` | no |
| `birthday` | `form` | — | `Date` (date-time) | no |
| `businessAddress` | `form` | — | `ActWebApiModelsAddressVariantHnjfvw` | no |
| `businessPhone` | `form` | — | `string` | no |
| `businessExtension` | `form` | — | `string` | no |
| `businessCountryCode` | `form` | — | `number` | no |
| `businessMaskFormat` | `form` | — | `string` | no |
| `mobilePhone` | `form` | — | `string` | no |
| `mobileExtension` | `form` | — | `string` | no |
| `mobileCountryCode` | `form` | — | `number` | no |
| `mobileMaskFormat` | `form` | — | `string` | no |
| `faxPhone` | `form` | — | `string` | no |
| `faxExtension` | `form` | — | `string` | no |
| `faxCountryCode` | `form` | — | `number` | no |
| `faxMaskFormat` | `form` | — | `string` | no |
| `homeAddress` | `form` | — | `ActWebApiModelsAddressVariantBhwthg` | no |
| `homePhone` | `form` | — | `string` | no |
| `homeExtension` | `form` | — | `string` | no |
| `homeCountryCode` | `form` | — | `number` | no |
| `homeMaskFormat` | `form` | — | `string` | no |
| `alternatePhone` | `form` | — | `string` | no |
| `alternateExtension` | `form` | — | `string` | no |
| `alternateCountryCode` | `form` | — | `number` | no |
| `alternateMaskFormat` | `form` | — | `string` | no |
| `pagerPhone` | `form` | — | `string` | no |
| `pagerExtension` | `form` | — | `string` | no |
| `pagerCountryCode` | `form` | — | `number` | no |
| `pagerMaskFormat` | `form` | — | `string` | no |
| `aemOptOut` | `form` | — | `boolean` | no |
| `aemBounceBack` | `form` | — | `boolean` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `quickbooksId` | `form` | — | `string` | no |
| `nylasContactId` | `form` | — | `string` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsAddressVariantHnjfvw` | `actWebApiModelsAddressVariantHnjfvwSchema` | `src/models/act-web-api-models-address-variant-hnjfvw.ts` |
| `ActWebApiModelsAddressVariantBhwthg` | `actWebApiModelsAddressVariantBhwthgSchema` | `src/models/act-web-api-models-address-variant-bhwthg.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutAssociatedContactsToCompany621Af2E3

- **Signature**: `contactsPutAssociatedContactsToCompany621Af2E3(request: Contacts.ContactsPutAssociatedContactsToCompany621Af2E3Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsPutAssociatedContactsToCompany621Af2E3Error>`
- **Wire**: `PUT /api/companies/{companyId}/associated-contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutAssociatedContactsToCompany621Af2E3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutAssociatedContactsToCompany621Af2E3Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutAssociatedContactsToCompanyAff2F533

- **Signature**: `contactsPutAssociatedContactsToCompanyAff2F533(request: Contacts.ContactsPutAssociatedContactsToCompanyAff2F533Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsPutAssociatedContactsToCompanyAff2F533Error>`
- **Wire**: `PUT /api/companies/{companyId}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutAssociatedContactsToCompanyAff2F533Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutAssociatedContactsToCompanyAff2F533Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `companyId` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |
| `contacts` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutAssociatedContactsToGroup4264268C

- **Signature**: `contactsPutAssociatedContactsToGroup4264268C(request: Contacts.ContactsPutAssociatedContactsToGroup4264268CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsPutAssociatedContactsToGroup4264268CError>`
- **Wire**: `PUT /api/groups/{groupId}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutAssociatedContactsToGroup4264268CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutAssociatedContactsToGroup4264268CRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |
| `contacts` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutAssociatedContactsToGroupF1Ca97F7

- **Signature**: `contactsPutAssociatedContactsToGroupF1Ca97F7(request: Contacts.ContactsPutAssociatedContactsToGroupF1Ca97F7Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsPutAssociatedContactsToGroupF1Ca97F7Error>`
- **Wire**: `PUT /api/groups/{groupId}/associated-contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutAssociatedContactsToGroupF1Ca97F7Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutAssociatedContactsToGroupF1Ca97F7Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutAssociatedContactsToOpportunity098F6405

- **Signature**: `contactsPutAssociatedContactsToOpportunity098F6405(request: Contacts.ContactsPutAssociatedContactsToOpportunity098F6405Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsPutAssociatedContactsToOpportunity098F6405Error>`
- **Wire**: `PUT /api/opportunities/{opportunityId}/associated-contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutAssociatedContactsToOpportunity098F6405Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutAssociatedContactsToOpportunity098F6405Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutAssociatedContactsToOpportunityC1B26508

- **Signature**: `contactsPutAssociatedContactsToOpportunityC1B26508(request: Contacts.ContactsPutAssociatedContactsToOpportunityC1B26508Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsPutAssociatedContactsToOpportunityC1B26508Error>`
- **Wire**: `PUT /api/opportunities/{opportunityId}/associated-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutAssociatedContactsToOpportunityC1B26508Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutAssociatedContactsToOpportunityC1B26508Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `contacts` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutContactAccessors626023E8

- **Signature**: `contactsPutContactAccessors626023E8(request: Contacts.ContactsPutContactAccessors626023E8Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Contacts.ContactsPutContactAccessors626023E8Error>`
- **Wire**: `PUT /api/contacts/{contactId}/access`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutContactAccessors626023E8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutContactAccessors626023E8Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `type` | `form` | `Type` | no |
| `accessors` | `form` | `ActWebApiModelsUsersAccessor[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Type` | `typeSchema` | `src/models/type.ts` |
| `ActWebApiModelsUsersAccessor` | `actWebApiModelsUsersAccessorSchema` | `src/models/act-web-api-models-users-accessor.ts` |
| `ActWebApiModelsContactsAccessLevel` | `actWebApiModelsContactsAccessLevelSchema` | `src/models/act-web-api-models-contacts-access-level.ts` |

### contactsPutContact9B5285C5

- **Signature**: `contactsPutContact9B5285C5(request: Contacts.ContactsPutContact9B5285C5Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi, Contacts.ContactsPutContact9B5285C5Error>`
- **Wire**: `PUT /api/contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutContact9B5285C5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutContact9B5285C5Request` (72):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contactId` | `path` | — | `string` | yes |
| `phoneFormat` | `query` | — | `PhoneFormat` | no |
| `id` | `form` | — | `string` | no |
| `idStatus` | `form` | — | `string` | no |
| `isUser` | `form` | — | `boolean` | no |
| `company` | `form` | — | `string` | no |
| `department` | `form` | — | `string` | no |
| `companyId` | `form` | `companyID` | `string` | no |
| `contactType` | `form` | — | `string` | no |
| `namePrefix` | `form` | — | `string` | no |
| `firstName` | `form` | — | `string` | no |
| `middleName` | `form` | — | `string` | no |
| `lastName` | `form` | — | `string` | no |
| `nameSuffix` | `form` | — | `string` | no |
| `fullName` | `form` | — | `string` | no |
| `isFavorite` | `form` | — | `boolean` | no |
| `isImported` | `form` | — | `boolean` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `lastResults` | `form` | — | `string` | no |
| `lastEmail` | `form` | — | `Date` (date-time) | no |
| `lastAttempt` | `form` | — | `Date` (date-time) | no |
| `lastReach` | `form` | — | `Date` (date-time) | no |
| `lastMeeting` | `form` | — | `Date` (date-time) | no |
| `lastLetterSent` | `form` | — | `Date` (date-time) | no |
| `messengerId` | `form` | `messengerID` | `string` | no |
| `referredBy` | `form` | — | `string` | no |
| `salutation` | `form` | — | `string` | no |
| `jobTitle` | `form` | — | `string` | no |
| `amaScore` | `form` | — | `number` | no |
| `emailAddress` | `form` | — | `string` | no |
| `altEmailAddress` | `form` | — | `string` | no |
| `personalEmailAddress` | `form` | — | `string` | no |
| `website` | `form` | — | `string` | no |
| `birthday` | `form` | — | `Date` (date-time) | no |
| `businessAddress` | `form` | — | `ActWebApiModelsAddressVariantHnjfvw` | no |
| `businessPhone` | `form` | — | `string` | no |
| `businessExtension` | `form` | — | `string` | no |
| `businessCountryCode` | `form` | — | `number` | no |
| `businessMaskFormat` | `form` | — | `string` | no |
| `mobilePhone` | `form` | — | `string` | no |
| `mobileExtension` | `form` | — | `string` | no |
| `mobileCountryCode` | `form` | — | `number` | no |
| `mobileMaskFormat` | `form` | — | `string` | no |
| `faxPhone` | `form` | — | `string` | no |
| `faxExtension` | `form` | — | `string` | no |
| `faxCountryCode` | `form` | — | `number` | no |
| `faxMaskFormat` | `form` | — | `string` | no |
| `homeAddress` | `form` | — | `ActWebApiModelsAddressVariantBhwthg` | no |
| `homePhone` | `form` | — | `string` | no |
| `homeExtension` | `form` | — | `string` | no |
| `homeCountryCode` | `form` | — | `number` | no |
| `homeMaskFormat` | `form` | — | `string` | no |
| `alternatePhone` | `form` | — | `string` | no |
| `alternateExtension` | `form` | — | `string` | no |
| `alternateCountryCode` | `form` | — | `number` | no |
| `alternateMaskFormat` | `form` | — | `string` | no |
| `pagerPhone` | `form` | — | `string` | no |
| `pagerExtension` | `form` | — | `string` | no |
| `pagerCountryCode` | `form` | — | `number` | no |
| `pagerMaskFormat` | `form` | — | `string` | no |
| `aemOptOut` | `form` | — | `boolean` | no |
| `aemBounceBack` | `form` | — | `boolean` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `quickbooksId` | `form` | — | `string` | no |
| `nylasContactId` | `form` | — | `string` | no |
| `customFields` | `form` | — | `Record<string, Record<string, unknown>>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsAddressVariantHnjfvw` | `actWebApiModelsAddressVariantHnjfvwSchema` | `src/models/act-web-api-models-address-variant-hnjfvw.ts` |
| `ActWebApiModelsAddressVariantBhwthg` | `actWebApiModelsAddressVariantBhwthgSchema` | `src/models/act-web-api-models-address-variant-bhwthg.ts` |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutDuplicateContacts5Bfa5E9A

- **Signature**: `contactsPutDuplicateContacts5Bfa5E9A(request?: Contacts.ContactsPutDuplicateContacts5Bfa5E9ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsPutDuplicateContacts5Bfa5E9AError>`
- **Wire**: `PUT /api/contacts/duplicate`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutDuplicateContacts5Bfa5E9AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutDuplicateContacts5Bfa5E9ARequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `primaryFields` | `query` | `boolean` | no |
| `contacts` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutDuplicateContactsA9B3D92A

- **Signature**: `contactsPutDuplicateContactsA9B3D92A(request: Contacts.ContactsPutDuplicateContactsA9B3D92ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi[], Contacts.ContactsPutDuplicateContactsA9B3D92AError>`
- **Wire**: `PUT /api/contacts/{contactId}/duplicate`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutDuplicateContactsA9B3D92AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutDuplicateContactsA9B3D92ARequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `primaryFields` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutHotLeadSubscription2249F5F4

- **Signature**: `contactsPutHotLeadSubscription2249F5F4(request: Contacts.ContactsPutHotLeadSubscription2249F5F4Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiContactsApi, Contacts.ContactsPutHotLeadSubscription2249F5F4Error>`
- **Wire**: `PUT /api/contacts/{contactId}/hotlead-subscription`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutHotLeadSubscription2249F5F4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutHotLeadSubscription2249F5F4Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `active` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiContactsApi` | `actWebApiModelsContactsContactActWebApiContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-contacts-api.ts` |

### contactsPutWebInfo802Ba403

- **Signature**: `contactsPutWebInfo802Ba403(request: Contacts.ContactsPutWebInfo802Ba403Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Contacts.ContactsPutWebInfo802Ba403Error>`
- **Wire**: `PUT /api/contacts/webinfo/{id}/HyperLink/{linkId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Contacts.ContactsPutWebInfo802Ba403Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Contacts.ContactsPutWebInfo802Ba403Request` (5):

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

