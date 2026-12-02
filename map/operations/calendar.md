<!-- Generated file — do not edit; regenerated with the SDK. -->

# Calendar — operations

Accessor: `client.calendar` · Source: `src/resources/calendar.ts` · 4 operations · Request and error types: namespace `Calendar`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### calendarGetPreferencesAd38D5Be

- **Signature**: `calendarGetPreferencesAd38D5Be(options?: RequestOptions): ApiPromise<ActWebApiModelsCalendarCalendarPreferences, Calendar.CalendarGetPreferencesAd38D5BeError>`
- **Wire**: `GET /api/calendar/preferences`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCalendarCalendarPreferences`
- **Error**: `ActError` with `kind: "api"`, an instance of `Calendar.CalendarGetPreferencesAd38D5BeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCalendarCalendarPreferences` | `actWebApiModelsCalendarCalendarPreferencesSchema` | `src/models/act-web-api-models-calendar-calendar-preferences.ts` |

### calendarGet4342D274

- **Signature**: `calendarGet4342D274(options?: RequestOptions): ApiPromise<ActWebApiModelsCalendarSchedule, Calendar.CalendarGet4342D274Error>`
- **Wire**: `GET /api/calendar`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsCalendarSchedule`
- **Error**: `ActError` with `kind: "api"`, an instance of `Calendar.CalendarGet4342D274Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCalendarSchedule` | `actWebApiModelsCalendarScheduleSchema` | `src/models/act-web-api-models-calendar-schedule.ts` |

### calendarPostPreference4E44150A

- **Signature**: `calendarPostPreference4E44150A(request?: Calendar.CalendarPostPreference4E44150ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsCalendarCalendarPreferences, Calendar.CalendarPostPreference4E44150AError>`
- **Wire**: `POST /api/calendar/preferences`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsCalendarCalendarPreferences`
- **Error**: `ActError` with `kind: "api"`, an instance of `Calendar.CalendarPostPreference4E44150AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendar.CalendarPostPreference4E44150ARequest` (13):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `firsDayOfWorkWeek` | `form` | `FirsDayOfWorkWeek` | no |
| `numberOfWorkWeekDays` | `form` | `number` | no |
| `startTime` | `form` | `Date` (date-time) | no |
| `endTme` | `form` | `Date` (date-time) | no |
| `dailyCalendarIncrement` | `form` | `number` | no |
| `workWeekCalendarIncrement` | `form` | `number` | no |
| `firsDayOfWeek` | `form` | `FirsDayOfWeek` | no |
| `firstWeekOfYearMonth` | `form` | `number` | no |
| `firstWeekOfYearDay` | `form` | `number` | no |
| `calendarShowOn` | `form` | `string` | no |
| `enablePopupsFor` | `form` | `string` | no |
| `activityDurationBanner` | `form` | `number` | no |
| `displayEvents` | `form` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FirsDayOfWorkWeek` | `firsDayOfWorkWeekSchema` | `src/models/firs-day-of-work-week.ts` |
| `FirsDayOfWeek` | `firsDayOfWeekSchema` | `src/models/firs-day-of-week.ts` |
| `ActWebApiModelsCalendarCalendarPreferences` | `actWebApiModelsCalendarCalendarPreferencesSchema` | `src/models/act-web-api-models-calendar-calendar-preferences.ts` |

### calendarPutPreferenceDe71004C

- **Signature**: `calendarPutPreferenceDe71004C(request?: Calendar.CalendarPutPreferenceDe71004CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsCalendarCalendarPreferences, Calendar.CalendarPutPreferenceDe71004CError>`
- **Wire**: `PUT /api/calendar/preferences`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsCalendarCalendarPreferences`
- **Error**: `ActError` with `kind: "api"`, an instance of `Calendar.CalendarPutPreferenceDe71004CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Calendar.CalendarPutPreferenceDe71004CRequest` (13):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `firsDayOfWorkWeek` | `form` | `FirsDayOfWorkWeek` | no |
| `numberOfWorkWeekDays` | `form` | `number` | no |
| `startTime` | `form` | `Date` (date-time) | no |
| `endTme` | `form` | `Date` (date-time) | no |
| `dailyCalendarIncrement` | `form` | `number` | no |
| `workWeekCalendarIncrement` | `form` | `number` | no |
| `firsDayOfWeek` | `form` | `FirsDayOfWeek` | no |
| `firstWeekOfYearMonth` | `form` | `number` | no |
| `firstWeekOfYearDay` | `form` | `number` | no |
| `calendarShowOn` | `form` | `string` | no |
| `enablePopupsFor` | `form` | `string` | no |
| `activityDurationBanner` | `form` | `number` | no |
| `displayEvents` | `form` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FirsDayOfWorkWeek` | `firsDayOfWorkWeekSchema` | `src/models/firs-day-of-work-week.ts` |
| `FirsDayOfWeek` | `firsDayOfWeekSchema` | `src/models/firs-day-of-week.ts` |
| `ActWebApiModelsCalendarCalendarPreferences` | `actWebApiModelsCalendarCalendarPreferencesSchema` | `src/models/act-web-api-models-calendar-calendar-preferences.ts` |

