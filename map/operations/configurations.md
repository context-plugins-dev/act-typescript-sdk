<!-- Generated file — do not edit; regenerated with the SDK. -->

# Configurations — operations

Accessor: `client.configurations` · Source: `src/resources/configurations.ts` · 10 operations · Request and error types: namespace `Configurations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### configurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34F

- **Signature**: `configurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34F(options?: RequestOptions): ApiPromise<Record<string, unknown>, Configurations.ConfigurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34FError>`
- **Wire**: `DELETE /api/analytics/definitions/insight-views`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### configurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834E

- **Signature**: `configurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834E(options?: RequestOptions): ApiPromise<Record<string, unknown>, Configurations.ConfigurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834EError>`
- **Wire**: `DELETE /api/analytics/definitions/myact-views`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### configurationsGetAnalyticConfigurationInsightViewDefinitions393Bfedd

- **Signature**: `configurationsGetAnalyticConfigurationInsightViewDefinitions393Bfedd(options?: RequestOptions): ApiPromise<ActWebApiModelsConfigurationConfigurationDefinition, Configurations.ConfigurationsGetAnalyticConfigurationInsightViewDefinitions393BfeddError>`
- **Wire**: `GET /api/analytics/definitions/insight-views`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsConfigurationConfigurationDefinition`
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsGetAnalyticConfigurationInsightViewDefinitions393BfeddError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsConfigurationConfigurationDefinition` | `actWebApiModelsConfigurationConfigurationDefinitionSchema` | `src/models/act-web-api-models-configuration-configuration-definition.ts` |

### configurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7

- **Signature**: `configurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7(request: Configurations.ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Request, options?: RequestOptions): ApiPromise<ActWebApiModelsConfigurationConfigurationDefinition, Configurations.ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Error>`
- **Wire**: `GET /api/analytics/definitions/kpi-views/{name}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsConfigurationConfigurationDefinition`
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configurations.ConfigurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsConfigurationConfigurationDefinition` | `actWebApiModelsConfigurationConfigurationDefinitionSchema` | `src/models/act-web-api-models-configuration-configuration-definition.ts` |

### configurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9

- **Signature**: `configurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9(options?: RequestOptions): ApiPromise<ActWebApiModelsConfigurationConfigurationDefinition, Configurations.ConfigurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9Error>`
- **Wire**: `GET /api/analytics/definitions/myact-views`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsConfigurationConfigurationDefinition`
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsConfigurationConfigurationDefinition` | `actWebApiModelsConfigurationConfigurationDefinitionSchema` | `src/models/act-web-api-models-configuration-configuration-definition.ts` |

### configurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0

- **Signature**: `configurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0(options?: RequestOptions): ApiPromise<ActWebApiModelsUsersOpportunityPipelineViewSettings, Configurations.ConfigurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0Error>`
- **Wire**: `GET /api/analytics/settings/opportunity-pipeline`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersOpportunityPipelineViewSettings`
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersOpportunityPipelineViewSettings` | `actWebApiModelsUsersOpportunityPipelineViewSettingsSchema` | `src/models/act-web-api-models-users-opportunity-pipeline-view-settings.ts` |

### configurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485

- **Signature**: `configurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485(request?: Configurations.ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Configurations.ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Error>`
- **Wire**: `PUT /api/analytics/definitions/insight-views`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configurations.ConfigurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `form` | `string` | no |
| `definition` | `form` | `string` | no |

### configurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8

- **Signature**: `configurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8(request: Configurations.ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Configurations.ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Error>`
- **Wire**: `PUT /api/analytics/definitions/kpi-views/{name}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configurations.ConfigurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `name` | `path` | `string` | yes |
| `userId` | `form` | `string` | no |
| `definition` | `form` | `string` | no |

### configurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19Dc

- **Signature**: `configurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19Dc(request?: Configurations.ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Configurations.ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcError>`
- **Wire**: `PUT /api/analytics/definitions/myact-views`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configurations.ConfigurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19DcRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `form` | `string` | no |
| `definition` | `form` | `string` | no |

### configurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79A

- **Signature**: `configurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79A(request?: Configurations.ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79ARequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Configurations.ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79AError>`
- **Wire**: `PUT /api/analytics/settings/opportunity-pipeline`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Configurations.ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configurations.ConfigurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79ARequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `form` | `string` | no |
| `settingsDefinition` | `form` | `string` | no |

