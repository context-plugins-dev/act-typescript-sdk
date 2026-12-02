<!-- Generated file — do not edit; regenerated with the SDK. -->

# DocumentTypes — operations

Accessor: `client.documentTypes` · Source: `src/resources/document-types.ts` · 4 operations · Request and error types: namespace `DocumentTypes`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### documentTypesGetHistoryTypesByDocumentType82E4F41A

- **Signature**: `documentTypesGetHistoryTypesByDocumentType82E4F41A(request: DocumentTypes.DocumentTypesGetHistoryTypesByDocumentType82E4F41ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesHistoryType, DocumentTypes.DocumentTypesGetHistoryTypesByDocumentType82E4F41AError>`
- **Wire**: `GET /api/documents/history-types/{name}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesHistoryType`
- **Error**: `ActError` with `kind: "api"`, an instance of `DocumentTypes.DocumentTypesGetHistoryTypesByDocumentType82E4F41AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DocumentTypes.DocumentTypesGetHistoryTypesByDocumentType82E4F41ARequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesHistoryType` | `actWebApiModelsMetaDataTypeCodesHistoryTypeSchema` | `src/models/act-web-api-models-meta-data-type-codes-history-type.ts` |

### documentTypesGetHistoryTypesByDocumentTypes9824C3Ca

- **Signature**: `documentTypesGetHistoryTypesByDocumentTypes9824C3Ca(options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesHistoryType[], DocumentTypes.DocumentTypesGetHistoryTypesByDocumentTypes9824C3CaError>`
- **Wire**: `GET /api/documents/history-types`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesHistoryType[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `DocumentTypes.DocumentTypesGetHistoryTypesByDocumentTypes9824C3CaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesHistoryType` | `actWebApiModelsMetaDataTypeCodesHistoryTypeSchema` | `src/models/act-web-api-models-meta-data-type-codes-history-type.ts` |

### documentTypesGetLibraryDocumentHistoryTypeByName59C45724

- **Signature**: `documentTypesGetLibraryDocumentHistoryTypeByName59C45724(request: DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesActivityType[], DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/documents/historytypes/{name}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesActivityType[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypeByName59C45724Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesActivityType` | `actWebApiModelsMetaDataTypeCodesActivityTypeSchema` | `src/models/act-web-api-models-meta-data-type-codes-activity-type.ts` |

### documentTypesGetLibraryDocumentHistoryTypes51035Bb4

- **Signature**: `documentTypesGetLibraryDocumentHistoryTypes51035Bb4(options?: RequestOptions): ApiPromise<ActWebApiModelsMetaDataTypeCodesHistoryType[], DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypes51035Bb4Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/documents/historytypes`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMetaDataTypeCodesHistoryType[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `DocumentTypes.DocumentTypesGetLibraryDocumentHistoryTypes51035Bb4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMetaDataTypeCodesHistoryType` | `actWebApiModelsMetaDataTypeCodesHistoryTypeSchema` | `src/models/act-web-api-models-meta-data-type-codes-history-type.ts` |

