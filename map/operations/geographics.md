<!-- Generated file — do not edit; regenerated with the SDK. -->

# Geographics — operations

Accessor: `client.geographics` · Source: `src/resources/geographics.ts` · 5 operations · Request and error types: namespace `Geographics`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### geographicsDeletePhoneMask6E1968Fc

- **Signature**: `geographicsDeletePhoneMask6E1968Fc(request: Geographics.GeographicsDeletePhoneMask6E1968FcRequest, options?: RequestOptions): ApiPromise<undefined, Geographics.GeographicsDeletePhoneMask6E1968FcError>`
- **Wire**: `DELETE /api/geographics/phonenumber/masks/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `ActError` with `kind: "api"`, an instance of `Geographics.GeographicsDeletePhoneMask6E1968FcError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Geographics.GeographicsDeletePhoneMask6E1968FcRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### geographicsGetContactGeolocations88Fa78Ba

- **Signature**: `geographicsGetContactGeolocations88Fa78Ba(options?: RequestOptions): ApiPromise<ActWebApiModelsGeographicsContactCountByLocation[], Geographics.GeographicsGetContactGeolocations88Fa78BaError>`
- **Wire**: `GET /api/geographics/contact-geolocation`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsGeographicsContactCountByLocation[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Geographics.GeographicsGetContactGeolocations88Fa78BaError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGeographicsContactCountByLocation` | `actWebApiModelsGeographicsContactCountByLocationSchema` | `src/models/act-web-api-models-geographics-contact-count-by-location.ts` |

### geographicsGetCountries36346831

- **Signature**: `geographicsGetCountries36346831(options?: RequestOptions): ApiPromise<ActWebApiModelsGeographicsCountry[], Geographics.GeographicsGetCountries36346831Error>`
- **Wire**: `GET /api/geographics/phonenumber/countries`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsGeographicsCountry[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Geographics.GeographicsGetCountries36346831Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGeographicsCountry` | `actWebApiModelsGeographicsCountrySchema` | `src/models/act-web-api-models-geographics-country.ts` |

### geographicsGetPhoneFormatsDf3Dde31

- **Signature**: `geographicsGetPhoneFormatsDf3Dde31(request?: Geographics.GeographicsGetPhoneFormatsDf3Dde31Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGeographicsMask[], Geographics.GeographicsGetPhoneFormatsDf3Dde31Error>`
- **Wire**: `GET /api/geographics/phonenumber/masks`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsGeographicsMask[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Geographics.GeographicsGetPhoneFormatsDf3Dde31Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Geographics.GeographicsGetPhoneFormatsDf3Dde31Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `refresh` | `query` | `boolean` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGeographicsMask` | `actWebApiModelsGeographicsMaskSchema` | `src/models/act-web-api-models-geographics-mask.ts` |

### geographicsPutDefaultPhoneMaskB645F864

- **Signature**: `geographicsPutDefaultPhoneMaskB645F864(request: Geographics.GeographicsPutDefaultPhoneMaskB645F864Request, options?: RequestOptions): ApiPromise<ActWebApiModelsGeographicsMask, Geographics.GeographicsPutDefaultPhoneMaskB645F864Error>`
- **Wire**: `PUT /api/geographics/phonenumber/default-masks/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsGeographicsMask`
- **Error**: `ActError` with `kind: "api"`, an instance of `Geographics.GeographicsPutDefaultPhoneMaskB645F864Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Geographics.GeographicsPutDefaultPhoneMaskB645F864Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsGeographicsMask` | `actWebApiModelsGeographicsMaskSchema` | `src/models/act-web-api-models-geographics-mask.ts` |

