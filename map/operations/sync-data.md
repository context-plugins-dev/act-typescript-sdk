<!-- Generated file — do not edit; regenerated with the SDK. -->

# SyncData — operations

Accessor: `client.syncData` · Source: `src/resources/sync-data.ts` · 4 operations · Request and error types: namespace `SyncData`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### syncDataPostRefreshEmailIntegarionCache480299E9

- **Signature**: `syncDataPostRefreshEmailIntegarionCache480299E9(options?: RequestOptions): ApiPromise<Record<string, unknown>, SyncData.SyncDataPostRefreshEmailIntegarionCache480299E9Error>`
- **Wire**: `POST /api/email-integration-cache-refresh`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SyncData.SyncDataPostRefreshEmailIntegarionCache480299E9Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### syncDataPostSearchContactsByBusinessEmail094Fd90D

- **Signature**: `syncDataPostSearchContactsByBusinessEmail094Fd90D(request: SyncData.SyncDataPostSearchContactsByBusinessEmail094Fd90DRequest, options?: RequestOptions): ApiPromise<Record<string, string>, SyncData.SyncDataPostSearchContactsByBusinessEmail094Fd90DError>`
- **Wire**: `POST /api/sync-data/search-contacts-by-business-email`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, string>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `SyncData.SyncDataPostSearchContactsByBusinessEmail094Fd90DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SyncData.SyncDataPostSearchContactsByBusinessEmail094Fd90DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `string[]` | yes |

### syncDataPostSearchSyncedCalendarUidsAc7119F4

- **Signature**: `syncDataPostSearchSyncedCalendarUidsAc7119F4(request: SyncData.SyncDataPostSearchSyncedCalendarUidsAc7119F4Request, options?: RequestOptions): ApiPromise<ActWebApiModelsSyncDataActivitySyncInfo[], SyncData.SyncDataPostSearchSyncedCalendarUidsAc7119F4Error>`
- **Wire**: `POST /api/sync-data/search-synced-calendar-uids`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsSyncDataActivitySyncInfo[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `SyncData.SyncDataPostSearchSyncedCalendarUidsAc7119F4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SyncData.SyncDataPostSearchSyncedCalendarUidsAc7119F4Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `string[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsSyncDataActivitySyncInfo` | `actWebApiModelsSyncDataActivitySyncInfoSchema` | `src/models/act-web-api-models-sync-data-activity-sync-info.ts` |

### syncDataPostSearchSyncedExternalId8F2C702D

- **Signature**: `syncDataPostSearchSyncedExternalId8F2C702D(request: SyncData.SyncDataPostSearchSyncedExternalId8F2C702DRequest, options?: RequestOptions): ApiPromise<string[], SyncData.SyncDataPostSearchSyncedExternalId8F2C702DError>`
- **Wire**: `POST /api/sync-data/search-synced-external-ids`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `SyncData.SyncDataPostSearchSyncedExternalId8F2C702DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `SyncData.SyncDataPostSearchSyncedExternalId8F2C702DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `string[]` | yes |

