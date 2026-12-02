<!-- Generated file — do not edit; regenerated with the SDK. -->

# Preferences — operations

Accessor: `client.preferences` · Source: `src/resources/preferences.ts` · 12 operations · Request and error types: namespace `Preferences`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### preferencesDeletePreferencesDac20Ccd

- **Signature**: `preferencesDeletePreferencesDac20Ccd(request: Preferences.PreferencesDeletePreferencesDac20CcdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Preferences.PreferencesDeletePreferencesDac20CcdError>`
- **Wire**: `DELETE /api/preferences/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesDeletePreferencesDac20CcdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Preferences.PreferencesDeletePreferencesDac20CcdRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### preferencesGetColorPaletteCd5A7Dac

- **Signature**: `preferencesGetColorPaletteCd5A7Dac(options?: RequestOptions): ApiPromise<ActWebApiModelsPreferencesCalendarColorPalette[], Preferences.PreferencesGetColorPaletteCd5A7DacError>`
- **Wire**: `GET /api/preferences/tasks/color-palette`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsPreferencesCalendarColorPalette[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesGetColorPaletteCd5A7DacError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsPreferencesCalendarColorPalette` | `actWebApiModelsPreferencesCalendarColorPaletteSchema` | `src/models/act-web-api-models-preferences-calendar-color-palette.ts` |

### preferencesGetContactSalutationPreferences2C8E9C92

- **Signature**: `preferencesGetContactSalutationPreferences2C8E9C92(options?: RequestOptions): ApiPromise<ActWebApiModelsPreferencesSalutationNamePreferences, Preferences.PreferencesGetContactSalutationPreferences2C8E9C92Error>`
- **Wire**: `GET /api/preferences/contact/salutation-and-names`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsPreferencesSalutationNamePreferences`
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesGetContactSalutationPreferences2C8E9C92Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsPreferencesSalutationNamePreferences` | `actWebApiModelsPreferencesSalutationNamePreferencesSchema` | `src/models/act-web-api-models-preferences-salutation-name-preferences.ts` |

### preferencesGetContactsDuplicatesSettings35C0Db85

- **Signature**: `preferencesGetContactsDuplicatesSettings35C0Db85(request: Preferences.PreferencesGetContactsDuplicatesSettings35C0Db85Request, options?: RequestOptions): ApiPromise<ActWebApiModelsPreferencesDuplicatesPreferences, Preferences.PreferencesGetContactsDuplicatesSettings35C0Db85Error>`
- **Wire**: `GET /api/preferences/duplicates-checking/{recordType}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsPreferencesDuplicatesPreferences`
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesGetContactsDuplicatesSettings35C0Db85Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Preferences.PreferencesGetContactsDuplicatesSettings35C0Db85Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `path` | `RecordTypeActWebApiPreferencesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordTypeActWebApiPreferencesApi` | `recordTypeActWebApiPreferencesApiSchema` | `src/models/record-type-act-web-api-preferences-api.ts` |
| `ActWebApiModelsPreferencesDuplicatesPreferences` | `actWebApiModelsPreferencesDuplicatesPreferencesSchema` | `src/models/act-web-api-models-preferences-duplicates-preferences.ts` |

### preferencesGetDuplicateFieldsD08C6E56

- **Signature**: `preferencesGetDuplicateFieldsD08C6E56(request: Preferences.PreferencesGetDuplicateFieldsD08C6E56Request, options?: RequestOptions): ApiPromise<ActWebApiModelsPreferencesDuplicatesField[], Preferences.PreferencesGetDuplicateFieldsD08C6E56Error>`
- **Wire**: `GET /api/preferences/duplicates-checking/{recordType}/fields`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsPreferencesDuplicatesField[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesGetDuplicateFieldsD08C6E56Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Preferences.PreferencesGetDuplicateFieldsD08C6E56Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `path` | `RecordTypeActWebApiPreferencesApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordTypeActWebApiPreferencesApi` | `recordTypeActWebApiPreferencesApiSchema` | `src/models/record-type-act-web-api-preferences-api.ts` |
| `ActWebApiModelsPreferencesDuplicatesField` | `actWebApiModelsPreferencesDuplicatesFieldSchema` | `src/models/act-web-api-models-preferences-duplicates-field.ts` |

### preferencesGetPreferences1Be4A240

- **Signature**: `preferencesGetPreferences1Be4A240(request?: Preferences.PreferencesGetPreferences1Be4A240Request, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersPreference, Preferences.PreferencesGetPreferences1Be4A240Error>`
- **Wire**: `GET /api/preferences`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersPreference`
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesGetPreferences1Be4A240Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Preferences.PreferencesGetPreferences1Be4A240Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `search` | `query` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersPreference` | `actWebApiModelsUsersPreferenceSchema` | `src/models/act-web-api-models-users-preference.ts` |

### preferencesGetTasksPreferences0D5D4992

- **Signature**: `preferencesGetTasksPreferences0D5D4992(options?: RequestOptions): ApiPromise<ActWebApiModelsPreferencesTaskPreferences, Preferences.PreferencesGetTasksPreferences0D5D4992Error>`
- **Wire**: `GET /api/preferences/tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsPreferencesTaskPreferences`
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesGetTasksPreferences0D5D4992Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsPreferencesTaskPreferences` | `actWebApiModelsPreferencesTaskPreferencesSchema` | `src/models/act-web-api-models-preferences-task-preferences.ts` |

### preferencesPostPreferencesAc8Ae5E2

- **Signature**: `preferencesPostPreferencesAc8Ae5E2(request?: Preferences.PreferencesPostPreferencesAc8Ae5E2Request, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersPreference, Preferences.PreferencesPostPreferencesAc8Ae5E2Error>`
- **Wire**: `POST /api/preferences`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsUsersPreference`
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesPostPreferencesAc8Ae5E2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Preferences.PreferencesPostPreferencesAc8Ae5E2Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `form` | `string` | no |
| `name` | `form` | `string` | no |
| `value` | `form` | `Record<string, unknown>` | no |
| `isAdmin` | `form` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersPreference` | `actWebApiModelsUsersPreferenceSchema` | `src/models/act-web-api-models-users-preference.ts` |

### preferencesPutContactSalutationPreferences610E1A3F

- **Signature**: `preferencesPutContactSalutationPreferences610E1A3F(request?: Preferences.PreferencesPutContactSalutationPreferences610E1A3FRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsPreferencesSalutationNamePreferences, Preferences.PreferencesPutContactSalutationPreferences610E1A3FError>`
- **Wire**: `PUT /api/preferences/contact/salutation-and-names`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsPreferencesSalutationNamePreferences`
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesPutContactSalutationPreferences610E1A3FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Preferences.PreferencesPutContactSalutationPreferences610E1A3FRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nameAffixSettings` | `form` | `ActWebApiModelsPreferencesNameAffixSetting[]` | no |
| `salutationSettings` | `form` | `ActWebApiModelsPreferencesSalutationSetting[]` | no |
| `autoShowDialog` | `form` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsPreferencesNameAffixSetting` | `actWebApiModelsPreferencesNameAffixSettingSchema` | `src/models/act-web-api-models-preferences-name-affix-setting.ts` |
| `ActWebApiModelsPreferencesSalutationSetting` | `actWebApiModelsPreferencesSalutationSettingSchema` | `src/models/act-web-api-models-preferences-salutation-setting.ts` |
| `ActWebApiModelsPreferencesSalutationNamePreferences` | `actWebApiModelsPreferencesSalutationNamePreferencesSchema` | `src/models/act-web-api-models-preferences-salutation-name-preferences.ts` |

### preferencesPutContactsDuplicatesSettings331Ae30F

- **Signature**: `preferencesPutContactsDuplicatesSettings331Ae30F(request: Preferences.PreferencesPutContactsDuplicatesSettings331Ae30FRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsPreferencesDuplicatesPreferences, Preferences.PreferencesPutContactsDuplicatesSettings331Ae30FError>`
- **Wire**: `PUT /api/preferences/duplicates-checking/{recordType}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsPreferencesDuplicatesPreferences`
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesPutContactsDuplicatesSettings331Ae30FError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Preferences.PreferencesPutContactsDuplicatesSettings331Ae30FRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `recordType` | `path` | `RecordTypeActWebApiPreferencesApi` | yes |
| `fields` | `form` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `RecordTypeActWebApiPreferencesApi` | `recordTypeActWebApiPreferencesApiSchema` | `src/models/record-type-act-web-api-preferences-api.ts` |
| `ActWebApiModelsPreferencesDuplicatesPreferences` | `actWebApiModelsPreferencesDuplicatesPreferencesSchema` | `src/models/act-web-api-models-preferences-duplicates-preferences.ts` |

### preferencesPutPreferences6Dbb04E0

- **Signature**: `preferencesPutPreferences6Dbb04E0(request: Preferences.PreferencesPutPreferences6Dbb04E0Request, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersPreference, Preferences.PreferencesPutPreferences6Dbb04E0Error>`
- **Wire**: `PUT /api/preferences/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsUsersPreference`
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesPutPreferences6Dbb04E0Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Preferences.PreferencesPutPreferences6Dbb04E0Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `value` | `form` | — | `Record<string, unknown>` | no |
| `isAdmin` | `form` | — | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersPreference` | `actWebApiModelsUsersPreferenceSchema` | `src/models/act-web-api-models-users-preference.ts` |

### preferencesPutTasksPreferences33Bb4F54

- **Signature**: `preferencesPutTasksPreferences33Bb4F54(request?: Preferences.PreferencesPutTasksPreferences33Bb4F54Request, options?: RequestOptions): ApiPromise<ActWebApiModelsPreferencesTaskPreferences, Preferences.PreferencesPutTasksPreferences33Bb4F54Error>`
- **Wire**: `PUT /api/preferences/tasks`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsPreferencesTaskPreferences`
- **Error**: `ActError` with `kind: "api"`, an instance of `Preferences.PreferencesPutTasksPreferences33Bb4F54Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Preferences.PreferencesPutTasksPreferences33Bb4F54Request` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `clearingTasks` | `form` | `ClearingTasks` | no |
| `taskConflictChecking` | `form` | `boolean` | no |
| `makeNewTaskPublic` | `form` | `boolean` | no |
| `schedulingSeparateTasks` | `form` | `boolean` | no |
| `scheduleTaskForNewContact` | `form` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClearingTasks` | `clearingTasksSchema` | `src/models/clearing-tasks.ts` |
| `ActWebApiModelsPreferencesTaskPreferences` | `actWebApiModelsPreferencesTaskPreferencesSchema` | `src/models/act-web-api-models-preferences-task-preferences.ts` |

