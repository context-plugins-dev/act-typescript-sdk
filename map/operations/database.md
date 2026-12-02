<!-- Generated file — do not edit; regenerated with the SDK. -->

# Database — operations

Accessor: `client.database` · Source: `src/resources/database.ts` · 13 operations · Request and error types: namespace `Database`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### databaseDeleteDatabaseBackup13928Ffb

- **Signature**: `databaseDeleteDatabaseBackup13928Ffb(request: Database.DatabaseDeleteDatabaseBackup13928FfbRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Database.DatabaseDeleteDatabaseBackup13928FfbError>`
- **Wire**: `DELETE /api/database/backups/{filename}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabaseDeleteDatabaseBackup13928FfbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Database.DatabaseDeleteDatabaseBackup13928FfbRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `filename` | `path` | `string` | yes |

### databaseDeleteDemoDataE0546Cc6

- **Signature**: `databaseDeleteDemoDataE0546Cc6(options?: RequestOptions): ApiPromise<Record<string, unknown>, Database.DatabaseDeleteDemoDataE0546Cc6Error>`
- **Wire**: `DELETE /api/database/demo-data`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabaseDeleteDemoDataE0546Cc6Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### databaseGetDatabaseBackupA1F60887

- **Signature**: `databaseGetDatabaseBackupA1F60887(request: Database.DatabaseGetDatabaseBackupA1F60887Request, options?: RequestOptions): ApiPromise<ActWebApiModelsDatabaseDatabaseBackupInfo, Database.DatabaseGetDatabaseBackupA1F60887Error>`
- **Wire**: `GET /api/database/backups/{filename}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsDatabaseDatabaseBackupInfo`
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabaseGetDatabaseBackupA1F60887Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Database.DatabaseGetDatabaseBackupA1F60887Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `filename` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsDatabaseDatabaseBackupInfo` | `actWebApiModelsDatabaseDatabaseBackupInfoSchema` | `src/models/act-web-api-models-database-database-backup-info.ts` |

### databaseGetDatabaseBackups202Fe0Bb

- **Signature**: `databaseGetDatabaseBackups202Fe0Bb(options?: RequestOptions): ApiPromise<ActWebApiModelsDatabaseDatabaseBackupInfo, Database.DatabaseGetDatabaseBackups202Fe0BbError>`
- **Wire**: `GET /api/database/backups`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsDatabaseDatabaseBackupInfo`
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabaseGetDatabaseBackups202Fe0BbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsDatabaseDatabaseBackupInfo` | `actWebApiModelsDatabaseDatabaseBackupInfoSchema` | `src/models/act-web-api-models-database-database-backup-info.ts` |

### databaseGetDemoDataStatusD1Cd9D1F

- **Signature**: `databaseGetDemoDataStatusD1Cd9D1F(options?: RequestOptions): ApiPromise<Record<string, unknown>, Database.DatabaseGetDemoDataStatusD1Cd9D1FError>`
- **Wire**: `GET /api/database/demo-data-status`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabaseGetDemoDataStatusD1Cd9D1FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### databaseGetLock1B68F9F3

- **Signature**: `databaseGetLock1B68F9F3(options?: RequestOptions): ApiPromise<Record<string, unknown>, Database.DatabaseGetLock1B68F9F3Error>`
- **Wire**: `GET /api/database/maintenance/lock`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabaseGetLock1B68F9F3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### databaseGetOpenSessionsE10D6976

- **Signature**: `databaseGetOpenSessionsE10D6976(options?: RequestOptions): ApiPromise<Record<string, unknown>, Database.DatabaseGetOpenSessionsE10D6976Error>`
- **Wire**: `GET /api/opened/sessions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabaseGetOpenSessionsE10D6976Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### databasePostDatabaseBackupC5Ec02Be

- **Signature**: `databasePostDatabaseBackupC5Ec02Be(request?: Database.DatabasePostDatabaseBackupC5Ec02BeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsDatabaseDatabaseBackupUser, Database.DatabasePostDatabaseBackupC5Ec02BeError>`
- **Wire**: `POST /api/database/backups`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsDatabaseDatabaseBackupUser`
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabasePostDatabaseBackupC5Ec02BeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Database.DatabasePostDatabaseBackupC5Ec02BeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `username` | `form` | `string` | no |
| `password` | `form` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsDatabaseDatabaseBackupUser` | `actWebApiModelsDatabaseDatabaseBackupUserSchema` | `src/models/act-web-api-models-database-database-backup-user.ts` |

### databasePostDatabase2Ebcd826

- **Signature**: `databasePostDatabase2Ebcd826(request: Database.DatabasePostDatabase2Ebcd826Request, options?: RequestOptions): ApiPromise<undefined, Database.DatabasePostDatabase2Ebcd826Error>`
- **Wire**: `POST /api/database`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabasePostDatabase2Ebcd826Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Database.DatabasePostDatabase2Ebcd826Request` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `databaseName` | `form` | `string` | yes |
| `username` | `form` | `string` | yes |
| `password` | `form` | `string` | yes |
| `shared` | `form` | `boolean` | no |
| `currency` | `form` | `string` | no |

### databasePostDemoData8Bc3A811

- **Signature**: `databasePostDemoData8Bc3A811(options?: RequestOptions): ApiPromise<Record<string, unknown>, Database.DatabasePostDemoData8Bc3A811Error>`
- **Wire**: `POST /api/database/demo-data`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabasePostDemoData8Bc3A811Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### databasePostLock59B1C239

- **Signature**: `databasePostLock59B1C239(request?: Database.DatabasePostLock59B1C239Request, options?: RequestOptions): ApiPromise<ActWebApiModelsDatabaseLockResult, Database.DatabasePostLock59B1C239Error>`
- **Wire**: `POST /api/database/maintenance/lock`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsDatabaseLockResult`
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabasePostLock59B1C239Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Database.DatabasePostLock59B1C239Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `comments` | `form` | `string` | no |
| `delayUntilLock` | `form` | `number` | no |
| `reason` | `form` | `Reason` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Reason` | `reasonSchema` | `src/models/reason.ts` |
| `ActWebApiModelsDatabaseLockResult` | `actWebApiModelsDatabaseLockResultSchema` | `src/models/act-web-api-models-database-lock-result.ts` |

### databasePostUnlock2Cd3Dc88

- **Signature**: `databasePostUnlock2Cd3Dc88(options?: RequestOptions): ApiPromise<Record<string, unknown>, Database.DatabasePostUnlock2Cd3Dc88Error>`
- **Wire**: `POST /api/database/maintenance/unlock`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabasePostUnlock2Cd3Dc88Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### databasePutDatabaseBackup7E76A423

- **Signature**: `databasePutDatabaseBackup7E76A423(options?: RequestOptions): ApiPromise<ActWebApiModelsDatabaseDatabaseBackupUser, Database.DatabasePutDatabaseBackup7E76A423Error>`
- **Wire**: `PUT /api/database/backups`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsDatabaseDatabaseBackupUser`
- **Error**: `ActError` with `kind: "api"`, an instance of `Database.DatabasePutDatabaseBackup7E76A423Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsDatabaseDatabaseBackupUser` | `actWebApiModelsDatabaseDatabaseBackupUserSchema` | `src/models/act-web-api-models-database-database-backup-user.ts` |

