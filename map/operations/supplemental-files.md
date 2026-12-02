<!-- Generated file — do not edit; regenerated with the SDK. -->

# SupplementalFiles — operations

Accessor: `client.supplementalFiles` · Source: `src/resources/supplemental-files.ts` · 16 operations · Request and error types: namespace `SupplementalFiles`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### supplementalFilesDeleteByActivity6E842025

- **Signature**: `supplementalFilesDeleteByActivity6E842025(request: SupplementalFiles.SupplementalFilesDeleteByActivity6E842025Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesDeleteByActivity6E842025Error>`
- **Wire**: `DELETE /api/attachments/activities/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesDeleteByActivity6E842025Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error423"` [423] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesDeleteByActivity6E842025Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### supplementalFilesDeleteByDocumentD3D6Ec90

- **Signature**: `supplementalFilesDeleteByDocumentD3D6Ec90(request: SupplementalFiles.SupplementalFilesDeleteByDocumentD3D6Ec90Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesDeleteByDocumentD3D6Ec90Error>`
- **Wire**: `DELETE /api/attachments/documents/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesDeleteByDocumentD3D6Ec90Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error423"` [423] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesDeleteByDocumentD3D6Ec90Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### supplementalFilesDeleteByHistoryA660565D

- **Signature**: `supplementalFilesDeleteByHistoryA660565D(request: SupplementalFiles.SupplementalFilesDeleteByHistoryA660565DRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesDeleteByHistoryA660565DError>`
- **Wire**: `DELETE /api/attachments/history/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesDeleteByHistoryA660565DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesDeleteByHistoryA660565DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### supplementalFilesDeleteByNote6C96060F

- **Signature**: `supplementalFilesDeleteByNote6C96060F(request: SupplementalFiles.SupplementalFilesDeleteByNote6C96060FRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesDeleteByNote6C96060FError>`
- **Wire**: `DELETE /api/attachments/notes/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesDeleteByNote6C96060FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error423"` [423] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesDeleteByNote6C96060FRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### supplementalFilesGetByActivityCf24B225

- **Signature**: `supplementalFilesGetByActivityCf24B225(request: SupplementalFiles.SupplementalFilesGetByActivityCf24B225Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetByActivityCf24B225Error>`
- **Wire**: `GET /api/attachments/activities/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesGetByActivityCf24B225Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesGetByActivityCf24B225Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### supplementalFilesGetByDocument969374C4

- **Signature**: `supplementalFilesGetByDocument969374C4(request: SupplementalFiles.SupplementalFilesGetByDocument969374C4Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetByDocument969374C4Error>`
- **Wire**: `GET /api/attachments/documents/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesGetByDocument969374C4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesGetByDocument969374C4Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### supplementalFilesGetByHistoryC6Fd6D97

- **Signature**: `supplementalFilesGetByHistoryC6Fd6D97(request: SupplementalFiles.SupplementalFilesGetByHistoryC6Fd6D97Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetByHistoryC6Fd6D97Error>`
- **Wire**: `GET /api/attachments/history/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesGetByHistoryC6Fd6D97Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesGetByHistoryC6Fd6D97Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### supplementalFilesGetByNoteE6495E1B

- **Signature**: `supplementalFilesGetByNoteE6495E1B(request: SupplementalFiles.SupplementalFilesGetByNoteE6495E1BRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetByNoteE6495E1BError>`
- **Wire**: `GET /api/attachments/notes/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesGetByNoteE6495E1BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesGetByNoteE6495E1BRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### supplementalFilesGetLayoutDefinitionB202Bfc9

- **Signature**: `supplementalFilesGetLayoutDefinitionB202Bfc9(request: SupplementalFiles.SupplementalFilesGetLayoutDefinitionB202Bfc9Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetLayoutDefinitionB202Bfc9Error>`
- **Wire**: `GET /api/layouts/{filename}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesGetLayoutDefinitionB202Bfc9Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesGetLayoutDefinitionB202Bfc9Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `filename` | `path` | `string` | yes |

### supplementalFilesGetLayoutDefinitionsA76A2Fac

- **Signature**: `supplementalFilesGetLayoutDefinitionsA76A2Fac(options?: RequestOptions): ApiPromise<ActWebApiModelsSupplementalFilesLayout[], SupplementalFiles.SupplementalFilesGetLayoutDefinitionsA76A2FacError>`
- **Wire**: `GET /api/layouts`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsSupplementalFilesLayout[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesGetLayoutDefinitionsA76A2FacError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsSupplementalFilesLayout` | `actWebApiModelsSupplementalFilesLayoutSchema` | `src/models/act-web-api-models-supplemental-files-layout.ts` |

### supplementalFilesGetUploadStatusA24Af9D4

- **Signature**: `supplementalFilesGetUploadStatusA24Af9D4(request: SupplementalFiles.SupplementalFilesGetUploadStatusA24Af9D4Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, SupplementalFiles.SupplementalFilesGetUploadStatusA24Af9D4Error>`
- **Wire**: `GET /api/attachments/{id}/upload-status`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesGetUploadStatusA24Af9D4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesGetUploadStatusA24Af9D4Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### supplementalFilesPostActivityAttachment1E201089

- **Signature**: `supplementalFilesPostActivityAttachment1E201089(request: SupplementalFiles.SupplementalFilesPostActivityAttachment1E201089Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAttachmentsAttachment, SupplementalFiles.SupplementalFilesPostActivityAttachment1E201089Error>`
- **Wire**: `POST /api/attachments/activities/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsAttachmentsAttachment`
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesPostActivityAttachment1E201089Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error409"` [409] no body · `"error415"` [415] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesPostActivityAttachment1E201089Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAttachmentsAttachment` | `actWebApiModelsAttachmentsAttachmentSchema` | `src/models/act-web-api-models-attachments-attachment.ts` |

### supplementalFilesPostDocumentAttachments32Fdfb20

- **Signature**: `supplementalFilesPostDocumentAttachments32Fdfb20(request: SupplementalFiles.SupplementalFilesPostDocumentAttachments32Fdfb20Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAttachmentsAttachment, SupplementalFiles.SupplementalFilesPostDocumentAttachments32Fdfb20Error>`
- **Wire**: `POST /api/attachments/documents/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsAttachmentsAttachment`
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesPostDocumentAttachments32Fdfb20Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error409"` [409] no body · `"error415"` [415] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesPostDocumentAttachments32Fdfb20Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAttachmentsAttachment` | `actWebApiModelsAttachmentsAttachmentSchema` | `src/models/act-web-api-models-attachments-attachment.ts` |

### supplementalFilesPostHistoryAttachmentsB509Af9D

- **Signature**: `supplementalFilesPostHistoryAttachmentsB509Af9D(request: SupplementalFiles.SupplementalFilesPostHistoryAttachmentsB509Af9DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAttachmentsAttachment, SupplementalFiles.SupplementalFilesPostHistoryAttachmentsB509Af9DError>`
- **Wire**: `POST /api/attachments/history/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsAttachmentsAttachment`
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesPostHistoryAttachmentsB509Af9DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error409"` [409] no body · `"error415"` [415] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesPostHistoryAttachmentsB509Af9DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAttachmentsAttachment` | `actWebApiModelsAttachmentsAttachmentSchema` | `src/models/act-web-api-models-attachments-attachment.ts` |

### supplementalFilesPostNoteAttachmentsAcc89468

- **Signature**: `supplementalFilesPostNoteAttachmentsAcc89468(request: SupplementalFiles.SupplementalFilesPostNoteAttachmentsAcc89468Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAttachmentsAttachment, SupplementalFiles.SupplementalFilesPostNoteAttachmentsAcc89468Error>`
- **Wire**: `POST /api/attachments/notes/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsAttachmentsAttachment`
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesPostNoteAttachmentsAcc89468Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error409"` [409] no body · `"error415"` [415] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SupplementalFiles.SupplementalFilesPostNoteAttachmentsAcc89468Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAttachmentsAttachment` | `actWebApiModelsAttachmentsAttachmentSchema` | `src/models/act-web-api-models-attachments-attachment.ts` |

### supplementalFilesPostTemplatesE92Ab914

- **Signature**: `supplementalFilesPostTemplatesE92Ab914(options?: RequestOptions): ApiPromise<ActWebApiModelsAttachmentsAttachment, SupplementalFiles.SupplementalFilesPostTemplatesE92Ab914Error>`
- **Wire**: `POST /api/templates`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsAttachmentsAttachment`
- **Error**: `ActError` with `kind: "api"`, an instance of `SupplementalFiles.SupplementalFilesPostTemplatesE92Ab914Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error409"` [409] no body · `"error415"` [415] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAttachmentsAttachment` | `actWebApiModelsAttachmentsAttachmentSchema` | `src/models/act-web-api-models-attachments-attachment.ts` |

