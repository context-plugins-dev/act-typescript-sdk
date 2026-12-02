<!-- Generated file — do not edit; regenerated with the SDK. -->

# Groups — operations

Accessor: `client.groups` · Source: `src/resources/groups.ts` · 29 operations · Request and error types: namespace `Groups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### groupsDeleteAssociatedGroupsFromContactCfef8Edf

- **Signature**: `groupsDeleteAssociatedGroupsFromContactCfef8Edf(request: Groups.GroupsDeleteAssociatedGroupsFromContactCfef8EdfRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteAssociatedGroupsFromContactCfef8EdfError>`
- **Wire**: `DELETE /api/contacts/{contactId}/associated-groups`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsDeleteAssociatedGroupsFromContactCfef8EdfError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsDeleteAssociatedGroupsFromContactCfef8EdfRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `groups` | `form` | `string[]` | no |

### groupsDeleteAssociatedGroupsFromContactD64A54E1

- **Signature**: `groupsDeleteAssociatedGroupsFromContactD64A54E1(request: Groups.GroupsDeleteAssociatedGroupsFromContactD64A54E1Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteAssociatedGroupsFromContactD64A54E1Error>`
- **Wire**: `DELETE /api/contacts/{contactId}/associated-groups/{groupId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsDeleteAssociatedGroupsFromContactD64A54E1Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsDeleteAssociatedGroupsFromContactD64A54E1Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `groupId` | `path` | `string` | yes |

### groupsDeleteAssociatedGroupsFromOpportunity4A000B6E

- **Signature**: `groupsDeleteAssociatedGroupsFromOpportunity4A000B6E(request: Groups.GroupsDeleteAssociatedGroupsFromOpportunity4A000B6ERequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteAssociatedGroupsFromOpportunity4A000B6EError>`
- **Wire**: `DELETE /api/opportunities/{opportunityId}/associated-groups`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsDeleteAssociatedGroupsFromOpportunity4A000B6EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsDeleteAssociatedGroupsFromOpportunity4A000B6ERequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `groups` | `form` | `string[]` | no |

### groupsDeleteAssociatedGroupsFromOpportunity678469A3

- **Signature**: `groupsDeleteAssociatedGroupsFromOpportunity678469A3(request: Groups.GroupsDeleteAssociatedGroupsFromOpportunity678469A3Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteAssociatedGroupsFromOpportunity678469A3Error>`
- **Wire**: `DELETE /api/opportunities/{opportunityId}/associated-groups/{groupId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsDeleteAssociatedGroupsFromOpportunity678469A3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsDeleteAssociatedGroupsFromOpportunity678469A3Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `groupId` | `path` | `string` | yes |

### groupsDeleteGroup26D17601

- **Signature**: `groupsDeleteGroup26D17601(request: Groups.GroupsDeleteGroup26D17601Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groups.GroupsDeleteGroup26D17601Error>`
- **Wire**: `DELETE /api/groups/{groupId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsDeleteGroup26D17601Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsDeleteGroup26D17601Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |

### groupsGetAssociatedGroupsFromContact584D5498

- **Signature**: `groupsGetAssociatedGroupsFromContact584D5498(request: Groups.GroupsGetAssociatedGroupsFromContact584D5498Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetAssociatedGroupsFromContact584D5498Error>`
- **Wire**: `GET /api/contacts/{contactId}/associated-groups`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsGroupsGroup[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetAssociatedGroupsFromContact584D5498Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsGetAssociatedGroupsFromContact584D5498Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

### groupsGetAssociatedGroupsFromCustomEntity2B27D8F3

- **Signature**: `groupsGetAssociatedGroupsFromCustomEntity2B27D8F3(request: Groups.GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Error>`
- **Wire**: `GET /api/{entityName}/{id}/associated-groups`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsGroupsGroup[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsGetAssociatedGroupsFromCustomEntity2B27D8F3Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `entityName` | `path` | `string` | yes |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

### groupsGetAssociatedGroupsFromGroup163D567E

- **Signature**: `groupsGetAssociatedGroupsFromGroup163D567E(request: Groups.GroupsGetAssociatedGroupsFromGroup163D567ERequest, options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetAssociatedGroupsFromGroup163D567EError>`
- **Wire**: `GET /api/groups/{groupId}/associated-groups`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsGroupsGroup[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetAssociatedGroupsFromGroup163D567EError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsGetAssociatedGroupsFromGroup163D567ERequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

### groupsGetAssociatedGroupsFromOpportunityB7851Ae9

- **Signature**: `groupsGetAssociatedGroupsFromOpportunityB7851Ae9(request: Groups.GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Error>`
- **Wire**: `GET /api/opportunities/{opportunityId}/associated-groups`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsGroupsGroup[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsGetAssociatedGroupsFromOpportunityB7851Ae9Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

### groupsGetDynamicListCriteriaMetadata5F31C879

- **Signature**: `groupsGetDynamicListCriteriaMetadata5F31C879(options?: RequestOptions): ApiPromise<ActWebApiModelsListsDynamicListMetadata[], Groups.GroupsGetDynamicListCriteriaMetadata5F31C879Error>`
- **Wire**: `GET /api/dynamic-list/metadata`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsListsDynamicListMetadata[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetDynamicListCriteriaMetadata5F31C879Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsListsDynamicListMetadata` | `actWebApiModelsListsDynamicListMetadataSchema` | `src/models/act-web-api-models-lists-dynamic-list-metadata.ts` |

### groupsGetDynamicListCriteriaOperators199Db107

- **Signature**: `groupsGetDynamicListCriteriaOperators199Db107(options?: RequestOptions): ApiPromise<Record<string, unknown>[], Groups.GroupsGetDynamicListCriteriaOperators199Db107Error>`
- **Wire**: `GET /api/dynamic-list/operators`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Record<string, unknown>[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetDynamicListCriteriaOperators199Db107Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

### groupsGetDynamicListCriteria02B7B98D

- **Signature**: `groupsGetDynamicListCriteria02B7B98D(request: Groups.GroupsGetDynamicListCriteria02B7B98DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsListsCriteria[], Groups.GroupsGetDynamicListCriteria02B7B98DError>`
- **Wire**: `GET /api/lists/{listId}/dynamic-criteria`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsListsCriteria[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetDynamicListCriteria02B7B98DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsGetDynamicListCriteria02B7B98DRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `listId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsListsCriteria` | `actWebApiModelsListsCriteriaSchema` | `src/models/act-web-api-models-lists-criteria.ts` |

### groupsGetGroupAccessLevel907B2362

- **Signature**: `groupsGetGroupAccessLevel907B2362(request: Groups.GroupsGetGroupAccessLevel907B2362Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Groups.GroupsGetGroupAccessLevel907B2362Error>`
- **Wire**: `GET /api/groups/{groupId}/access`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetGroupAccessLevel907B2362Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsGetGroupAccessLevel907B2362Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsAccessLevel` | `actWebApiModelsContactsAccessLevelSchema` | `src/models/act-web-api-models-contacts-access-level.ts` |

### groupsGetGroups99Bf0A48

- **Signature**: `groupsGetGroups99Bf0A48(request: Groups.GroupsGetGroups99Bf0A48Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup, Groups.GroupsGetGroups99Bf0A48Error>`
- **Wire**: `GET /api/groups/{groupId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsGroupsGroup`
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetGroups99Bf0A48Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsGetGroups99Bf0A48Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

### groupsGetGroupsDd9B20F4

- **Signature**: `groupsGetGroupsDd9B20F4(options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsGetGroupsDd9B20F4Error>`
- **Wire**: `GET /api/groups`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsGroupsGroup[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsGetGroupsDd9B20F4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

### groupsPatchGroupF19E7730

- **Signature**: `groupsPatchGroupF19E7730(request: Groups.GroupsPatchGroupF19E7730Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup, Groups.GroupsPatchGroupF19E7730Error>`
- **Wire**: `PATCH /api/groups/{groupId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsGroupsGroup`
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPatchGroupF19E7730Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPatchGroupF19E7730Request` (18):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | — | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `description` | `form` | — | `string` | no |
| `contacts` | `form` | — | `number` | no |
| `parentId` | `form` | `parentID` | `string` | no |
| `hasSubgroups` | `form` | — | `boolean` | no |
| `hierarchyLevel` | `form` | — | `number` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `address` | `form` | — | `ActWebApiModelsAddress1ActWebApiGroupsApi` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `customFields` | `form` | — | `Record<string, unknown>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAddress1ActWebApiGroupsApi` | `actWebApiModelsAddress1ActWebApiGroupsApiSchema` | `src/models/act-web-api-models-address1-act-web-api-groups-api.ts` |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

### groupsPostDynamicListCriteriaCompanyPreview192Bfb76

- **Signature**: `groupsPostDynamicListCriteriaCompanyPreview192Bfb76(request?: Groups.GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Request, options?: RequestOptions): ApiPromise<ActWebApiModelsCompaniesCompanyActWebApiGroupsApi[], Groups.GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Error>`
- **Wire**: `POST /api/dynamic-list/company-preview`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsCompaniesCompanyActWebApiGroupsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPostDynamicListCriteriaCompanyPreview192Bfb76Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `includePrivate` | `query` | `boolean` | no |
| `dateFormat` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsCompaniesCompanyActWebApiGroupsApi` | `actWebApiModelsCompaniesCompanyActWebApiGroupsApiSchema` | `src/models/act-web-api-models-companies-company-act-web-api-groups-api.ts` |

### groupsPostDynamicListCriteriaContactPreview04388Db5

- **Signature**: `groupsPostDynamicListCriteriaContactPreview04388Db5(request?: Groups.GroupsPostDynamicListCriteriaContactPreview04388Db5Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiGroupsApi[], Groups.GroupsPostDynamicListCriteriaContactPreview04388Db5Error>`
- **Wire**: `POST /api/dynamic-list/contact-preview`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiGroupsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPostDynamicListCriteriaContactPreview04388Db5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPostDynamicListCriteriaContactPreview04388Db5Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `includePrivate` | `query` | `boolean` | no |
| `includeUsers` | `query` | `boolean` | no |
| `dateFormat` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiGroupsApi` | `actWebApiModelsContactsContactActWebApiGroupsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-groups-api.ts` |

### groupsPostDynamicListCriteriaGroupPreviewC2843Be4

- **Signature**: `groupsPostDynamicListCriteriaGroupPreviewC2843Be4(request?: Groups.GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup[], Groups.GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Error>`
- **Wire**: `POST /api/dynamic-list/group-preview`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsGroupsGroup[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPostDynamicListCriteriaGroupPreviewC2843Be4Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `includePrivate` | `query` | `boolean` | no |
| `dateFormat` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

### groupsPostDynamicListCriteriaOpportunityPreview29303F6D

- **Signature**: `groupsPostDynamicListCriteriaOpportunityPreview29303F6D(request?: Groups.GroupsPostDynamicListCriteriaOpportunityPreview29303F6DRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsOpportunitiesOpportunity[], Groups.GroupsPostDynamicListCriteriaOpportunityPreview29303F6DError>`
- **Wire**: `POST /api/dynamic-list/opportunity-preview`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsOpportunitiesOpportunity[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPostDynamicListCriteriaOpportunityPreview29303F6DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPostDynamicListCriteriaOpportunityPreview29303F6DRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `includePrivate` | `query` | `boolean` | no |
| `dateFormat` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsOpportunitiesOpportunity` | `actWebApiModelsOpportunitiesOpportunitySchema` | `src/models/act-web-api-models-opportunities-opportunity.ts` |

### groupsPostDynamicListCriteriaPreviewC5992D65

- **Signature**: `groupsPostDynamicListCriteriaPreviewC5992D65(request?: Groups.GroupsPostDynamicListCriteriaPreviewC5992D65Request, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiGroupsApi[], Groups.GroupsPostDynamicListCriteriaPreviewC5992D65Error>`
- **Wire**: `POST /api/dynamic-list/preview`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiGroupsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPostDynamicListCriteriaPreviewC5992D65Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPostDynamicListCriteriaPreviewC5992D65Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `includePrivate` | `query` | `boolean` | no |
| `includeUsers` | `query` | `boolean` | no |
| `dateFormat` | `query` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiGroupsApi` | `actWebApiModelsContactsContactActWebApiGroupsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-groups-api.ts` |

### groupsPostGroup22C1Ba27

- **Signature**: `groupsPostGroup22C1Ba27(request?: Groups.GroupsPostGroup22C1Ba27Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup, Groups.GroupsPostGroup22C1Ba27Error>`
- **Wire**: `POST /api/groups`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsGroupsGroup`
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPostGroup22C1Ba27Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPostGroup22C1Ba27Request` (17):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `description` | `form` | — | `string` | no |
| `contacts` | `form` | — | `number` | no |
| `parentId` | `form` | `parentID` | `string` | no |
| `hasSubgroups` | `form` | — | `boolean` | no |
| `hierarchyLevel` | `form` | — | `number` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `address` | `form` | — | `ActWebApiModelsAddress1ActWebApiGroupsApi` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `customFields` | `form` | — | `Record<string, unknown>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAddress1ActWebApiGroupsApi` | `actWebApiModelsAddress1ActWebApiGroupsApiSchema` | `src/models/act-web-api-models-address1-act-web-api-groups-api.ts` |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

### groupsPutAssociatedGroupsToContactA219Addd

- **Signature**: `groupsPutAssociatedGroupsToContactA219Addd(request: Groups.GroupsPutAssociatedGroupsToContactA219AdddRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiGroupsApi[], Groups.GroupsPutAssociatedGroupsToContactA219AdddError>`
- **Wire**: `PUT /api/contacts/{contactId}/associated-groups`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiGroupsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPutAssociatedGroupsToContactA219AdddError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPutAssociatedGroupsToContactA219AdddRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `groups` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiGroupsApi` | `actWebApiModelsContactsContactActWebApiGroupsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-groups-api.ts` |

### groupsPutAssociatedGroupsToContactF74551Da

- **Signature**: `groupsPutAssociatedGroupsToContactF74551Da(request: Groups.GroupsPutAssociatedGroupsToContactF74551DaRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiGroupsApi[], Groups.GroupsPutAssociatedGroupsToContactF74551DaError>`
- **Wire**: `PUT /api/contacts/{contactId}/associated-groups/{groupId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiGroupsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPutAssociatedGroupsToContactF74551DaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPutAssociatedGroupsToContactF74551DaRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `contactId` | `path` | `string` | yes |
| `groupId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiGroupsApi` | `actWebApiModelsContactsContactActWebApiGroupsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-groups-api.ts` |

### groupsPutAssociatedGroupsToOpportunity4Ad8Aa6A

- **Signature**: `groupsPutAssociatedGroupsToOpportunity4Ad8Aa6A(request: Groups.GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6ARequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiGroupsApi[], Groups.GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6AError>`
- **Wire**: `PUT /api/opportunities/{opportunityId}/associated-groups/{groupId}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiGroupsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6AError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPutAssociatedGroupsToOpportunity4Ad8Aa6ARequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `groupId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiGroupsApi` | `actWebApiModelsContactsContactActWebApiGroupsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-groups-api.ts` |

### groupsPutAssociatedGroupsToOpportunity7Bca2Fde

- **Signature**: `groupsPutAssociatedGroupsToOpportunity7Bca2Fde(request: Groups.GroupsPutAssociatedGroupsToOpportunity7Bca2FdeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsContactActWebApiGroupsApi[], Groups.GroupsPutAssociatedGroupsToOpportunity7Bca2FdeError>`
- **Wire**: `PUT /api/opportunities/{opportunityId}/associated-groups`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsContactActWebApiGroupsApi[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPutAssociatedGroupsToOpportunity7Bca2FdeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPutAssociatedGroupsToOpportunity7Bca2FdeRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `opportunityId` | `path` | `string` | yes |
| `groups` | `form` | `string[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsContactsContactActWebApiGroupsApi` | `actWebApiModelsContactsContactActWebApiGroupsApiSchema` | `src/models/act-web-api-models-contacts-contact-act-web-api-groups-api.ts` |

### groupsPutDynamicListCriteria1D93Bfeb

- **Signature**: `groupsPutDynamicListCriteria1D93Bfeb(request: Groups.GroupsPutDynamicListCriteria1D93BfebRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsListsCriteria[], Groups.GroupsPutDynamicListCriteria1D93BfebError>`
- **Wire**: `PUT /api/lists/{listId}/dynamic-criteria`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field, a bare top-level JSON array
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsListsCriteria[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPutDynamicListCriteria1D93BfebError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPutDynamicListCriteria1D93BfebRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `listId` | `path` | `string` | yes |
| `dateFormat` | `query` | `string` | no |
| `body` | `body` | `ActWebApiModelsListsCriteria[]` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsListsCriteria` | `actWebApiModelsListsCriteriaSchema` | `src/models/act-web-api-models-lists-criteria.ts` |

### groupsPutGroupAccessors2D0Dd7Fe

- **Signature**: `groupsPutGroupAccessors2D0Dd7Fe(request: Groups.GroupsPutGroupAccessors2D0Dd7FeRequest, options?: RequestOptions): ApiPromise<ActWebApiModelsContactsAccessLevel, Groups.GroupsPutGroupAccessors2D0Dd7FeError>`
- **Wire**: `PUT /api/groups/{groupId}/access`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsContactsAccessLevel`
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPutGroupAccessors2D0Dd7FeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPutGroupAccessors2D0Dd7FeRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `groupId` | `path` | `string` | yes |
| `type` | `form` | `Type` | no |
| `accessors` | `form` | `ActWebApiModelsUsersAccessor[]` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Type` | `typeSchema` | `src/models/type.ts` |
| `ActWebApiModelsUsersAccessor` | `actWebApiModelsUsersAccessorSchema` | `src/models/act-web-api-models-users-accessor.ts` |
| `ActWebApiModelsContactsAccessLevel` | `actWebApiModelsContactsAccessLevelSchema` | `src/models/act-web-api-models-contacts-access-level.ts` |

### groupsPutGroupFeb23D37

- **Signature**: `groupsPutGroupFeb23D37(request: Groups.GroupsPutGroupFeb23D37Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGroupsGroup, Groups.GroupsPutGroupFeb23D37Error>`
- **Wire**: `PUT /api/groups/{groupId}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsGroupsGroup`
- **Error**: `ActError` with `kind: "api"`, an instance of `Groups.GroupsPutGroupFeb23D37Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.GroupsPutGroupFeb23D37Request` (18):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `groupId` | `path` | — | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `description` | `form` | — | `string` | no |
| `contacts` | `form` | — | `number` | no |
| `parentId` | `form` | `parentID` | `string` | no |
| `hasSubgroups` | `form` | — | `boolean` | no |
| `hierarchyLevel` | `form` | — | `number` | no |
| `isPrivate` | `form` | — | `boolean` | no |
| `acl` | `form` | — | `string` | no |
| `importDate` | `form` | — | `Date` (date-time) | no |
| `address` | `form` | — | `ActWebApiModelsAddress1ActWebApiGroupsApi` | no |
| `recordManagerId` | `form` | `recordManagerID` | `string` | no |
| `customFields` | `form` | — | `Record<string, unknown>` | no |
| `created` | `form` | — | `Date` (date-time) | no |
| `edited` | `form` | — | `Date` (date-time) | no |
| `editedBy` | `form` | — | `string` | no |
| `recordManager` | `form` | — | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsAddress1ActWebApiGroupsApi` | `actWebApiModelsAddress1ActWebApiGroupsApiSchema` | `src/models/act-web-api-models-address1-act-web-api-groups-api.ts` |
| `ActWebApiModelsGroupsGroup` | `actWebApiModelsGroupsGroupSchema` | `src/models/act-web-api-models-groups-group.ts` |

