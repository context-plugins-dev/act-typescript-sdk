<!-- Generated file — do not edit; regenerated with the SDK. -->

# Cors — operations

Accessor: `client.cors` · Source: `src/resources/cors.ts` · 4 operations · Request and error types: namespace `Cors`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### corsDeleteAllowedCorsOriginC0A842D5

- **Signature**: `corsDeleteAllowedCorsOriginC0A842D5(request: Cors.CorsDeleteAllowedCorsOriginC0A842D5Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Cors.CorsDeleteAllowedCorsOriginC0A842D5Error>`
- **Wire**: `DELETE /api/Cors/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Cors.CorsDeleteAllowedCorsOriginC0A842D5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cors.CorsDeleteAllowedCorsOriginC0A842D5Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### corsGetAllowedCors656A6Dca

- **Signature**: `corsGetAllowedCors656A6Dca(options?: RequestOptions): ApiPromise<string, Cors.CorsGetAllowedCors656A6DcaError>`
- **Wire**: `GET /api/Cors`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `ActError` with `kind: "api"`, an instance of `Cors.CorsGetAllowedCors656A6DcaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### corsGetAllowedCors949584D1

- **Signature**: `corsGetAllowedCors949584D1(request: Cors.CorsGetAllowedCors949584D1Request, options?: RequestOptions): ApiPromise<string, Cors.CorsGetAllowedCors949584D1Error>`
- **Wire**: `GET /api/Cors/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `ActError` with `kind: "api"`, an instance of `Cors.CorsGetAllowedCors949584D1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cors.CorsGetAllowedCors949584D1Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### corsPutAllowedCorsOriginFd355C2F

- **Signature**: `corsPutAllowedCorsOriginFd355C2F(request: Cors.CorsPutAllowedCorsOriginFd355C2FRequest, options?: RequestOptions): ApiPromise<string, Cors.CorsPutAllowedCorsOriginFd355C2FError>`
- **Wire**: `PUT /api/Cors/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `string` — a bare `application/json` string; the success type *is* the string
- **Error**: `ActError` with `kind: "api"`, an instance of `Cors.CorsPutAllowedCorsOriginFd355C2FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cors.CorsPutAllowedCorsOriginFd355C2FRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

