<!-- Generated file — do not edit; regenerated with the SDK. -->

# System — operations

Accessor: `client.system` · Source: `src/resources/system.ts` · 5 operations · Request and error types: namespace `System`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### systemGetMultilanguageCurrencies56F2B4Ed

- **Signature**: `systemGetMultilanguageCurrencies56F2B4Ed(options?: RequestOptions): ApiPromise<ActWebApiModelsDatabaseCurrency[], System.SystemGetMultilanguageCurrencies56F2B4EdError>`
- **Wire**: `GET /api/multilanguage/currencies`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsDatabaseCurrency[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `System.SystemGetMultilanguageCurrencies56F2B4EdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsDatabaseCurrency` | `actWebApiModelsDatabaseCurrencySchema` | `src/models/act-web-api-models-database-currency.ts` |

### systemGetMultilanguageCurrencyDeprecatedF1F71F04

- **Signature**: `systemGetMultilanguageCurrencyDeprecatedF1F71F04(options?: RequestOptions): ApiPromise<ActWebApiModelsDatabaseCurrency, System.SystemGetMultilanguageCurrencyDeprecatedF1F71F04Error>`
- **Deprecated**: the method carries `@deprecated`, so an IDE strikes the call site through; it still works
- **Wire**: `GET /api/multilanguage/currency`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsDatabaseCurrency`
- **Error**: `ActError` with `kind: "api"`, an instance of `System.SystemGetMultilanguageCurrencyDeprecatedF1F71F04Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsDatabaseCurrency` | `actWebApiModelsDatabaseCurrencySchema` | `src/models/act-web-api-models-database-currency.ts` |

### systemGetMultilanguageCurrency403C990D

- **Signature**: `systemGetMultilanguageCurrency403C990D(options?: RequestOptions): ApiPromise<ActWebApiModelsDatabaseCurrency, System.SystemGetMultilanguageCurrency403C990DError>`
- **Wire**: `GET /api/multilanguage/currencies/current`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsDatabaseCurrency`
- **Error**: `ActError` with `kind: "api"`, an instance of `System.SystemGetMultilanguageCurrency403C990DError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsDatabaseCurrency` | `actWebApiModelsDatabaseCurrencySchema` | `src/models/act-web-api-models-database-currency.ts` |

### systemGetSerialNumberD9Ef7725

- **Signature**: `systemGetSerialNumberD9Ef7725(options?: RequestOptions): ApiPromise<ActWebApiModelsUtilitiesLicenseInfo, System.SystemGetSerialNumberD9Ef7725Error>`
- **Wire**: `GET /api/registration`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUtilitiesLicenseInfo`
- **Error**: `ActError` with `kind: "api"`, an instance of `System.SystemGetSerialNumberD9Ef7725Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUtilitiesLicenseInfo` | `actWebApiModelsUtilitiesLicenseInfoSchema` | `src/models/act-web-api-models-utilities-license-info.ts` |

### systemGetVersion2833248C

- **Signature**: `systemGetVersion2833248C(options?: RequestOptions): ApiPromise<ActWebApiModelsUtilitiesSystemInfo, System.SystemGetVersion2833248CError>`
- **Wire**: `GET /api/system`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsUtilitiesSystemInfo`
- **Error**: `ActError` with `kind: "api"`, an instance of `System.SystemGetVersion2833248CError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsUtilitiesSystemInfo` | `actWebApiModelsUtilitiesSystemInfoSchema` | `src/models/act-web-api-models-utilities-system-info.ts` |

