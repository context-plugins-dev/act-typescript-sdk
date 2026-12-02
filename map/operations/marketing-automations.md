<!-- Generated file — do not edit; regenerated with the SDK. -->

# MarketingAutomations — operations

Accessor: `client.marketingAutomations` · Source: `src/resources/marketing-automations.ts` · 3 operations · Request and error types: namespace `MarketingAutomations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### marketingAutomationsGetCampaignResults2Dd93C76

- **Signature**: `marketingAutomationsGetCampaignResults2Dd93C76(request: MarketingAutomations.MarketingAutomationsGetCampaignResults2Dd93C76Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMarketingAutomationCampaignResult[], MarketingAutomations.MarketingAutomationsGetCampaignResults2Dd93C76Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/contacts/{id}/campaign-results`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMarketingAutomationCampaignResult[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `MarketingAutomations.MarketingAutomationsGetCampaignResults2Dd93C76Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MarketingAutomations.MarketingAutomationsGetCampaignResults2Dd93C76Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMarketingAutomationCampaignResult` | `actWebApiModelsMarketingAutomationCampaignResultSchema` | `src/models/act-web-api-models-marketing-automation-campaign-result.ts` |

### marketingAutomationsGetCampaign29De6Bdc

- **Signature**: `marketingAutomationsGetCampaign29De6Bdc(request: MarketingAutomations.MarketingAutomationsGetCampaign29De6BdcRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsMarketingAutomationCampaign[], MarketingAutomations.MarketingAutomationsGetCampaign29De6BdcError>`
- **Wire**: `GET /api/contacts/{id}/campaigns`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsMarketingAutomationCampaign[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `MarketingAutomations.MarketingAutomationsGetCampaign29De6BdcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MarketingAutomations.MarketingAutomationsGetCampaign29De6BdcRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMarketingAutomationCampaign` | `actWebApiModelsMarketingAutomationCampaignSchema` | `src/models/act-web-api-models-marketing-automation-campaign.ts` |

### marketingAutomationsPostEmail60Dbc5D7

- **Signature**: `marketingAutomationsPostEmail60Dbc5D7(request: MarketingAutomations.MarketingAutomationsPostEmail60Dbc5D7Request, options?: RequestOptions): ApiPromise<ActWebApiModelsMarketingAutomationMarketingAutomationEmail, MarketingAutomations.MarketingAutomationsPostEmail60Dbc5D7Error>`
- **Wire**: `POST /api/MarketingAutomations`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsMarketingAutomationMarketingAutomationEmail`
- **Error**: `ActError` with `kind: "api"`, an instance of `MarketingAutomations.MarketingAutomationsPostEmail60Dbc5D7Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MarketingAutomations.MarketingAutomationsPostEmail60Dbc5D7Request` (19):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `emailId` | `form` | `string` | yes |
| `campaignId` | `form` | `string` | yes |
| `campaignName` | `form` | `string` | yes |
| `id` | `form` | `string` | no |
| `contacts` | `form` | `string[]` | no |
| `receiverEmail` | `form` | `string` | no |
| `senderEmail` | `form` | `string` | no |
| `sendDate` | `form` | `Date` (date-time) | no |
| `subject` | `form` | `string` | no |
| `url` | `form` | `string` | no |
| `jumpUrl` | `form` | `string` | no |
| `clicks` | `form` | `boolean` | no |
| `clickDate` | `form` | `Date` (date-time) | no |
| `opens` | `form` | `boolean` | no |
| `openDate` | `form` | `Date` (date-time) | no |
| `bounced` | `form` | `boolean` | no |
| `unsubscribed` | `form` | `boolean` | no |
| `complained` | `form` | `boolean` | no |
| `isPrivate` | `form` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsMarketingAutomationMarketingAutomationEmail` | `actWebApiModelsMarketingAutomationMarketingAutomationEmailSchema` | `src/models/act-web-api-models-marketing-automation-marketing-automation-email.ts` |

