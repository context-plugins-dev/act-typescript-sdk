<!-- Generated file — do not edit; regenerated with the SDK. -->

# Webhooks — operations

Accessor: `client.webhooks` · Source: `src/resources/webhooks.ts` · 9 operations · Request and error types: namespace `Webhooks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### webhooksContinue511537A0

- **Signature**: `webhooksContinue511537A0(request: Webhooks.WebhooksContinue511537A0Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Webhooks.WebhooksContinue511537A0Error>`
- **Wire**: `PUT /api/webhooks/{id}/continue`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Webhooks.WebhooksContinue511537A0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.WebhooksContinue511537A0Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### webhooksDelete649F8293

- **Signature**: `webhooksDelete649F8293(request: Webhooks.WebhooksDelete649F8293Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Webhooks.WebhooksDelete649F8293Error>`
- **Wire**: `DELETE /api/webhooks/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Webhooks.WebhooksDelete649F8293Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.WebhooksDelete649F8293Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### webhooksGet3F017Bc6

- **Signature**: `webhooksGet3F017Bc6(options?: RequestOptions): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel[], Webhooks.WebhooksGet3F017Bc6Error>`
- **Wire**: `GET /api/webhooks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsWebHooksRegistrationViewModel[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Webhooks.WebhooksGet3F017Bc6Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsWebHooksRegistrationViewModel` | `actWebApiModelsWebHooksRegistrationViewModelSchema` | `src/models/act-web-api-models-web-hooks-registration-view-model.ts` |

### webhooksGet8857Fc56

- **Signature**: `webhooksGet8857Fc56(request: Webhooks.WebhooksGet8857Fc56Request, options?: RequestOptions): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksGet8857Fc56Error>`
- **Wire**: `GET /api/webhooks/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsWebHooksRegistrationViewModel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Webhooks.WebhooksGet8857Fc56Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.WebhooksGet8857Fc56Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsWebHooksRegistrationViewModel` | `actWebApiModelsWebHooksRegistrationViewModelSchema` | `src/models/act-web-api-models-web-hooks-registration-view-model.ts` |

### webhooksPatchB8C243E8

- **Signature**: `webhooksPatchB8C243E8(request: Webhooks.WebhooksPatchB8C243E8Request, options?: RequestOptions): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksPatchB8C243E8Error>`
- **Wire**: `PATCH /api/webhooks/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsWebHooksRegistrationViewModel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Webhooks.WebhooksPatchB8C243E8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.WebhooksPatchB8C243E8Request` (10):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `monitor` | `form` | `Monitor` | no |
| `triggerEvent` | `form` | `TriggerEvent` | no |
| `monitorName` | `form` | `string` | no |
| `queryOption` | `form` | `string` | no |
| `callbackUrl` | `form` | `string` | no |
| `callbackId` | `form` | `string` | no |
| `callbackToken` | `form` | `string` | no |
| `certHashString` | `form` | `string` | no |
| `description` | `form` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Monitor` | `monitorSchema` | `src/models/monitor.ts` |
| `TriggerEvent` | `triggerEventSchema` | `src/models/trigger-event.ts` |
| `ActWebApiModelsWebHooksRegistrationViewModel` | `actWebApiModelsWebHooksRegistrationViewModelSchema` | `src/models/act-web-api-models-web-hooks-registration-view-model.ts` |

### webhooksPostEe3Ccfa8

- **Signature**: `webhooksPostEe3Ccfa8(request?: Webhooks.WebhooksPostEe3Ccfa8Request, options?: RequestOptions): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksPostEe3Ccfa8Error>`
- **Wire**: `POST /api/webhooks`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsWebHooksRegistrationViewModel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Webhooks.WebhooksPostEe3Ccfa8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.WebhooksPostEe3Ccfa8Request` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `monitor` | `form` | `Monitor` | no |
| `triggerEvent` | `form` | `TriggerEvent` | no |
| `monitorName` | `form` | `string` | no |
| `queryOption` | `form` | `string` | no |
| `callbackUrl` | `form` | `string` | no |
| `callbackId` | `form` | `string` | no |
| `callbackToken` | `form` | `string` | no |
| `certHashString` | `form` | `string` | no |
| `description` | `form` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Monitor` | `monitorSchema` | `src/models/monitor.ts` |
| `TriggerEvent` | `triggerEventSchema` | `src/models/trigger-event.ts` |
| `ActWebApiModelsWebHooksRegistrationViewModel` | `actWebApiModelsWebHooksRegistrationViewModelSchema` | `src/models/act-web-api-models-web-hooks-registration-view-model.ts` |

### webhooksPutTokenResetC1A718D3

- **Signature**: `webhooksPutTokenResetC1A718D3(options?: RequestOptions): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksPutTokenResetC1A718D3Error>`
- **Wire**: `PUT /api/webhooks/reset-token`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsWebHooksRegistrationViewModel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Webhooks.WebhooksPutTokenResetC1A718D3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsWebHooksRegistrationViewModel` | `actWebApiModelsWebHooksRegistrationViewModelSchema` | `src/models/act-web-api-models-web-hooks-registration-view-model.ts` |

### webhooksPut20B03A3C

- **Signature**: `webhooksPut20B03A3C(request: Webhooks.WebhooksPut20B03A3CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsWebHooksRegistrationViewModel, Webhooks.WebhooksPut20B03A3CError>`
- **Wire**: `PUT /api/webhooks/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsWebHooksRegistrationViewModel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Webhooks.WebhooksPut20B03A3CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.WebhooksPut20B03A3CRequest` (10):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `monitor` | `form` | `Monitor` | no |
| `triggerEvent` | `form` | `TriggerEvent` | no |
| `monitorName` | `form` | `string` | no |
| `queryOption` | `form` | `string` | no |
| `callbackUrl` | `form` | `string` | no |
| `callbackId` | `form` | `string` | no |
| `callbackToken` | `form` | `string` | no |
| `certHashString` | `form` | `string` | no |
| `description` | `form` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Monitor` | `monitorSchema` | `src/models/monitor.ts` |
| `TriggerEvent` | `triggerEventSchema` | `src/models/trigger-event.ts` |
| `ActWebApiModelsWebHooksRegistrationViewModel` | `actWebApiModelsWebHooksRegistrationViewModelSchema` | `src/models/act-web-api-models-web-hooks-registration-view-model.ts` |

### webhooksSuspendA12B132D

- **Signature**: `webhooksSuspendA12B132D(request: Webhooks.WebhooksSuspendA12B132DRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Webhooks.WebhooksSuspendA12B132DError>`
- **Wire**: `PUT /api/webhooks/{id}/suspend`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Webhooks.WebhooksSuspendA12B132DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Webhooks.WebhooksSuspendA12B132DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

