<!-- Generated file — do not edit; regenerated with the SDK. -->

# Analytics — operations

Accessor: `client.analytics` · Source: `src/resources/analytics.ts` · 29 operations · Request and error types: namespace `Analytics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### analyticsGetActivityByUserDetails703Ca4Fb

- **Signature**: `analyticsGetActivityByUserDetails703Ca4Fb(request: Analytics.AnalyticsGetActivityByUserDetails703Ca4FbRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsUserActivityDetail[], Analytics.AnalyticsGetActivityByUserDetails703Ca4FbError>`
- **Wire**: `GET /api/activities/analytics/activity-by-user-details`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsUserActivityDetail[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetActivityByUserDetails703Ca4FbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetActivityByUserDetails703Ca4FbRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `typeIds` | `query` | `string[]` | yes |
| `userId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsUserActivityDetail` | `actWebApiModelsAnalyticsUserActivityDetailSchema` | `src/models/act-web-api-models-analytics-user-activity-detail.ts` |

### analyticsGetActivityByUserEe78D56B

- **Signature**: `analyticsGetActivityByUserEe78D56B(request: Analytics.AnalyticsGetActivityByUserEe78D56BRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsUserActivityCount[], Analytics.AnalyticsGetActivityByUserEe78D56BError>`
- **Wire**: `GET /api/activities/analytics/activity-by-user`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsUserActivityCount[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetActivityByUserEe78D56BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetActivityByUserEe78D56BRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `typeIds` | `query` | `string[]` | no |
| `userIds` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsUserActivityCount` | `actWebApiModelsAnalyticsUserActivityCountSchema` | `src/models/act-web-api-models-analytics-user-activity-count.ts` |

### analyticsGetCampaignLeadInfoE08Ec92C

- **Signature**: `analyticsGetCampaignLeadInfoE08Ec92C(request: Analytics.AnalyticsGetCampaignLeadInfoE08Ec92CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsCampaignLeadInfo[], Analytics.AnalyticsGetCampaignLeadInfoE08Ec92CError>`
- **Wire**: `GET /api/emarketing/analytics/campaign-lead-info`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsCampaignLeadInfo[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetCampaignLeadInfoE08Ec92CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetCampaignLeadInfoE08Ec92CRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `statuses` | `query` | `string[]` | no |
| `userIds` | `query` | `string[]` | no |
| `campaignIds` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsCampaignLeadInfo` | `actWebApiModelsAnalyticsCampaignLeadInfoSchema` | `src/models/act-web-api-models-analytics-campaign-lead-info.ts` |

### analyticsGetCampaignLeads417Af467

- **Signature**: `analyticsGetCampaignLeads417Af467(options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsMarketingLead[], Analytics.AnalyticsGetCampaignLeads417Af467Error>`
- **Wire**: `GET /api/emarketing/analytics/campaign-leads`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsMarketingLead[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetCampaignLeads417Af467Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsMarketingLead` | `actWebApiModelsAnalyticsMarketingLeadSchema` | `src/models/act-web-api-models-analytics-marketing-lead.ts` |

### analyticsGetCampaignResults0F89Cfc0

- **Signature**: `analyticsGetCampaignResults0F89Cfc0(request: Analytics.AnalyticsGetCampaignResults0F89Cfc0Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsCampaignResult[], Analytics.AnalyticsGetCampaignResults0F89Cfc0Error>`
- **Wire**: `GET /api/emarketing/analytics/campaign-results`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsCampaignResult[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetCampaignResults0F89Cfc0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetCampaignResults0F89Cfc0Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `campaignIds` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsCampaignResult` | `actWebApiModelsAnalyticsCampaignResultSchema` | `src/models/act-web-api-models-analytics-campaign-result.ts` |

### analyticsGetCampaignSent4B94D20E

- **Signature**: `analyticsGetCampaignSent4B94D20E(request: Analytics.AnalyticsGetCampaignSent4B94D20ERequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsCampaignInfo[], Analytics.AnalyticsGetCampaignSent4B94D20EError>`
- **Wire**: `GET /api/emarketing/analytics/campaign-sent`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsCampaignInfo[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetCampaignSent4B94D20EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetCampaignSent4B94D20ERequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsCampaignInfo` | `actWebApiModelsAnalyticsCampaignInfoSchema` | `src/models/act-web-api-models-analytics-campaign-info.ts` |

### analyticsGetCustomDataDetailsAe15B56B

- **Signature**: `analyticsGetCustomDataDetailsAe15B56B(request: Analytics.AnalyticsGetCustomDataDetailsAe15B56BRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsCustomData, Analytics.AnalyticsGetCustomDataDetailsAe15B56BError>`
- **Wire**: `GET /api/{entityname}/analytics/query-details`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsCustomData`
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetCustomDataDetailsAe15B56BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetCustomDataDetailsAe15B56BRequest` (17):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityname` | `path` | `string` | yes |
| `field` | `query` | `string` | yes |
| `fieldValue` | `query` | `string` | yes |
| `start` | `query` | `Date` (date-time) | no |
| `end` | `query` | `Date` (date-time) | no |
| `dateType` | `query` | `number` | no |
| `valueType` | `query` | `number` | no |
| `probabilityValue` | `query` | `number` | no |
| `probabilityOperation` | `query` | `string` | no |
| `amountValue` | `query` | `number` | no |
| `amountOperation` | `query` | `string` | no |
| `omitPrivate` | `query` | `boolean` | no |
| `typeIds` | `query` | `string[]` | no |
| `userIds` | `query` | `string[]` | no |
| `stageIds` | `query` | `string[]` | no |
| `pickListItemIds` | `query` | `string[]` | no |
| `statuses` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsCustomData` | `actWebApiModelsAnalyticsCustomDataSchema` | `src/models/act-web-api-models-analytics-custom-data.ts` |

### analyticsGetCustomDataB83Cb8C8

- **Signature**: `analyticsGetCustomDataB83Cb8C8(request: Analytics.AnalyticsGetCustomDataB83Cb8C8Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsCustomData, Analytics.AnalyticsGetCustomDataB83Cb8C8Error>`
- **Wire**: `GET /api/{entityname}/analytics/query`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsCustomData`
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetCustomDataB83Cb8C8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetCustomDataB83Cb8C8Request` (17):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityname` | `path` | `string` | yes |
| `field` | `query` | `string` | yes |
| `operation` | `query` | `string` | yes |
| `start` | `query` | `Date` (date-time) | no |
| `end` | `query` | `Date` (date-time) | no |
| `dateType` | `query` | `number` | no |
| `valueType` | `query` | `number` | no |
| `probabilityValue` | `query` | `number` | no |
| `probabilityOperation` | `query` | `string` | no |
| `amountValue` | `query` | `number` | no |
| `amountOperation` | `query` | `string` | no |
| `omitPrivate` | `query` | `boolean` | no |
| `typeIds` | `query` | `string[]` | no |
| `userIds` | `query` | `string[]` | no |
| `stageIds` | `query` | `string[]` | no |
| `pickListItemIds` | `query` | `string[]` | no |
| `statuses` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsCustomData` | `actWebApiModelsAnalyticsCustomDataSchema` | `src/models/act-web-api-models-analytics-custom-data.ts` |

### analyticsGetEmarketingHistory1Fecbf61

- **Signature**: `analyticsGetEmarketingHistory1Fecbf61(request: Analytics.AnalyticsGetEmarketingHistory1Fecbf61Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsEmarketingHistory, Analytics.AnalyticsGetEmarketingHistory1Fecbf61Error>`
- **Wire**: `GET /api/emarketing/analytics/history`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsEmarketingHistory`
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetEmarketingHistory1Fecbf61Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetEmarketingHistory1Fecbf61Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsEmarketingHistory` | `actWebApiModelsAnalyticsEmarketingHistorySchema` | `src/models/act-web-api-models-analytics-emarketing-history.ts` |

### analyticsGetKpiData4Dfff7Fb

- **Signature**: `analyticsGetKpiData4Dfff7Fb(request: Analytics.AnalyticsGetKpiData4Dfff7FbRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsKpiData, Analytics.AnalyticsGetKpiData4Dfff7FbError>`
- **Wire**: `GET /api/analytics/kpi`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsKpiData`
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetKpiData4Dfff7FbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetKpiData4Dfff7FbRequest` (15):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupName` | `query` | `string` | yes |
| `start` | `query` | `Date` (date-time) | no |
| `end` | `query` | `Date` (date-time) | no |
| `dateType` | `query` | `number` | no |
| `valueType` | `query` | `number` | no |
| `probabilityValue` | `query` | `number` | no |
| `probabilityOperation` | `query` | `string` | no |
| `amountValue` | `query` | `number` | no |
| `amountOperation` | `query` | `string` | no |
| `omitPrivate` | `query` | `boolean` | no |
| `typeIds` | `query` | `string[]` | no |
| `userIds` | `query` | `string[]` | no |
| `stageIds` | `query` | `string[]` | no |
| `pickListItemIds` | `query` | `string[]` | no |
| `statuses` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsKpiData` | `actWebApiModelsAnalyticsKpiDataSchema` | `src/models/act-web-api-models-analytics-kpi-data.ts` |

### analyticsGetLimitedTaskListActivities65Ecb9F3

- **Signature**: `analyticsGetLimitedTaskListActivities65Ecb9F3(request: Analytics.AnalyticsGetLimitedTaskListActivities65Ecb9F3Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsTaskListActivity[], Analytics.AnalyticsGetLimitedTaskListActivities65Ecb9F3Error>`
- **Wire**: `GET /api/activities/analytics/task-list`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsTaskListActivity[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetLimitedTaskListActivities65Ecb9F3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetLimitedTaskListActivities65Ecb9F3Request` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `max` | `query` | `number` | no |
| `typeIds` | `query` | `string[]` | no |
| `priorityIds` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsTaskListActivity` | `actWebApiModelsAnalyticsTaskListActivitySchema` | `src/models/act-web-api-models-analytics-task-list-activity.ts` |

### analyticsGetOpportunityActualVersusPredictedRevenue3Dbfebce

- **Signature**: `analyticsGetOpportunityActualVersusPredictedRevenue3Dbfebce(request?: Analytics.AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsPeriodicActualAndPredictedRevenue[], Analytics.AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceError>`
- **Wire**: `GET /api/opportunity/analytics/revenue/actual-predicted`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsPeriodicActualAndPredictedRevenue[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `argsInterval` | `query` | `args.interval` | `ArgsInterval` | no |
| `argsStart` | `query` | `args.start` | `Date` (date-time) | no |
| `argsEnd` | `query` | `args.end` | `Date` (date-time) | no |
| `argsFiscalYearStart` | `query` | `args.fiscalYearStart` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ArgsInterval` | `argsIntervalSchema` | `src/models/args-interval.ts` |
| `ActWebApiModelsAnalyticsPeriodicActualAndPredictedRevenue` | `actWebApiModelsAnalyticsPeriodicActualAndPredictedRevenueSchema` | `src/models/act-web-api-models-analytics-periodic-actual-and-predicted-revenue.ts` |

### analyticsGetOpportunityAverageTimeInStageDcae7Dc3

- **Signature**: `analyticsGetOpportunityAverageTimeInStageDcae7Dc3(request: Analytics.AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsTimeInStage[], Analytics.AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Error>`
- **Wire**: `GET /api/opportunity/analytics/stage-time`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsTimeInStage[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `stageIds` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsTimeInStage` | `actWebApiModelsAnalyticsTimeInStageSchema` | `src/models/act-web-api-models-analytics-time-in-stage.ts` |

### analyticsGetOpportunityCloseReasonCountAbe6C32D

- **Signature**: `analyticsGetOpportunityCloseReasonCountAbe6C32D(request: Analytics.AnalyticsGetOpportunityCloseReasonCountAbe6C32DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsCloseReasonCount[], Analytics.AnalyticsGetOpportunityCloseReasonCountAbe6C32DError>`
- **Wire**: `GET /api/opportunity/analytics/revenue/close-reason`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsCloseReasonCount[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityCloseReasonCountAbe6C32DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityCloseReasonCountAbe6C32DRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `status` | `query` | `Status` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status` | `statusSchema` | `src/models/status.ts` |
| `ActWebApiModelsAnalyticsCloseReasonCount` | `actWebApiModelsAnalyticsCloseReasonCountSchema` | `src/models/act-web-api-models-analytics-close-reason-count.ts` |

### analyticsGetOpportunityCloseReasonDetails6Bba1207

- **Signature**: `analyticsGetOpportunityCloseReasonDetails6Bba1207(request: Analytics.AnalyticsGetOpportunityCloseReasonDetails6Bba1207Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsCloseReasonDetails[], Analytics.AnalyticsGetOpportunityCloseReasonDetails6Bba1207Error>`
- **Wire**: `GET /api/opportunity/analytics/revenue/close-reason-details`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsCloseReasonDetails[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityCloseReasonDetails6Bba1207Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityCloseReasonDetails6Bba1207Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `status` | `query` | `Status` | yes |
| `closeReason` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Status` | `statusSchema` | `src/models/status.ts` |
| `ActWebApiModelsAnalyticsCloseReasonDetails` | `actWebApiModelsAnalyticsCloseReasonDetailsSchema` | `src/models/act-web-api-models-analytics-close-reason-details.ts` |

### analyticsGetOpportunityCountByStagesCd8840Ae

- **Signature**: `analyticsGetOpportunityCountByStagesCd8840Ae(request?: Analytics.AnalyticsGetOpportunityCountByStagesCd8840AeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsOpportunityStageCount[], Analytics.AnalyticsGetOpportunityCountByStagesCd8840AeError>`
- **Wire**: `GET /api/stages/analytics/opportunity-count`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsOpportunityStageCount[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityCountByStagesCd8840AeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityCountByStagesCd8840AeRequest` (14):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | no |
| `end` | `query` | `Date` (date-time) | no |
| `dateType` | `query` | `number` | no |
| `valueType` | `query` | `number` | no |
| `probabilityValue` | `query` | `number` | no |
| `probabilityOperation` | `query` | `string` | no |
| `amountValue` | `query` | `number` | no |
| `amountOperation` | `query` | `string` | no |
| `omitPrivate` | `query` | `boolean` | no |
| `typeIds` | `query` | `string[]` | no |
| `userIds` | `query` | `string[]` | no |
| `stageIds` | `query` | `string[]` | no |
| `pickListItemIds` | `query` | `string[]` | no |
| `statuses` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsOpportunityStageCount` | `actWebApiModelsAnalyticsOpportunityStageCountSchema` | `src/models/act-web-api-models-analytics-opportunity-stage-count.ts` |

### analyticsGetOpportunityForecastByProductDetailsE8Be0Dd8

- **Signature**: `analyticsGetOpportunityForecastByProductDetailsE8Be0Dd8(request: Analytics.AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsForecastByProductDetail[], Analytics.AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Error>`
- **Wire**: `GET /api/opportunity/analytics/revenue/forecast-by-product-details`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsForecastByProductDetail[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `productId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsForecastByProductDetail` | `actWebApiModelsAnalyticsForecastByProductDetailSchema` | `src/models/act-web-api-models-analytics-forecast-by-product-detail.ts` |

### analyticsGetOpportunityForecastByProduct6A5F800E

- **Signature**: `analyticsGetOpportunityForecastByProduct6A5F800E(request?: Analytics.AnalyticsGetOpportunityForecastByProduct6A5F800ERequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsForecastByProduct[], Analytics.AnalyticsGetOpportunityForecastByProduct6A5F800EError>`
- **Wire**: `GET /api/opportunity/analytics/revenue/forecast-by-product`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsForecastByProduct[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityForecastByProduct6A5F800EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityForecastByProduct6A5F800ERequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `productIds` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsForecastByProduct` | `actWebApiModelsAnalyticsForecastByProductSchema` | `src/models/act-web-api-models-analytics-forecast-by-product.ts` |

### analyticsGetOpportunityForecastByRepDetails987464Ae

- **Signature**: `analyticsGetOpportunityForecastByRepDetails987464Ae(request: Analytics.AnalyticsGetOpportunityForecastByRepDetails987464AeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsForecastByRepDetail[], Analytics.AnalyticsGetOpportunityForecastByRepDetails987464AeError>`
- **Wire**: `GET /api/opportunity/analytics/revenue/forecast-by-rep-details`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsForecastByRepDetail[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityForecastByRepDetails987464AeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityForecastByRepDetails987464AeRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsForecastByRepDetail` | `actWebApiModelsAnalyticsForecastByRepDetailSchema` | `src/models/act-web-api-models-analytics-forecast-by-rep-detail.ts` |

### analyticsGetOpportunityForecastByRepF4797D7A

- **Signature**: `analyticsGetOpportunityForecastByRepF4797D7A(request?: Analytics.AnalyticsGetOpportunityForecastByRepF4797D7ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsForecastByRep[], Analytics.AnalyticsGetOpportunityForecastByRepF4797D7AError>`
- **Wire**: `GET /api/opportunity/analytics/revenue/forecast-by-rep`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsForecastByRep[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityForecastByRepF4797D7AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityForecastByRepF4797D7ARequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userIds` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsForecastByRep` | `actWebApiModelsAnalyticsForecastByRepSchema` | `src/models/act-web-api-models-analytics-forecast-by-rep.ts` |

### analyticsGetOpportunityInPipeline139Fd0C7

- **Signature**: `analyticsGetOpportunityInPipeline139Fd0C7(request?: Analytics.AnalyticsGetOpportunityInPipeline139Fd0C7Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsPipelineOpportunity[], Analytics.AnalyticsGetOpportunityInPipeline139Fd0C7Error>`
- **Wire**: `POST /api/opportunities/analytics/pipelines`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsAnalyticsPipelineOpportunity[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityInPipeline139Fd0C7Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityInPipeline139Fd0C7Request` (14):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `form` | `Date` (date-time) | no |
| `end` | `form` | `Date` (date-time) | no |
| `dateType` | `form` | `number` | no |
| `valueType` | `form` | `number` | no |
| `probabilityValue` | `form` | `number` | no |
| `probabilityOperation` | `form` | `string` | no |
| `amountValue` | `form` | `number` | no |
| `amountOperation` | `form` | `string` | no |
| `omitPrivate` | `form` | `boolean` | no |
| `typeIds` | `form` | `string[]` | no |
| `userIds` | `form` | `string[]` | no |
| `stageIds` | `form` | `string[]` | no |
| `pickListItemIds` | `form` | `string[]` | no |
| `statuses` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsPipelineOpportunity` | `actWebApiModelsAnalyticsPipelineOpportunitySchema` | `src/models/act-web-api-models-analytics-pipeline-opportunity.ts` |

### analyticsGetOpportunityInPipeline28599Da0

- **Signature**: `analyticsGetOpportunityInPipeline28599Da0(request?: Analytics.AnalyticsGetOpportunityInPipeline28599Da0Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsPipelineOpportunity[], Analytics.AnalyticsGetOpportunityInPipeline28599Da0Error>`
- **Wire**: `GET /api/opportunities/analytics/pipeline`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsPipelineOpportunity[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityInPipeline28599Da0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityInPipeline28599Da0Request` (14):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | no |
| `end` | `query` | `Date` (date-time) | no |
| `dateType` | `query` | `number` | no |
| `valueType` | `query` | `number` | no |
| `probabilityValue` | `query` | `number` | no |
| `probabilityOperation` | `query` | `string` | no |
| `amountValue` | `query` | `number` | no |
| `amountOperation` | `query` | `string` | no |
| `omitPrivate` | `query` | `boolean` | no |
| `typeIds` | `query` | `string[]` | no |
| `userIds` | `query` | `string[]` | no |
| `stageIds` | `query` | `string[]` | no |
| `pickListItemIds` | `query` | `string[]` | no |
| `statuses` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsPipelineOpportunity` | `actWebApiModelsAnalyticsPipelineOpportunitySchema` | `src/models/act-web-api-models-analytics-pipeline-opportunity.ts` |

### analyticsGetOpportunityRevenueVersusCostD5Aa80A8

- **Signature**: `analyticsGetOpportunityRevenueVersusCostD5Aa80A8(request?: Analytics.AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsPeriodicRevenueAndCost[], Analytics.AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Error>`
- **Wire**: `GET /api/opportunity/analytics/revenue/cost`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsPeriodicRevenueAndCost[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `productIds` | `query` | — | `string[]` | no |
| `argsInterval` | `query` | `args.interval` | `ArgsInterval` | no |
| `argsStart` | `query` | `args.start` | `Date` (date-time) | no |
| `argsEnd` | `query` | `args.end` | `Date` (date-time) | no |
| `argsFiscalYearStart` | `query` | `args.fiscalYearStart` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ArgsInterval` | `argsIntervalSchema` | `src/models/args-interval.ts` |
| `ActWebApiModelsAnalyticsPeriodicRevenueAndCost` | `actWebApiModelsAnalyticsPeriodicRevenueAndCostSchema` | `src/models/act-web-api-models-analytics-periodic-revenue-and-cost.ts` |

### analyticsGetOpportunitySalesByProductDetails89Ce77Dd

- **Signature**: `analyticsGetOpportunitySalesByProductDetails89Ce77Dd(request: Analytics.AnalyticsGetOpportunitySalesByProductDetails89Ce77DdRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsSalesByProductDetail[], Analytics.AnalyticsGetOpportunitySalesByProductDetails89Ce77DdError>`
- **Wire**: `GET /api/opportunity/analytics/revenue/sales-by-product-details`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsSalesByProductDetail[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunitySalesByProductDetails89Ce77DdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunitySalesByProductDetails89Ce77DdRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `productId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsSalesByProductDetail` | `actWebApiModelsAnalyticsSalesByProductDetailSchema` | `src/models/act-web-api-models-analytics-sales-by-product-detail.ts` |

### analyticsGetOpportunitySalesByProductE254Ef71

- **Signature**: `analyticsGetOpportunitySalesByProductE254Ef71(request: Analytics.AnalyticsGetOpportunitySalesByProductE254Ef71Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsSalesByProduct[], Analytics.AnalyticsGetOpportunitySalesByProductE254Ef71Error>`
- **Wire**: `GET /api/opportunity/analytics/revenue/sales-by-product`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsSalesByProduct[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunitySalesByProductE254Ef71Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunitySalesByProductE254Ef71Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `productIds` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsSalesByProduct` | `actWebApiModelsAnalyticsSalesByProductSchema` | `src/models/act-web-api-models-analytics-sales-by-product.ts` |

### analyticsGetOpportunitySalesByRepDetails4Be7Ff32

- **Signature**: `analyticsGetOpportunitySalesByRepDetails4Be7Ff32(request: Analytics.AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsSalesByRepDetail[], Analytics.AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Error>`
- **Wire**: `GET /api/opportunity/analytics/revenue/sales-by-rep-details`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsSalesByRepDetail[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `userId` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsSalesByRepDetail` | `actWebApiModelsAnalyticsSalesByRepDetailSchema` | `src/models/act-web-api-models-analytics-sales-by-rep-detail.ts` |

### analyticsGetOpportunitySalesByRep75Fc5215

- **Signature**: `analyticsGetOpportunitySalesByRep75Fc5215(request: Analytics.AnalyticsGetOpportunitySalesByRep75Fc5215Request, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsSalesByRep[], Analytics.AnalyticsGetOpportunitySalesByRep75Fc5215Error>`
- **Wire**: `GET /api/opportunity/analytics/revenue/sales-by-rep`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsSalesByRep[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunitySalesByRep75Fc5215Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunitySalesByRep75Fc5215Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |
| `userIds` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsSalesByRep` | `actWebApiModelsAnalyticsSalesByRepSchema` | `src/models/act-web-api-models-analytics-sales-by-rep.ts` |

### analyticsGetOpportunityWonVersusLost797C4A7F

- **Signature**: `analyticsGetOpportunityWonVersusLost797C4A7F(request: Analytics.AnalyticsGetOpportunityWonVersusLost797C4A7FRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsWonLostMetrics[], Analytics.AnalyticsGetOpportunityWonVersusLost797C4A7FError>`
- **Wire**: `GET /api/opportunity/analytics/revenue/won-lost`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsWonLostMetrics[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetOpportunityWonVersusLost797C4A7FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetOpportunityWonVersusLost797C4A7FRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | yes |
| `end` | `query` | `Date` (date-time) | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsWonLostMetrics` | `actWebApiModelsAnalyticsWonLostMetricsSchema` | `src/models/act-web-api-models-analytics-won-lost-metrics.ts` |

### analyticsGetTopOpenOpportunities19Fbf97E

- **Signature**: `analyticsGetTopOpenOpportunities19Fbf97E(request?: Analytics.AnalyticsGetTopOpenOpportunities19Fbf97ERequest, options?: RequestOptions): ApiPromise<ActWebApiModelsAnalyticsPipelineOpportunity[], Analytics.AnalyticsGetTopOpenOpportunities19Fbf97EError>`
- **Wire**: `GET /api/opportunities/analytics/top-open`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsAnalyticsPipelineOpportunity[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Analytics.AnalyticsGetTopOpenOpportunities19Fbf97EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Analytics.AnalyticsGetTopOpenOpportunities19Fbf97ERequest` (15):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `start` | `query` | `Date` (date-time) | no |
| `end` | `query` | `Date` (date-time) | no |
| `dateType` | `query` | `number` | no |
| `valueType` | `query` | `number` | no |
| `probabilityValue` | `query` | `number` | no |
| `probabilityOperation` | `query` | `string` | no |
| `amountValue` | `query` | `number` | no |
| `amountOperation` | `query` | `string` | no |
| `omitPrivate` | `query` | `boolean` | no |
| `max` | `query` | `number` | no |
| `typeIds` | `query` | `string[]` | no |
| `userIds` | `query` | `string[]` | no |
| `stageIds` | `query` | `string[]` | no |
| `pickListItemIds` | `query` | `string[]` | no |
| `statuses` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAnalyticsPipelineOpportunity` | `actWebApiModelsAnalyticsPipelineOpportunitySchema` | `src/models/act-web-api-models-analytics-pipeline-opportunity.ts` |

