<!-- Generated file — do not edit; regenerated with the SDK. -->

# ActivitySeries — operations

Accessor: `client.activitySeries` · Source: `src/resources/activity-series.ts` · 6 operations · Request and error types: namespace `ActivitySeries`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### activitySeriesDeleteDeprecatedFbe2Ffcb

- **Signature**: `activitySeriesDeleteDeprecatedFbe2Ffcb(request: ActivitySeries.ActivitySeriesDeleteDeprecatedFbe2FfcbRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ActivitySeries.ActivitySeriesDeleteDeprecatedFbe2FfcbError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `DELETE /api/ActivitySeries/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `ActivitySeries.ActivitySeriesDeleteDeprecatedFbe2FfcbError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ActivitySeries.ActivitySeriesDeleteDeprecatedFbe2FfcbRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### activitySeriesGetDeprecated1026Bb09

- **Signature**: `activitySeriesGetDeprecated1026Bb09(request: ActivitySeries.ActivitySeriesGetDeprecated1026Bb09Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeries, ActivitySeries.ActivitySeriesGetDeprecated1026Bb09Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/ActivitySeries/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivitySeries`
- **Error**: `ActError` with `kind: "api"`, an instance of `ActivitySeries.ActivitySeriesGetDeprecated1026Bb09Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ActivitySeries.ActivitySeriesGetDeprecated1026Bb09Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `format` | `query` | `Format` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsActivitiesActivitySeries` | `actWebApiModelsActivitiesActivitySeriesSchema` | `src/models/act-web-api-models-activities-activity-series.ts` |

### activitySeriesGetDeprecatedFe2F02D8

- **Signature**: `activitySeriesGetDeprecatedFe2F02D8(request?: ActivitySeries.ActivitySeriesGetDeprecatedFe2F02D8Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeries[], ActivitySeries.ActivitySeriesGetDeprecatedFe2F02D8Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/ActivitySeries`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsActivitiesActivitySeries[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `ActivitySeries.ActivitySeriesGetDeprecatedFe2F02D8Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ActivitySeries.ActivitySeriesGetDeprecatedFe2F02D8Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `Format` | no |
| `filterBy` | `query` | `FilterBy` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `FilterBy` | `filterBySchema` | `src/models/filter-by.ts` |
| `ActWebApiModelsActivitiesActivitySeries` | `actWebApiModelsActivitiesActivitySeriesSchema` | `src/models/act-web-api-models-activities-activity-series.ts` |

### activitySeriesPatchDeprecated70F1Ee46

- **Signature**: `activitySeriesPatchDeprecated70F1Ee46(request: ActivitySeries.ActivitySeriesPatchDeprecated70F1Ee46Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeries, ActivitySeries.ActivitySeriesPatchDeprecated70F1Ee46Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `PATCH /api/ActivitySeries/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivitySeries`
- **Error**: `ActError` with `kind: "api"`, an instance of `ActivitySeries.ActivitySeriesPatchDeprecated70F1Ee46Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ActivitySeries.ActivitySeriesPatchDeprecated70F1Ee46Request` (43):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `isCleared` | `form` | — | `boolean` | no |
| `isAlarmCleared` | `form` | — | `boolean` | no |
| `isAlarmed` | `form` | — | `boolean` | no |
| `leadMinutes` | `form` | — | `number` | no |
| `alarmDue` | `form` | — | `string` | no |
| `originalTime` | `form` | — | `Date` (date-time) | no |
| `startTime` | `form` | — | `Date` (date-time) | no |
| `endTime` | `form` | — | `Date` (date-time) | no |
| `externalId` | `form` | — | `string` | no |
| `calendarUid` | `form` | — | `string` | no |
| `duration` | `form` | — | `string` | no |
| `durationDisplay` | `form` | — | `string` | no |
| `location` | `form` | — | `string` | no |
| `isTimeless` | `form` | — | `boolean` | no |
| `isAllDay` | `form` | — | `boolean` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `isRecurring` | `form` | — | `boolean` | no |
| `activityPriorityId` | `form` | — | `number` | no |
| `activityPriorityName` | `form` | — | `string` | no |
| `activityTypeId` | `form` | — | `number` | no |
| `activityTypeName` | `form` | — | `string` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | no |
| `bannerColor` | `form` | — | `string` | no |
| `details` | `form` | — | `string` | no |
| `subject` | `form` | — | `string` | no |
| `recurSpec` | `form` | — | `ActWebApiModelsActivitiesRecurSpecVariantVdwzqe` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `scheduledById` | `form` | — | `string` | no |
| `scheduledBy` | `form` | — | `string` | no |
| `scheduledForId` | `form` | — | `string` | no |
| `scheduledFor` | `form` | — | `string` | no |
| `scheduledWithCompany` | `form` | — | `string` | no |
| `scheduledWithEmail` | `form` | — | `string` | no |
| `scheduledWithPhone` | `form` | — | `string` | no |
| `scheduledWithPhoneExt` | `form` | — | `string` | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | `actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema` | `src/models/act-web-api-models-attachments-attachment-variant-evjgva.ts` |
| `ActWebApiModelsActivitiesRecurSpecVariantVdwzqe` | `actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema` | `src/models/act-web-api-models-activities-recur-spec-variant-vdwzqe.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivitySeries` | `actWebApiModelsActivitiesActivitySeriesSchema` | `src/models/act-web-api-models-activities-activity-series.ts` |

### activitySeriesPostDeprecated3028Aef2

- **Signature**: `activitySeriesPostDeprecated3028Aef2(request?: ActivitySeries.ActivitySeriesPostDeprecated3028Aef2Request, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeries, ActivitySeries.ActivitySeriesPostDeprecated3028Aef2Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `POST /api/ActivitySeries`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivitySeries`
- **Error**: `ActError` with `kind: "api"`, an instance of `ActivitySeries.ActivitySeriesPostDeprecated3028Aef2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ActivitySeries.ActivitySeriesPostDeprecated3028Aef2Request` (42):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `format` | `query` | `Format` | no |
| `id` | `form` | `string` | no |
| `isCleared` | `form` | `boolean` | no |
| `isAlarmCleared` | `form` | `boolean` | no |
| `isAlarmed` | `form` | `boolean` | no |
| `leadMinutes` | `form` | `number` | no |
| `alarmDue` | `form` | `string` | no |
| `originalTime` | `form` | `Date` (date-time) | no |
| `startTime` | `form` | `Date` (date-time) | no |
| `endTime` | `form` | `Date` (date-time) | no |
| `externalId` | `form` | `string` | no |
| `calendarUid` | `form` | `string` | no |
| `duration` | `form` | `string` | no |
| `durationDisplay` | `form` | `string` | no |
| `location` | `form` | `string` | no |
| `isTimeless` | `form` | `boolean` | no |
| `isAllDay` | `form` | `boolean` | no |
| `isPrivate` | `form` | `boolean` | no |
| `isRecurring` | `form` | `boolean` | no |
| `activityPriorityId` | `form` | `number` | no |
| `activityPriorityName` | `form` | `string` | no |
| `activityTypeId` | `form` | `number` | no |
| `activityTypeName` | `form` | `string` | no |
| `attachment` | `form` | `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | no |
| `bannerColor` | `form` | `string` | no |
| `details` | `form` | `string` | no |
| `subject` | `form` | `string` | no |
| `recurSpec` | `form` | `ActWebApiModelsActivitiesRecurSpecVariantVdwzqe` | no |
| `created` | `form` | `Date` (date-time) | no |
| `edited` | `form` | `Date` (date-time) | no |
| `scheduledById` | `form` | `string` | no |
| `scheduledBy` | `form` | `string` | no |
| `scheduledForId` | `form` | `string` | no |
| `scheduledFor` | `form` | `string` | no |
| `scheduledWithCompany` | `form` | `string` | no |
| `scheduledWithEmail` | `form` | `string` | no |
| `scheduledWithPhone` | `form` | `string` | no |
| `scheduledWithPhoneExt` | `form` | `string` | no |
| `companies` | `form` | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | `actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema` | `src/models/act-web-api-models-attachments-attachment-variant-evjgva.ts` |
| `ActWebApiModelsActivitiesRecurSpecVariantVdwzqe` | `actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema` | `src/models/act-web-api-models-activities-recur-spec-variant-vdwzqe.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivitySeries` | `actWebApiModelsActivitiesActivitySeriesSchema` | `src/models/act-web-api-models-activities-activity-series.ts` |

### activitySeriesPutDeprecatedCda0E3Cc

- **Signature**: `activitySeriesPutDeprecatedCda0E3Cc(request: ActivitySeries.ActivitySeriesPutDeprecatedCda0E3CcRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsActivitiesActivitySeries, ActivitySeries.ActivitySeriesPutDeprecatedCda0E3CcError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `PUT /api/ActivitySeries/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsActivitiesActivitySeries`
- **Error**: `ActError` with `kind: "api"`, an instance of `ActivitySeries.ActivitySeriesPutDeprecatedCda0E3CcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ActivitySeries.ActivitySeriesPutDeprecatedCda0E3CcRequest` (43):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `format` | `query` | — | `Format` | no |
| `id` | `form` | — | `string` | no |
| `isCleared` | `form` | — | `boolean` | no |
| `isAlarmCleared` | `form` | — | `boolean` | no |
| `isAlarmed` | `form` | — | `boolean` | no |
| `leadMinutes` | `form` | — | `number` | no |
| `alarmDue` | `form` | — | `string` | no |
| `originalTime` | `form` | — | `Date` (date-time) | no |
| `startTime` | `form` | — | `Date` (date-time) | no |
| `endTime` | `form` | — | `Date` (date-time) | no |
| `externalId` | `form` | — | `string` | no |
| `calendarUid` | `form` | — | `string` | no |
| `duration` | `form` | — | `string` | no |
| `durationDisplay` | `form` | — | `string` | no |
| `location` | `form` | — | `string` | no |
| `isTimeless` | `form` | — | `boolean` | no |
| `isAllDay` | `form` | — | `boolean` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `isRecurring` | `form` | — | `boolean` | no |
| `activityPriorityId` | `form` | — | `number` | no |
| `activityPriorityName` | `form` | — | `string` | no |
| `activityTypeId` | `form` | — | `number` | no |
| `activityTypeName` | `form` | — | `string` | no |
| `attachment` | `form` | — | `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | no |
| `bannerColor` | `form` | — | `string` | no |
| `details` | `form` | — | `string` | no |
| `subject` | `form` | — | `string` | no |
| `recurSpec` | `form` | — | `ActWebApiModelsActivitiesRecurSpecVariantVdwzqe` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `scheduledById` | `form` | — | `string` | no |
| `scheduledBy` | `form` | — | `string` | no |
| `scheduledForId` | `form` | — | `string` | no |
| `scheduledFor` | `form` | — | `string` | no |
| `scheduledWithCompany` | `form` | — | `string` | no |
| `scheduledWithEmail` | `form` | — | `string` | no |
| `scheduledWithPhone` | `form` | — | `string` | no |
| `scheduledWithPhoneExt` | `form` | — | `string` | no |
| `companies` | `form` | — | `ActWebApiModelsCompaniesEmbeddedCompany[]` | no |
| `contacts` | `form` | — | `ActWebApiModelsActivitiesEmbededActivityContact[]` | no |
| `groups` | `form` | — | `ActWebApiModelsGroupsEmbeddedGroup[]` | no |
| `opportunities` | `form` | — | `ActWebApiModelsOpportunitiesEmbeddedOpportunity[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Format` | `formatSchema` | `src/models/format.ts` |
| `ActWebApiModelsAttachmentsAttachmentVariantEvjgva` | `actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema` | `src/models/act-web-api-models-attachments-attachment-variant-evjgva.ts` |
| `ActWebApiModelsActivitiesRecurSpecVariantVdwzqe` | `actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema` | `src/models/act-web-api-models-activities-recur-spec-variant-vdwzqe.ts` |
| `ActWebApiModelsCompaniesEmbeddedCompany` | `actWebApiModelsCompaniesEmbeddedCompanySchema` | `src/models/act-web-api-models-companies-embedded-company.ts` |
| `ActWebApiModelsActivitiesEmbededActivityContact` | `actWebApiModelsActivitiesEmbededActivityContactSchema` | `src/models/act-web-api-models-activities-embeded-activity-contact.ts` |
| `ActWebApiModelsGroupsEmbeddedGroup` | `actWebApiModelsGroupsEmbeddedGroupSchema` | `src/models/act-web-api-models-groups-embedded-group.ts` |
| `ActWebApiModelsOpportunitiesEmbeddedOpportunity` | `actWebApiModelsOpportunitiesEmbeddedOpportunitySchema` | `src/models/act-web-api-models-opportunities-embedded-opportunity.ts` |
| `ActWebApiModelsActivitiesActivitySeries` | `actWebApiModelsActivitiesActivitySeriesSchema` | `src/models/act-web-api-models-activities-activity-series.ts` |

