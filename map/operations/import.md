<!-- Generated file — do not edit; regenerated with the SDK. -->

# Import — operations

Accessor: `client.import` · Source: `src/resources/import.ts` · 4 operations · Request and error types: namespace `Import`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### importGetImportResult0Bf82A0A

- **Signature**: `importGetImportResult0Bf82A0A(request: Import.ImportGetImportResult0Bf82A0ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsImportImportResult, Import.ImportGetImportResult0Bf82A0AError>`
- **Wire**: `GET /api/s3-import/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsImportImportResult`
- **Error**: `ActError` with `kind: "api"`, an instance of `Import.ImportGetImportResult0Bf82A0AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Import.ImportGetImportResult0Bf82A0ARequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsImportImportResult` | `actWebApiModelsImportImportResultSchema` | `src/models/act-web-api-models-import-import-result.ts` |

### importPostImportMappingC381049D

- **Signature**: `importPostImportMappingC381049D(request: Import.ImportPostImportMappingC381049DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsImportMappingData, Import.ImportPostImportMappingC381049DError>`
- **Wire**: `POST /api/import/mapping/{entityType}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsImportMappingData`
- **Error**: `ActError` with `kind: "api"`, an instance of `Import.ImportPostImportMappingC381049DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Import.ImportPostImportMappingC381049DRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityType` | `path` | `EntityType` | yes |
| `headers` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `ActWebApiModelsImportMappingData` | `actWebApiModelsImportMappingDataSchema` | `src/models/act-web-api-models-import-mapping-data.ts` |

### importPostImportFf1F73F5

- **Signature**: `importPostImportFf1F73F5(request?: Import.ImportPostImportFf1F73F5Request, options?: RequestOptions): ApiPromise<ActWebApiModelsImportGenerateImport, Import.ImportPostImportFf1F73F5Error>`
- **Wire**: `POST /api/s3-import`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsImportGenerateImport`
- **Error**: `ActError` with `kind: "api"`, an instance of `Import.ImportPostImportFf1F73F5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Import.ImportPostImportFf1F73F5Request` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `mappings` | `form` | `ActWebApiModelsImportResolvedMapping[]` | no |
| `hasHeaders` | `form` | `boolean` | no |
| `contentType` | `form` | `string` | no |
| `entityType` | `form` | `EntityType` | no |
| `tempFilePath` | `form` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsImportResolvedMapping` | `actWebApiModelsImportResolvedMappingSchema` | `src/models/act-web-api-models-import-resolved-mapping.ts` |
| `EntityType` | `entityTypeSchema` | `src/models/entity-type.ts` |
| `ActWebApiModelsImportGenerateImport` | `actWebApiModelsImportGenerateImportSchema` | `src/models/act-web-api-models-import-generate-import.ts` |

### importPostStartImport39Edcfd5

- **Signature**: `importPostStartImport39Edcfd5(request: Import.ImportPostStartImport39Edcfd5Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Import.ImportPostStartImport39Edcfd5Error>`
- **Wire**: `POST /api/s3-import/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Import.ImportPostStartImport39Edcfd5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Import.ImportPostStartImport39Edcfd5Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

