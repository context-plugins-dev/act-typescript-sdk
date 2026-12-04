<!-- Generated file — do not edit; regenerated with the SDK. -->

# CustomEntities — operations

Accessor: `client.customEntities` · Source: `src/resources/custom-entities.ts` · 5 operations · Request and error types: namespace `CustomEntities`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### customEntitiesDeleteB426Ab4B

- **Signature**: `customEntitiesDeleteB426Ab4B(request: CustomEntities.CustomEntitiesDeleteB426Ab4BRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, CustomEntities.CustomEntitiesDeleteB426Ab4BError>`
- **Wire**: `DELETE /api/custom/entities/{entityName}/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `CustomEntities.CustomEntitiesDeleteB426Ab4BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomEntities.CustomEntitiesDeleteB426Ab4BRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

### customEntitiesGet534E3316

- **Signature**: `customEntitiesGet534E3316(request: CustomEntities.CustomEntitiesGet534E3316Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCustomEntity[], CustomEntities.CustomEntitiesGet534E3316Error>`
- **Wire**: `GET /api/custom/entities/{entityName}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCustomEntity[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `CustomEntities.CustomEntitiesGet534E3316Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomEntities.CustomEntitiesGet534E3316Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCustomEntity` | `actWebApiModelsCustomEntitySchema` | `src/models/act-web-api-models-custom-entity.ts` |

### customEntitiesGetE50407Cc

- **Signature**: `customEntitiesGetE50407Cc(request: CustomEntities.CustomEntitiesGetE50407CcRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsCustomEntity, CustomEntities.CustomEntitiesGetE50407CcError>`
- **Wire**: `GET /api/custom/entities/{entityName}/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCustomEntity`
- **Error**: `ActError` with `kind: "api"`, an instance of `CustomEntities.CustomEntitiesGetE50407CcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomEntities.CustomEntitiesGetE50407CcRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCustomEntity` | `actWebApiModelsCustomEntitySchema` | `src/models/act-web-api-models-custom-entity.ts` |

### customEntitiesPost4Be499F1

- **Signature**: `customEntitiesPost4Be499F1(request: CustomEntities.CustomEntitiesPost4Be499F1Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCustomEntity, CustomEntities.CustomEntitiesPost4Be499F1Error>`
- **Wire**: `POST /api/custom/entities/{entityName}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsCustomEntity`
- **Error**: `ActError` with `kind: "api"`, an instance of `CustomEntities.CustomEntitiesPost4Be499F1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomEntities.CustomEntitiesPost4Be499F1Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityName` | `path` | `string` | yes |
| `body` | `body` | `Record<string, Record<string, unknown>>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCustomEntity` | `actWebApiModelsCustomEntitySchema` | `src/models/act-web-api-models-custom-entity.ts` |

### customEntitiesPutE2Ee1D22

- **Signature**: `customEntitiesPutE2Ee1D22(request: CustomEntities.CustomEntitiesPutE2Ee1D22Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCustomEntity, CustomEntities.CustomEntitiesPutE2Ee1D22Error>`
- **Wire**: `PUT /api/custom/entities/{entityName}/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON map with no fixed keys
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsCustomEntity`
- **Error**: `ActError` with `kind: "api"`, an instance of `CustomEntities.CustomEntitiesPutE2Ee1D22Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CustomEntities.CustomEntitiesPutE2Ee1D22Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |
| `body` | `body` | `Record<string, Record<string, unknown>>` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCustomEntity` | `actWebApiModelsCustomEntitySchema` | `src/models/act-web-api-models-custom-entity.ts` |

