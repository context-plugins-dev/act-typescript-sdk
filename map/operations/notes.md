<!-- Generated file — do not edit; regenerated with the SDK. -->

# Notes — operations

Accessor: `client.notes` · Source: `src/resources/notes.ts` · 16 operations · Request and error types: namespace `Notes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### notesDeprecateDisassociateNoteFromContactA08A29Ee

- **Signature**: `notesDeprecateDisassociateNoteFromContactA08A29Ee(request: Notes.NotesDeprecateDisassociateNoteFromContactA08A29EeRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Notes.NotesDeprecateDisassociateNoteFromContactA08A29EeError>`
- **Wire**: `POST /api/notes/{id}/contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesDeprecateDisassociateNoteFromContactA08A29EeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesDeprecateDisassociateNoteFromContactA08A29EeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

### notesDeleteNoteFromContact285Bfdc0

- **Signature**: `notesDeleteNoteFromContact285Bfdc0(request: Notes.NotesDeleteNoteFromContact285Bfdc0Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Notes.NotesDeleteNoteFromContact285Bfdc0Error>`
- **Wire**: `DELETE /api/contacts/{contactId}/notes/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesDeleteNoteFromContact285Bfdc0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesDeleteNoteFromContact285Bfdc0Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

### notesDelete158A8476

- **Signature**: `notesDelete158A8476(request: Notes.NotesDelete158A8476Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Notes.NotesDelete158A8476Error>`
- **Wire**: `DELETE /api/notes/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesDelete158A8476Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesDelete158A8476Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### notesDisassociateNoteFromContact8Feb308D

- **Signature**: `notesDisassociateNoteFromContact8Feb308D(request: Notes.NotesDisassociateNoteFromContact8Feb308DRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Notes.NotesDisassociateNoteFromContact8Feb308DError>`
- **Wire**: `DELETE /api/notes/{id}/contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesDisassociateNoteFromContact8Feb308DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesDisassociateNoteFromContact8Feb308DRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

### notesGetByCompaniesAfa93Dff

- **Signature**: `notesGetByCompaniesAfa93Dff(request: Notes.NotesGetByCompaniesAfa93DffRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByCompaniesAfa93DffError>`
- **Wire**: `GET /api/companies/{id}/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsNotesNote[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesGetByCompaniesAfa93DffError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesGetByCompaniesAfa93DffRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `showFor` | `query` | `ShowFor` | no |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ShowFor` | `showForSchema` | `src/models/show-for.ts` |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesGetByContact0Ecbdd59

- **Signature**: `notesGetByContact0Ecbdd59(request: Notes.NotesGetByContact0Ecbdd59Request, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByContact0Ecbdd59Error>`
- **Wire**: `GET /api/contacts/{id}/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsNotesNote[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesGetByContact0Ecbdd59Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesGetByContact0Ecbdd59Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesGetByGroupDep998Be8Ab

- **Signature**: `notesGetByGroupDep998Be8Ab(request: Notes.NotesGetByGroupDep998Be8AbRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByGroupDep998Be8AbError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/group/{id}/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsNotesNote[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesGetByGroupDep998Be8AbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesGetByGroupDep998Be8AbRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesGetByGroup032215Ff

- **Signature**: `notesGetByGroup032215Ff(request: Notes.NotesGetByGroup032215FfRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByGroup032215FfError>`
- **Wire**: `GET /api/groups/{id}/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsNotesNote[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesGetByGroup032215FfError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesGetByGroup032215FfRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `showFor` | `query` | `ShowForNotesGetByGroup032215Ff` | no |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ShowForNotesGetByGroup032215Ff` | `showForNotesGetByGroup032215FfSchema` | `src/models/show-for-notes-get-by-group032215-ff.ts` |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesGetByOpportunityDeprecated8998Bfa6

- **Signature**: `notesGetByOpportunityDeprecated8998Bfa6(request: Notes.NotesGetByOpportunityDeprecated8998Bfa6Request, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByOpportunityDeprecated8998Bfa6Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/opportunity/{id}/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsNotesNote[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesGetByOpportunityDeprecated8998Bfa6Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesGetByOpportunityDeprecated8998Bfa6Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesGetByOpportunityDb8Ccf05

- **Signature**: `notesGetByOpportunityDb8Ccf05(request: Notes.NotesGetByOpportunityDb8Ccf05Request, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGetByOpportunityDb8Ccf05Error>`
- **Wire**: `GET /api/opportunities/{id}/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsNotesNote[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesGetByOpportunityDb8Ccf05Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesGetByOpportunityDb8Ccf05Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesGet2C9Bcb52

- **Signature**: `notesGet2C9Bcb52(request: Notes.NotesGet2C9Bcb52Request, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesGet2C9Bcb52Error>`
- **Wire**: `GET /api/notes/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsNotesNote`
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesGet2C9Bcb52Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesGet2C9Bcb52Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesGet82Ba5566

- **Signature**: `notesGet82Ba5566(request?: Notes.NotesGet82Ba5566Request, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote[], Notes.NotesGet82Ba5566Error>`
- **Wire**: `GET /api/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsNotesNote[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesGet82Ba5566Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesGet82Ba5566Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesPatch5F3A0F8F

- **Signature**: `notesPatch5F3A0F8F(request: Notes.NotesPatch5F3A0F8FRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesPatch5F3A0F8FError>`
- **Wire**: `PATCH /api/notes/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsNotesNote`
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesPatch5F3A0F8FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesPatch5F3A0F8FRequest` (17):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `createUserId` | `form` | `createUserID` | `string` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `noteText` | `form` | — | `string` | no |
| `noteTypeId` | `form` | `noteTypeID` | `number` | no |
| `displayDate` | `form` | — | `Date` (date-time) | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsContactsEmbeddedContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsContactsEmbeddedContact` | `actWebApiModelsContactsEmbeddedContactSchema` | `src/models/act-web-api-models-contacts-embedded-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | `actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema` | `src/models/act-web-api-models-attachments-attachment-variant-evjgva.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesPostDe6D7616

- **Signature**: `notesPostDe6D7616(request?: Notes.NotesPostDe6D7616Request, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesPostDe6D7616Error>`
- **Wire**: `POST /api/notes`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsNotesNote`
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesPostDe6D7616Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesPostDe6D7616Request` (16):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `createUserId` | `form` | `createUserID` | `string` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `noteText` | `form` | — | `string` | no |
| `noteTypeId` | `form` | `noteTypeID` | `number` | no |
| `displayDate` | `form` | — | `Date` (date-time) | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsContactsEmbeddedContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsContactsEmbeddedContact` | `actWebApiModelsContactsEmbeddedContactSchema` | `src/models/act-web-api-models-contacts-embedded-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | `actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema` | `src/models/act-web-api-models-attachments-attachment-variant-evjgva.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesPutContactInNoteE698D4D1

- **Signature**: `notesPutContactInNoteE698D4D1(request: Notes.NotesPutContactInNoteE698D4D1Request, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesPutContactInNoteE698D4D1Error>`
- **Wire**: `PUT /api/notes/{id}/contacts/{contactId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsNotesNote`
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesPutContactInNoteE698D4D1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesPutContactInNoteE698D4D1Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

### notesPut3281Df1B

- **Signature**: `notesPut3281Df1B(request: Notes.NotesPut3281Df1BRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsNotesNote, Notes.NotesPut3281Df1BError>`
- **Wire**: `PUT /api/notes/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsNotesNote`
- **Error**: `ActError` with `kind: "api"`, an instance of `Notes.NotesPut3281Df1BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Notes.NotesPut3281Df1BRequest` (17):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `createUserId` | `form` | `createUserID` | `string` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `noteText` | `form` | — | `string` | no |
| `noteTypeId` | `form` | `noteTypeID` | `number` | no |
| `displayDate` | `form` | — | `Date` (date-time) | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsContactsEmbeddedContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsContactsEmbeddedContact` | `actWebApiModelsContactsEmbeddedContactSchema` | `src/models/act-web-api-models-contacts-embedded-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | `actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema` | `src/models/act-web-api-models-attachments-attachment-variant-evjgva.ts` |
| `ActWebApiModelsNotesNote` | `actWebApiModelsNotesNoteSchema` | `src/models/act-web-api-models-notes-note.ts` |

