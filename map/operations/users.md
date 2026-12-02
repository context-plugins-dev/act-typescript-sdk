<!-- Generated file — do not edit; regenerated with the SDK. -->

# Users — operations

Accessor: `client.users` · Source: `src/resources/users.ts` · 17 operations · Request and error types: namespace `Users`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### usersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07

- **Signature**: `usersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07(request: Users.UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Users.UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `DELETE /api/users/analytics/configurations/view-definitions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### usersDeleteAndContact6643F4Aa

- **Signature**: `usersDeleteAndContact6643F4Aa(request: Users.UsersDeleteAndContact6643F4AaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Users.UsersDeleteAndContact6643F4AaError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `DELETE /api/users/{id}/contact-info`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersDeleteAndContact6643F4AaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersDeleteAndContact6643F4AaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### usersDelete3C7F08Ed

- **Signature**: `usersDelete3C7F08Ed(request: Users.UsersDelete3C7F08EdRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Users.UsersDelete3C7F08EdError>`
- **Wire**: `DELETE /api/users/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersDelete3C7F08EdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersDelete3C7F08EdRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `reassignTo` | `query` | `string` | no |
| `removeContact` | `query` | `boolean` | no |

### usersGetAccessors17298Fe5

- **Signature**: `usersGetAccessors17298Fe5(options?: RequestOptions): ApiPromise<ActWebApiModelsUsersAccessor[], Users.UsersGetAccessors17298Fe5Error>`
- **Wire**: `GET /api/accessors`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersAccessor[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGetAccessors17298Fe5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersAccessor` | `actWebApiModelsUsersAccessorSchema` | `src/models/act-web-api-models-users-accessor.ts` |

### usersGetAnalyticConfigurationViewDefinitions3800Da22

- **Signature**: `usersGetAnalyticConfigurationViewDefinitions3800Da22(options?: RequestOptions): ApiPromise<ActWebApiModelsConfigurationConfigurationDefinition, Users.UsersGetAnalyticConfigurationViewDefinitions3800Da22Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/users/analytics/configurations/view-definitions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsConfigurationConfigurationDefinition`
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGetAnalyticConfigurationViewDefinitions3800Da22Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsConfigurationConfigurationDefinition` | `actWebApiModelsConfigurationConfigurationDefinitionSchema` | `src/models/act-web-api-models-configuration-configuration-definition.ts` |

### usersGetAvailablePermissions784083Af

- **Signature**: `usersGetAvailablePermissions784083Af(options?: RequestOptions): ApiPromise<ActWebApiModelsUsersPermission, Users.UsersGetAvailablePermissions784083AfError>`
- **Wire**: `GET /api/users/permissions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersPermission`
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGetAvailablePermissions784083AfError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersPermission` | `actWebApiModelsUsersPermissionSchema` | `src/models/act-web-api-models-users-permission.ts` |

### usersGetOpportunityPipelineViewSettingsC69F11A7

- **Signature**: `usersGetOpportunityPipelineViewSettingsC69F11A7(options?: RequestOptions): ApiPromise<ActWebApiModelsUsersOpportunityPipelineViewSettings, Users.UsersGetOpportunityPipelineViewSettingsC69F11A7Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/users/analytics/configurations/opportunity-pipeline`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersOpportunityPipelineViewSettings`
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGetOpportunityPipelineViewSettingsC69F11A7Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersOpportunityPipelineViewSettings` | `actWebApiModelsUsersOpportunityPipelineViewSettingsSchema` | `src/models/act-web-api-models-users-opportunity-pipeline-view-settings.ts` |

### usersGetPermissionsB71A17B9

- **Signature**: `usersGetPermissionsB71A17B9(request: Users.UsersGetPermissionsB71A17B9Request, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersFeature, Users.UsersGetPermissionsB71A17B9Error>`
- **Wire**: `GET /api/permissions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersFeature`
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGetPermissionsB71A17B9Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersGetPermissionsB71A17B9Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersFeature` | `actWebApiModelsUsersFeatureSchema` | `src/models/act-web-api-models-users-feature.ts` |

### usersGetPermissionsBb6D4D6B

- **Signature**: `usersGetPermissionsBb6D4D6B(request: Users.UsersGetPermissionsBb6D4D6BRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersFeature[], Users.UsersGetPermissionsBb6D4D6BError>`
- **Wire**: `GET /api/users/{userId}/permissions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersFeature[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGetPermissionsBb6D4D6BError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersGetPermissionsBb6D4D6BRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersFeature` | `actWebApiModelsUsersFeatureSchema` | `src/models/act-web-api-models-users-feature.ts` |

### usersGetPermissionsDd385B36

- **Signature**: `usersGetPermissionsDd385B36(options?: RequestOptions): ApiPromise<ActWebApiModelsUsersFeature[], Users.UsersGetPermissionsDd385B36Error>`
- **Wire**: `GET /api/permissions`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersFeature[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGetPermissionsDd385B36Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersFeature` | `actWebApiModelsUsersFeatureSchema` | `src/models/act-web-api-models-users-feature.ts` |

### usersGetPermissionsFae9Ef9C

- **Signature**: `usersGetPermissionsFae9Ef9C(request: Users.UsersGetPermissionsFae9Ef9CRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersFeature, Users.UsersGetPermissionsFae9Ef9CError>`
- **Wire**: `GET /api/users/{userId}/permissions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersFeature`
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGetPermissionsFae9Ef9CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersGetPermissionsFae9Ef9CRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `userId` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersFeature` | `actWebApiModelsUsersFeatureSchema` | `src/models/act-web-api-models-users-feature.ts` |

### usersGet8564C547

- **Signature**: `usersGet8564C547(request: Users.UsersGet8564C547Request, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersUserInfo, Users.UsersGet8564C547Error>`
- **Wire**: `GET /api/users/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersUserInfo`
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGet8564C547Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersGet8564C547Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersUserInfo` | `actWebApiModelsUsersUserInfoSchema` | `src/models/act-web-api-models-users-user-info.ts` |

### usersGetBf8Bffda

- **Signature**: `usersGetBf8Bffda(options?: RequestOptions): ApiPromise<ActWebApiModelsUsersUserInfo[], Users.UsersGetBf8BffdaError>`
- **Wire**: `GET /api/users`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersUserInfo[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersGetBf8BffdaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersUserInfo` | `actWebApiModelsUsersUserInfoSchema` | `src/models/act-web-api-models-users-user-info.ts` |

### usersPost0F04839D

- **Signature**: `usersPost0F04839D(request?: Users.UsersPost0F04839DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersUserInfo, Users.UsersPost0F04839DError>`
- **Wire**: `POST /api/users`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsUsersUserInfo`
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersPost0F04839DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersPost0F04839DRequest` (15):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `username` | `form` | `string` | no |
| `password` | `form` | `string` | no |
| `firstName` | `form` | `string` | no |
| `middleName` | `form` | `string` | no |
| `lastName` | `form` | `string` | no |
| `namePrefix` | `form` | `string` | no |
| `nameSuffix` | `form` | `string` | no |
| `fullName` | `form` | `string` | no |
| `salutation` | `form` | `string` | no |
| `roleName` | `form` | `string` | no |
| `status` | `form` | `StatusActWebApiUsersApi` | no |
| `mustChangePassword` | `form` | `boolean` | no |
| `canChangePassword` | `form` | `boolean` | no |
| `passwordExpires` | `form` | `boolean` | no |
| `permissions` | `form` | `ActWebApiModelsUsersPermission[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusActWebApiUsersApi` | `statusActWebApiUsersApiSchema` | `src/models/status-act-web-api-users-api.ts` |
| `ActWebApiModelsUsersPermission` | `actWebApiModelsUsersPermissionSchema` | `src/models/act-web-api-models-users-permission.ts` |
| `ActWebApiModelsUsersUserInfo` | `actWebApiModelsUsersUserInfoSchema` | `src/models/act-web-api-models-users-user-info.ts` |

### usersPost3Cf6457E

- **Signature**: `usersPost3Cf6457E(request: Users.UsersPost3Cf6457ERequest, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersUserInfo, Users.UsersPost3Cf6457EError>`
- **Wire**: `POST /api/contacts/{id}/users`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsUsersUserInfo`
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersPost3Cf6457EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersPost3Cf6457ERequest` (9):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `username` | `form` | `string` | no |
| `password` | `form` | `string` | no |
| `roleName` | `form` | `string` | no |
| `status` | `form` | `StatusActWebApiUsersApi` | no |
| `mustChangePassword` | `form` | `boolean` | no |
| `canChangePassword` | `form` | `boolean` | no |
| `passwordExpires` | `form` | `boolean` | no |
| `permissions` | `form` | `ActWebApiModelsUsersPermission[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `StatusActWebApiUsersApi` | `statusActWebApiUsersApiSchema` | `src/models/status-act-web-api-users-api.ts` |
| `ActWebApiModelsUsersPermission` | `actWebApiModelsUsersPermissionSchema` | `src/models/act-web-api-models-users-permission.ts` |
| `ActWebApiModelsUsersUserInfo` | `actWebApiModelsUsersUserInfoSchema` | `src/models/act-web-api-models-users-user-info.ts` |

### usersPutAnalyticConfigurationViewDefinitions676A59Fa

- **Signature**: `usersPutAnalyticConfigurationViewDefinitions676A59Fa(request: Users.UsersPutAnalyticConfigurationViewDefinitions676A59FaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Users.UsersPutAnalyticConfigurationViewDefinitions676A59FaError>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `PUT /api/users/analytics/configurations/view-definitions/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersPutAnalyticConfigurationViewDefinitions676A59FaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersPutAnalyticConfigurationViewDefinitions676A59FaRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `userId` | `form` | `string` | no |
| `definition` | `form` | `string` | no |

### usersPutOpportunityPipelineViewSettingsCb26E079

- **Signature**: `usersPutOpportunityPipelineViewSettingsCb26E079(request: Users.UsersPutOpportunityPipelineViewSettingsCb26E079Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Users.UsersPutOpportunityPipelineViewSettingsCb26E079Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `PUT /api/users/analytics/configurations/opportunity-pipeline/{userId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Users.UsersPutOpportunityPipelineViewSettingsCb26E079Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UsersPutOpportunityPipelineViewSettingsCb26E079Request` (3):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `userIdTemplate` | `path` | `userId` | `string` | yes |
| `userId` | `form` | — | `string` | no |
| `settingsDefinition` | `form` | — | `string` | no |

