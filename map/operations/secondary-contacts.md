<!-- Generated file — do not edit; regenerated with the SDK. -->

# SecondaryContacts — operations

Accessor: `client.secondaryContacts` · Source: `src/resources/secondary-contacts.ts` · 7 operations · Request and error types: namespace `SecondaryContacts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### secondaryContactsDelete33369209

- **Signature**: `secondaryContactsDelete33369209(request: SecondaryContacts.SecondaryContactsDelete33369209Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, SecondaryContacts.SecondaryContactsDelete33369209Error>`
- **Wire**: `DELETE /api/contacts/{contactId}/secondary-contacts/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SecondaryContacts.SecondaryContactsDelete33369209Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecondaryContacts.SecondaryContactsDelete33369209Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

### secondaryContactsGet5Ae7C09D

- **Signature**: `secondaryContactsGet5Ae7C09D(request: SecondaryContacts.SecondaryContactsGet5Ae7C09DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiSecondaryContactsApi, SecondaryContacts.SecondaryContactsGet5Ae7C09DError>`
- **Wire**: `GET /api/contacts/{contactId}/secondary-contacts/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `SecondaryContacts.SecondaryContactsGet5Ae7C09DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecondaryContacts.SecondaryContactsGet5Ae7C09DRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi` | `actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-secondary-contacts-api.ts` |

### secondaryContactsGetCd9Bb980

- **Signature**: `secondaryContactsGetCd9Bb980(request: SecondaryContacts.SecondaryContactsGetCd9Bb980Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiSecondaryContactsApi[], SecondaryContacts.SecondaryContactsGetCd9Bb980Error>`
- **Wire**: `GET /api/contacts/{contactId}/secondary-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `SecondaryContacts.SecondaryContactsGetCd9Bb980Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecondaryContacts.SecondaryContactsGetCd9Bb980Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `phoneFormat` | `query` | `PhoneFormat` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi` | `actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-secondary-contacts-api.ts` |

### secondaryContactsPatch29Cc2E85

- **Signature**: `secondaryContactsPatch29Cc2E85(request: SecondaryContacts.SecondaryContactsPatch29Cc2E85Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiSecondaryContactsApi, SecondaryContacts.SecondaryContactsPatch29Cc2E85Error>`
- **Wire**: `PATCH /api/contacts/{contactId}/secondary-contacts/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `SecondaryContacts.SecondaryContactsPatch29Cc2E85Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecondaryContacts.SecondaryContactsPatch29Cc2E85Request` (73):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contactId` | `path` | — | `string` | yes |
| `idTemplate` | `path` | `id` | `string` | yes |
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
| `businessAddress` | `form` | — | `ActWebApiModelsAddress1ActWebApiSecondaryContactsApi` | no |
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
| `homeAddress` | `form` | — | `ActWebApiModelsAddress2ActWebApiSecondaryContactsApi` | no |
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
| `customFields` | `form` | — | `Record<string, unknown>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsAddress1ActWebApiSecondaryContactsApi` | `actWebApiModelsAddress1ActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-address1-act-web-api-secondary-contacts-api.ts` |
| `ActWebApiModelsAddress2ActWebApiSecondaryContactsApi` | `actWebApiModelsAddress2ActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-address2-act-web-api-secondary-contacts-api.ts` |
| `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi` | `actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-secondary-contacts-api.ts` |

### secondaryContactsPostC7Cbe102

- **Signature**: `secondaryContactsPostC7Cbe102(request: SecondaryContacts.SecondaryContactsPostC7Cbe102Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiSecondaryContactsApi, SecondaryContacts.SecondaryContactsPostC7Cbe102Error>`
- **Wire**: `POST /api/contacts/{contactId}/secondary-contacts`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `SecondaryContacts.SecondaryContactsPostC7Cbe102Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecondaryContacts.SecondaryContactsPostC7Cbe102Request` (72):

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
| `businessAddress` | `form` | — | `ActWebApiModelsAddress1ActWebApiSecondaryContactsApi` | no |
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
| `homeAddress` | `form` | — | `ActWebApiModelsAddress2ActWebApiSecondaryContactsApi` | no |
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
| `customFields` | `form` | — | `Record<string, unknown>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsAddress1ActWebApiSecondaryContactsApi` | `actWebApiModelsAddress1ActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-address1-act-web-api-secondary-contacts-api.ts` |
| `ActWebApiModelsAddress2ActWebApiSecondaryContactsApi` | `actWebApiModelsAddress2ActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-address2-act-web-api-secondary-contacts-api.ts` |
| `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi` | `actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-secondary-contacts-api.ts` |

### secondaryContactsPutPromoteBaf24408

- **Signature**: `secondaryContactsPutPromoteBaf24408(request: SecondaryContacts.SecondaryContactsPutPromoteBaf24408Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, SecondaryContacts.SecondaryContactsPutPromoteBaf24408Error>`
- **Wire**: `PUT /api/contacts/{contactId}/secondary-contacts/{id}/promote`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SecondaryContacts.SecondaryContactsPutPromoteBaf24408Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecondaryContacts.SecondaryContactsPutPromoteBaf24408Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

### secondaryContactsPut5975Aaf3

- **Signature**: `secondaryContactsPut5975Aaf3(request: SecondaryContacts.SecondaryContactsPut5975Aaf3Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiSecondaryContactsApi, SecondaryContacts.SecondaryContactsPut5975Aaf3Error>`
- **Wire**: `PUT /api/contacts/{contactId}/secondary-contacts/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi`
- **Error**: `ActError` with `kind: "api"`, an instance of `SecondaryContacts.SecondaryContactsPut5975Aaf3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SecondaryContacts.SecondaryContactsPut5975Aaf3Request` (73):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `contactId` | `path` | — | `string` | yes |
| `idTemplate` | `path` | `id` | `string` | yes |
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
| `businessAddress` | `form` | — | `ActWebApiModelsAddress1ActWebApiSecondaryContactsApi` | no |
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
| `homeAddress` | `form` | — | `ActWebApiModelsAddress2ActWebApiSecondaryContactsApi` | no |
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
| `customFields` | `form` | — | `Record<string, unknown>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `PhoneFormat` | `phoneFormatSchema` | `src/models/phone-format.ts` |
| `ActWebApiModelsAddress1ActWebApiSecondaryContactsApi` | `actWebApiModelsAddress1ActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-address1-act-web-api-secondary-contacts-api.ts` |
| `ActWebApiModelsAddress2ActWebApiSecondaryContactsApi` | `actWebApiModelsAddress2ActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-address2-act-web-api-secondary-contacts-api.ts` |
| `ActWebApiModelsContactsContactActWebApiSecondaryContactsApi` | `actWebApiModelsContactsContactActWebApiSecondaryContactsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-secondary-contacts-api.ts` |

