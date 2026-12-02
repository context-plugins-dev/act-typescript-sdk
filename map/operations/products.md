<!-- Generated file — do not edit; regenerated with the SDK. -->

# Products — operations

Accessor: `client.products` · Source: `src/resources/products.ts` · 6 operations · Request and error types: namespace `Products`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `act`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### productsDelete8Eb4A086

- **Signature**: `productsDelete8Eb4A086(request: Products.ProductsDelete8Eb4A086Request, options?: RequestOptions): ApiPromise<Record<string, unknown>, Products.ProductsDelete8Eb4A086Error>`
- **Wire**: `DELETE /api/Products/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `ActError` with `kind: "api"`, an instance of `Products.ProductsDelete8Eb4A086Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Products.ProductsDelete8Eb4A086Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

### productsGet00075A29

- **Signature**: `productsGet00075A29(request: Products.ProductsGet00075A29Request, options?: RequestOptions): ApiPromise<ActWebApiModelsProductsProduct, Products.ProductsGet00075A29Error>`
- **Wire**: `GET /api/Products/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsProductsProduct`
- **Error**: `ActError` with `kind: "api"`, an instance of `Products.ProductsGet00075A29Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Products.ProductsGet00075A29Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsProductsProduct` | `actWebApiModelsProductsProductSchema` | `src/models/act-web-api-models-products-product.ts` |

### productsGetC9A89283

- **Signature**: `productsGetC9A89283(options?: RequestOptions): ApiPromise<ActWebApiModelsProductsProduct[], Products.ProductsGetC9A89283Error>`
- **Wire**: `GET /api/Products`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ActWebApiModelsProductsProduct[]` — a bare `application/json` array; the success type *is* the array, not a wrapper model
- **Error**: `ActError` with `kind: "api"`, an instance of `Products.ProductsGetC9A89283Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error401"` [401] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsProductsProduct` | `actWebApiModelsProductsProductSchema` | `src/models/act-web-api-models-products-product.ts` |

### productsPatch779E4Af5

- **Signature**: `productsPatch779E4Af5(request: Products.ProductsPatch779E4Af5Request, options?: RequestOptions): ApiPromise<ActWebApiModelsProductsProduct, Products.ProductsPatch779E4Af5Error>`
- **Wire**: `PATCH /api/Products/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsProductsProduct`
- **Error**: `ActError` with `kind: "api"`, an instance of `Products.ProductsPatch779E4Af5Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Products.ProductsPatch779E4Af5Request` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `cost` | `form` | — | `number` | no |
| `createDate` | `form` | — | `Date` (date-time) | no |
| `editDate` | `form` | — | `Date` (date-time) | no |
| `itemNumber` | `form` | — | `string` | no |
| `price` | `form` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsProductsProduct` | `actWebApiModelsProductsProductSchema` | `src/models/act-web-api-models-products-product.ts` |

### productsPost37Ad3De4

- **Signature**: `productsPost37Ad3De4(request?: Products.ProductsPost37Ad3De4Request, options?: RequestOptions): ApiPromise<ActWebApiModelsProductsProduct, Products.ProductsPost37Ad3De4Error>`
- **Wire**: `POST /api/Products`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsProductsProduct`
- **Error**: `ActError` with `kind: "api"`, an instance of `Products.ProductsPost37Ad3De4Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Products.ProductsPost37Ad3De4Request` (7):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `form` | `string` | no |
| `name` | `form` | `string` | no |
| `cost` | `form` | `number` | no |
| `createDate` | `form` | `Date` (date-time) | no |
| `editDate` | `form` | `Date` (date-time) | no |
| `itemNumber` | `form` | `string` | no |
| `price` | `form` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsProductsProduct` | `actWebApiModelsProductsProductSchema` | `src/models/act-web-api-models-products-product.ts` |

### productsPut90182304

- **Signature**: `productsPut90182304(request: Products.ProductsPut90182304Request, options?: RequestOptions): ApiPromise<ActWebApiModelsProductsProduct, Products.ProductsPut90182304Error>`
- **Wire**: `PUT /api/Products/{id}`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ActWebApiModelsProductsProduct`
- **Error**: `ActError` with `kind: "api"`, an instance of `Products.ProductsPut90182304Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error401"` [401] no body · `"error404"` [404] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Products.ProductsPut90182304Request` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `idTemplate` | `path` | `id` | `string` | yes |
| `id` | `form` | — | `string` | no |
| `name` | `form` | — | `string` | no |
| `cost` | `form` | — | `number` | no |
| `createDate` | `form` | — | `Date` (date-time) | no |
| `editDate` | `form` | — | `Date` (date-time) | no |
| `itemNumber` | `form` | — | `string` | no |
| `price` | `form` | — | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActWebApiModelsProductsProduct` | `actWebApiModelsProductsProductSchema` | `src/models/act-web-api-models-products-product.ts` |

