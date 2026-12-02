<!-- Generated file — do not edit; regenerated with the SDK. -->

# Teams — operations

Accessor: `client.teams` · Source: `src/resources/teams.ts` · 7 operations · Request and error types: namespace `Teams`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### teamsDelete271736Ca

- **Signature**: `teamsDelete271736Ca(request: Teams.TeamsDelete271736CaRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Teams.TeamsDelete271736CaError>`
- **Wire**: `DELETE /api/teams/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Teams.TeamsDelete271736CaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Teams.TeamsDelete271736CaRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### teamsGetTeamRoster7201F6F3

- **Signature**: `teamsGetTeamRoster7201F6F3(request: Teams.TeamsGetTeamRoster7201F6F3Request, options?: RequestOptions): ApiPromise<ActWebApiModelsUsersUserInfo[], Teams.TeamsGetTeamRoster7201F6F3Error>`
- **Wire**: `GET /api/teams/{teamNameOrId}/roster`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUsersUserInfo[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Teams.TeamsGetTeamRoster7201F6F3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Teams.TeamsGetTeamRoster7201F6F3Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `teamNameOrId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersUserInfo` | `actWebApiModelsUsersUserInfoSchema` | `src/models/act-web-api-models-users-user-info.ts` |

### teamsGet0D2F7Cc7

- **Signature**: `teamsGet0D2F7Cc7(request: Teams.TeamsGet0D2F7Cc7Request, options?: RequestOptions): ApiPromise<ActWebApiModelsTeamsTeam, Teams.TeamsGet0D2F7Cc7Error>`
- **Wire**: `GET /api/teams/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsTeamsTeam`
- **Error**: `ActError` with `kind: "api"`, an instance of `Teams.TeamsGet0D2F7Cc7Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Teams.TeamsGet0D2F7Cc7Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTeamsTeam` | `actWebApiModelsTeamsTeamSchema` | `src/models/act-web-api-models-teams-team.ts` |

### teamsGet97F70E6A

- **Signature**: `teamsGet97F70E6A(options?: RequestOptions): ApiPromise<ActWebApiModelsTeamsTeam[], Teams.TeamsGet97F70E6AError>`
- **Wire**: `GET /api/teams`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsTeamsTeam[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Teams.TeamsGet97F70E6AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsTeamsTeam` | `actWebApiModelsTeamsTeamSchema` | `src/models/act-web-api-models-teams-team.ts` |

### teamsPatch90233207

- **Signature**: `teamsPatch90233207(request: Teams.TeamsPatch90233207Request, options?: RequestOptions): ApiPromise<ActWebApiModelsTeamsTeam, Teams.TeamsPatch90233207Error>`
- **Wire**: `PATCH /api/teams/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsTeamsTeam`
- **Error**: `ActError` with `kind: "api"`, an instance of `Teams.TeamsPatch90233207Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Teams.TeamsPatch90233207Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `description` | `form` | — | `string` | no |
| `roster` | `form` | — | `ActWebApiModelsUsersUserInfo[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersUserInfo` | `actWebApiModelsUsersUserInfoSchema` | `src/models/act-web-api-models-users-user-info.ts` |
| `ActWebApiModelsTeamsTeam` | `actWebApiModelsTeamsTeamSchema` | `src/models/act-web-api-models-teams-team.ts` |

### teamsPost80B0D373

- **Signature**: `teamsPost80B0D373(request?: Teams.TeamsPost80B0D373Request, options?: RequestOptions): ApiPromise<ActWebApiModelsTeamsTeam, Teams.TeamsPost80B0D373Error>`
- **Wire**: `POST /api/teams`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsTeamsTeam`
- **Error**: `ActError` with `kind: "api"`, an instance of `Teams.TeamsPost80B0D373Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Teams.TeamsPost80B0D373Request` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `form` | `string` | no |
| `name` | `form` | `string` | no |
| `description` | `form` | `string` | no |
| `roster` | `form` | `ActWebApiModelsUsersUserInfo[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersUserInfo` | `actWebApiModelsUsersUserInfoSchema` | `src/models/act-web-api-models-users-user-info.ts` |
| `ActWebApiModelsTeamsTeam` | `actWebApiModelsTeamsTeamSchema` | `src/models/act-web-api-models-teams-team.ts` |

### teamsPutDe1E6972

- **Signature**: `teamsPutDe1E6972(request: Teams.TeamsPutDe1E6972Request, options?: RequestOptions): ApiPromise<ActWebApiModelsTeamsTeam, Teams.TeamsPutDe1E6972Error>`
- **Wire**: `PUT /api/teams/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsTeamsTeam`
- **Error**: `ActError` with `kind: "api"`, an instance of `Teams.TeamsPutDe1E6972Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Teams.TeamsPutDe1E6972Request` (5):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `description` | `form` | — | `string` | no |
| `roster` | `form` | — | `ActWebApiModelsUsersUserInfo[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUsersUserInfo` | `actWebApiModelsUsersUserInfoSchema` | `src/models/act-web-api-models-users-user-info.ts` |
| `ActWebApiModelsTeamsTeam` | `actWebApiModelsTeamsTeamSchema` | `src/models/act-web-api-models-teams-team.ts` |

