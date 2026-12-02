<!-- Generated file — do not edit; regenerated with the SDK. -->

# SDK map — Act (TypeScript)

> A generated table of contents for this SDK. Consult this map and its sub-pages to learn signatures, request-field placement, error types and server wiring **by lookup**. Model shapes and enum values are *not* duplicated here — the map names the file declaring each type and the schema value exported beside it; read the shape there. The compiler is the backstop: a wrong name fails to build.

|  |  |
| --- | --- |
| SDK display name | Act |
| Package | `act` |
| Package version | `1.0.0` |
| API spec version | `v1` |
| Import specifier | `act` — the package root is the **only** entry. Deep imports (`act/models/...`) do not resolve; the `exports` map exposes `.` and `./package.json` and nothing else |
| Module format | dual ESM + CommonJS, as folder dialects (`dist/esm`, `dist/commonjs`), each with its own `package.json` marker. No `.mjs`, `.cjs`, `.d.mts` or `.d.cts` files exist |
| Node floor | `>=20.3` (`engines.node`) |
| TypeScript floor | a resolver that reads `exports` (4.7+), plus whatever the pinned `zod` requires — `zod@4` needs 5.5 or later. The public `.d.ts` chain reaches `zod/v4-mini`, so this is a real constraint rather than a build-tool version |
| Runtime dependency | `zod` (`^4.1.0`), imported as `zod/v4-mini`. The only runtime dependency |
| Generator | APIMatic |

Staleness check: the API spec version above changes when the SDK is regenerated from a new spec. If a lookup here fails to compile, trust the compiler and re-read the source file named in the row.

All `Source` paths on this map and its sub-pages are relative to the **SDK root** — the directory holding this file and `package.json` — never to the page that carries them: a page two directories deep writes exactly what a page at the root would. The package ships its `src/` tree, so the same paths resolve inside `node_modules/act/` too. An import specifier ending `.js` inside that source is the NodeNext spelling of the sibling `.ts` file.

---

## Getting a client

```ts
import { ActClient } from "act";

const client = new ActClient({});
```

The only constructor is `new ActClient(options: ClientOptions = {})`, so `new ActClient()` is the minimum. Resources are memoized lazy getters on the client — `client.activitySeries`, `client.analytics`, `client.calendar`, `client.companies`, `client.configurations`, `client.contacts`, `client.cors`, `client.customEntities`, `client.database`, `client.documentTypes`, `client.documents`, `client.geographics`, `client.groups`, `client.history`, `client.historyTypes`, `client.import`, `client.marketingAutomations`, `client.metadataInfo`, `client.notes`, `client.opportunities`, `client.preferences`, `client.products`, `client.secondaryContacts`, `client.supplementalFiles`, `client.syncData`, `client.system`, `client.taskTypes`, `client.tasks`, `client.teams`, `client.users`, `client.webhooks` — and their classes are exported only for their merged namespaces and for `instanceof`; their constructors take engine internals that are not exported, so reach a resource only through its getter.

All `ClientOptions` fields (source: `src/client-options.ts`; every field is `readonly`):

| Field | Type | Default |
| --- | --- | --- |
| `serverOptions` | the server's base-URL and template-variable overrides | `{}` — the resolver merges the declared defaults in |
| `retry` | `RetryOptions` | the `RetryOptions` defaults below |
| `logging` | `LoggingOptions` | off — the `LoggingOptions` defaults below |
| `hooks` | `HookOptions` | none — the `HookOptions` types below |
| `fetch` | `FetchLike \| undefined` | the global `fetch`, resolved by the transport |

When no `fetch` is reachable the **constructor** throws `ConfigurationError`, not the first call.

`RetryOptions` fields (source: `src/core/retry.ts`; exported from `act` as a type). Every field is optional, so pass only the fields you change — each one left out takes its default:

| Field | Type | Default |
| --- | --- | --- |
| `timeout` | `number` (ms) | `60_000` |
| `statusCodesToRetry` | `readonly number[]` | `[408, 429, 500, 502, 503, 504]` |
| `httpMethodsToRetry` | `readonly HttpMethod[]` | `["GET", "HEAD", "PUT", "OPTIONS"]` |
| `maxRetries` | `number` | `3` |
| `delay` | `number` (ms) | `1000` |
| `backoffFactor` | `number` | `2` |
| `useExponentialBackoff` | `boolean` | `true` |
| `maxJitter` | `number` (a fraction, `0` to `1`) | `0.25` |
| `onRetry` | `((attempt: RetryAttempt) => void) \| undefined` | unset |

`retry: { maxRetries: 0 }` turns retries off.

A call may override three of these through `RequestOptions.retry`, typed `RequestRetryOptions`: `maxRetries`, `timeout` and `statusCodesToRetry`.

Retry types named by the fields above — public members with their **declared types**, verbatim from source; every member is `readonly`, and both are exported as types:

| Type | Public members | Source |
| --- | --- | --- |
| `RetryAttempt` — the `onRetry` callback argument | `attemptNumber: number` · `delay: number` · `reason: RetryReason` | `src/core/retry.ts` |
| `RetryReason` — narrow on `kind` | `{ kind: "status"; status: number; headers: Headers }` or `{ kind: "fault"; error: ConnectionError \| TimeoutError }`, the two retryable leaves of `ActError` | `src/core/retry.ts` |

`LoggingOptions` fields (source: `src/core/logging.ts`; exported from `act` as a type). Every field is optional, so pass only the fields you change — each one left out takes its default:

| Field | Type | Default |
| --- | --- | --- |
| `logger` | `Logger` | `console` |
| `level` | `LogLevel` — `"off" \| "error" \| "warn" \| "info" \| "debug"` | `"off"`; `"debug"` when `logger` is set |
| `logRequestHeaders` | `boolean` | `false` |
| `logResponseHeaders` | `boolean` | `false` |
| `logRequestBody` | `boolean` | `false` |
| `bodySizeLimit` | `number` (bytes of UTF-8) | `32_768` |
| `loggableContentTypes` | `readonly string[]` | `["application/json", "application/x-www-form-urlencoded"]` |
| `redactedHeaders` | `readonly string[]` | `[]` |
| `unmaskHeaders` | `readonly string[]` | `[]` |
| `redactedKeys` | `readonly string[]` | `["sig", "signature", "access_token", "apikey", "api_key", "client_secret", "password", "refresh_token", "code", "assertion", "client_assertion"]` |
| `redactionPlaceholder` | `string` | `"***"` |

A call may override one of these through `RequestOptions.logging`, typed `RequestLoggingOptions`: `level`.

Logging types named by the fields above — their **declared types**, verbatim from source; both are exported as types:

| Type | Public members | Source |
| --- | --- | --- |
| `Logger` — the `logger` field | `error(message: string, details: LogDetails): void` · `warn(message: string, details: LogDetails): void` · `info(message: string, details: LogDetails): void` · `debug(message: string, details: LogDetails): void` | `src/core/logging.ts` |
| `LogDetails` — narrow on `event` | `HttpRequestDetails \| RequestHeadersDetails \| RequestBodyDetails \| HttpResponseDetails \| ResponseHeadersDetails \| HttpRetryingDetails \| HttpFailedDetails`, each exported as a type | `src/core/logging.ts` |

**Hooks.** `ClientOptions.hooks` and `RequestOptions.hooks` each take a `HookOptions`: a `beforeRequest` list and an `afterResponse` list of plain functions (source: `src/core/hooks.ts`). Each `beforeRequest` hook is handed the attempt's `Request`, a `HookContext` and the call's signal once the credential is applied, before the request is logged and sent; set a header on it with `request.headers.set(…)` and return nothing, or return a `Request` to send in its place, built from the one handed in (`new Request(request, { … })`) so it keeps the call's signal. Each `afterResponse` hook is handed the `Response` once its headers arrive, before the retry decision; return nothing to keep it, or return a `Response` to put in its place: the retry decision and the decoder read the returned one, and a hook that returns a different response owns the one it was handed, so it reads it, builds on its body or cancels it. To read the body and keep the response, read `response.clone()`: nothing checks that a hook left the body unread, and one that uses it up without returning another response leaves the client nothing to decode, so the call fails with a `DecodeError`. Reading a clone waits for the whole body, so read only the status and headers of an event stream or a download: a hook that reads either one's clone holds the stream back until it ends and buffers the download whole. The client's hooks run first, then the call's, list by list, each hook handed what the one before it left, and a call's hooks never replace the client's. A hook may return a promise, which is awaited outside `retry.timeout`. Hooks run on every attempt. A hook that throws ends the call with what it threw, unretried. The client's lists are not read when the client is built: each call reads them as it starts. The values are not checked at runtime: one the types rule out, a list that is not iterable or an entry that is not a function, is the platform's `TypeError` from the call. A returned request changes what is sent, not the URL the log lines and the call's errors name.

| Type | Members | Source |
| --- | --- | --- |
| `HookOptions` | `beforeRequest?: readonly BeforeRequestHook[] \| undefined` · `afterResponse?: readonly AfterResponseHook[] \| undefined` | `src/core/hooks.ts` |
| `BeforeRequestHook` | `(request: Request, context: HookContext, signal: AbortSignal) => Request \| void \| Promise<Request \| void>` | `src/core/hooks.ts` |
| `AfterResponseHook` | `(response: Response, context: HookContext, signal: AbortSignal) => Response \| void \| Promise<Response \| void>` | `src/core/hooks.ts` |
| `HookContext` | `method: HttpMethod` · `uri: string` · `options: Omit<RequestOptions, "signal"> \| undefined` | `src/core/hooks.ts` |

All four are exported as types. `uri` is the URL the call dials without its query, the same `uri` its errors carry; a hook's third argument is the call's `signal`, or one that never aborts when the call passed none, and `options` is the call's `RequestOptions`, typed without that `signal`.

**`ClientOptions.fetch` replaces the transport** — a proxy, a custom agent and a mock go here; a header or a metric belongs in a hook. There is no middleware chain. The SDK calls a replacement with one argument, the `Request` of the attempt, and no `init`. A replacement **must forward that `Request`, or its `signal`,** to whatever actually performs the request. Drop the signal and both the per-call signal and `retry.timeout` go inert — the call neither aborts nor times out. To add a header, copy the `Request` with `new Request(request)` and set it on the copy's `headers`: passing `{ headers }` to the copy replaces every header the SDK set rather than adding to them. A replacement may reject with an error of its own when that signal aborts: a timeout is still a `TimeoutError` that is retried, and an abort of `RequestOptions.signal` still rejects with the caller's own `reason`.

**Cancellation.** The `signal` on `RequestOptions` is the per-request cancellation surface. Aborting rejects with the signal's **own `reason`** — whatever you passed to `abort()`, or the platform `DOMException` a bare `abort()` supplies — unwrapped, so it is **not** an `ActError` and a `catch` that tests the family must rethrow it. An already-aborted signal rejects immediately. The `retry.timeout` that bounded the attempt is the SDK's own and does stay in the family, as `err.kind === "timeout"`. It starts once the credential is in hand and covers the request up to its response headers — not obtaining the credential and not reading the body, which only the signal bounds, so a body that stalls after its headers holds a call with no signal until the transport gives up.

The entire per-request surface is the optional second argument of every operation:

| Type | Members | Source |
| --- | --- | --- |
| `RequestOptions` | `signal?: AbortSignal \| undefined` · `retry?: RequestRetryOptions` · `logging?: RequestLoggingOptions` · `hooks?: HookOptions` | `src/core/api-request.ts` |
| `RequestRetryOptions` — `Pick<RetryOptions, "maxRetries" \| "timeout" \| "statusCodesToRetry">` | `maxRetries?: number` · `timeout?: number` · `statusCodesToRetry?: readonly number[]` | `src/core/retry.ts` |
| `RequestLoggingOptions` — `Pick<LoggingOptions, "level">` | `level?: LogLevel` | `src/core/logging.ts` |

**A per-call `retry` is merged field by field over the client's resolved policy**, so `{ retry: { maxRetries: 0 } }` changes that one field for that one call and leaves every other call alone.

**Not on this SDK.** These are absent by design, not undocumented. This table ships with `src/core/` and is versioned with it.

| You might reach for | Reality |
| --- | --- |
| middleware, interceptors, `onError` | none. `hooks` gives `beforeRequest` and `afterResponse`, above; nothing wraps the call, and an attempt with no response reaches no `afterResponse` hook |
| SSE, `text/event-stream` | no event streams. Every decoder reads the body to completion, bar a binary success, which hands its stream over unread |
| multipart <em>responses</em>, XML bodies | none. A multipart reply is not decoded and an XML body is not sent — an operation declaring either is still emitted, with no body to supply or read |
| per-request `headers`, `baseUrl`, idempotency key | not as fields. `RequestOptions` is `{ signal, retry, logging, hooks }`; a call's `beforeRequest` hook can set a header, the minted `Idempotency-Key` included, and a base URL cannot be set per call. Create a replacement key once per call, outside the hook: a hook runs on every attempt, so a key made inside it differs on each retry |
| the raw `fetch` `Response` | deliberately unreachable. `status` and `headers` are on `asApiResult()` and on a thrown `ResponseError` |

---

## Error-handling model (read once — applies to every operation)

Operations are **throw-based**, and every **operational** failure belongs to **one family**: `ActError`, a union over seven leaves, so one `instanceof ActError` sees all of them. It is not the whole escape set — four throwables sit outside it, enumerated below. Every leaf names the call it raised — `err.method` and `err.uri` — and `message` opens with that name. `instanceof` is reliable **within one dialect**: a process that loads both — `import` in one file, `require` in another — gets two independent copies of every error class, and `instanceof` across that boundary is `false`. Narrow on `err.kind` there, or on `err.name`, which is stable across copies.

Core types (public members with their declared types; all are `readonly`):

| Type | Public members | Source |
| --- | --- | --- |
| `ActError` (declared as `CoreError`) | `kind: ErrorKind` · `method: HttpMethod` · `uri: string` · `message` · `cause` — the union every failure below belongs to | `src/core/errors.ts` |
| `ResponseError` | the rung the server answered on, `ApiError \| DecodeError`; adds `status: number` · `headers: Headers` | `src/core/errors.ts` |
| `ApiError` | `kind: "api"` · `payload` — the open arm, whose `kind` is `string`. **Not generic**: a typed operation's subclass redeclares `payload` with its own literal arms | `src/core/api-error.ts` |
| `TimeoutError` | `kind: "timeout"` · `timeout: number` | `src/core/errors.ts` |
| `DecodeError`, `EncodeError`, `ConnectionError`, `AuthError`, `PaginationError` | their `kind`, and nothing beyond the two rows above | `src/core/errors.ts` |
| `Declared<K, B>` | `kind: K` · `body: B` | `src/core/api-error.ts` |
| `Undeclared` | `kind: "undeclared"` · `rawBody: ArrayBuffer` — the last arm of every error class, carrying the untouched bytes of a status no arm covers, a middleware's included | `src/core/api-error.ts` |
| `ApiResult<T, E>` | on success `{ ok: true; status; headers; value: T }`, on failure `{ ok: false; status; headers; message: string; method: HttpMethod; uri: string; payload: P }`, `P` being the error class's payload union — the failure branch carries the error's own members, never the error object | `src/core/api-promise.ts` |

`ActError` and `ResponseError` are each a **type and a value**: the type is the union, the value is the abstract class every leaf extends, so `instanceof` and `err.kind` select the same set. Neither can be constructed or extended. `uri` is the absolute URL the call dialled, with the server variables expanded and the path parameters filled. It carries no query, fragment or userinfo, so no query parameter reaches it. One failure names an unresolved URI: a path parameter rejected by its schema arrives as an `EncodeError` whose `uri` still shows the unfilled `{braces}` — an `undefined` one included, since a path parameter is always required, so its schema rejects it first.

`ErrorKind` is closed, so a `switch` over `err.kind` is exhaustive:

| `err.kind` | What happened | Adds |
| --- | --- | --- |
| `"api"` | the API answered with an error status | `status` · `headers` · `payload` |
| `"decode"` | the answer could not be turned into the declared value — the body was not JSON, failed its schema, arrived where none is declared, or died mid-read after the response line; `cause` carries the underlying failure | `status` · `headers` |
| `"encode"` | a request value did not match its declared type, so **nothing was sent**. `cause` is the `SchemaError` that rejected it | — |
| `"connection"` | `fetch` rejected before a response line arrived | — |
| `"timeout"` | `ClientOptions.retry.timeout` elapsed. `timeout` is the budget that ran out | `timeout` |
| `"auth"` | a credential the operation requires is **not configured**, so nothing was sent, or could not be **obtained**, per the paragraph below | — |
| `"pagination"` | a next link the API sent resolved to another origin, or was not a URL, so the walk stopped there. Raised inside a paged loop, after the page that carried the link; `uri` names the link, or the page that carried it when the link is not a URL | — |

**Four throwables sit outside the family**, so `instanceof ActError` is `false` on each and a `catch` that tests it has to rethrow what is left. `ConfigurationError` comes out of the **`ActClient` constructor**, synchronously and before any `ApiPromise` exists: no reachable `fetch` or a `ClientOptions.retry` or `ClientOptions.logging` whose reads throw. One call can reject with it too: a `RequestOptions.retry` or `RequestOptions.logging` whose reads throw. Either way the failed read is on `cause`. `SchemaError` is what a codec throws when called directly — `clearTypeSchema.decode(json)` — so it names no call; through an operation the same failure arrives one level down, on `DecodeError.cause` or `EncodeError.cause`, and a `serverOptions` override whose value is not a string raises it from the constructor too. Bugs stay outside the family and reach you raw — an unparseable `baseUrl` is a `TypeError`. And a caller abort arrives as the signal's own `reason`, unwrapped. The first two are exported from the package root; the other two are not ours to export.

**`AuthError` is about having and obtaining a credential, never about being refused one.** It is raised before anything is sent when a credential the operation requires is not configured, and its message names what to set: every missing member of a requirement that needs several, every alternative of one that accepts any of several. A 401 *from the API* is an `ApiError` like any other status.

```ts
try {
  const response = await client.activitySeries.activitySeriesDeleteDeprecatedFbe2Ffcb({
    id: "some example string",
  });
} catch (err) {
  if (err instanceof ActError) {
    switch (err.kind) {
      case "api":
        // TODO: the API answered with an error status — read err.status and err.payload
        break;
      case "decode":
        // TODO: the answer did not fit the spec — read err.status and err.cause
        break;
      case "encode":
        // TODO: nothing was sent — err.cause is the SchemaError that rejected the value
        break;
      case "connection":
      case "timeout":
      case "auth":
        // TODO: no response was produced — err.kind says which
        break;
      case "pagination":
        // TODO: the walk stopped at a next link it could not follow — err.uri says where
        break;
    }
  } else {
    throw err;
  }
}
```

**Narrowing the payload.** A typed subclass declares its arms as literals, so `switch (err.payload.kind)` narrows `payload.body` to exactly one model. The `kind` is named after the arm's **body**, *not* its status code: a body that references a model takes that model's name in lower camel, any other body `error{Status}`, and a second arm that would land on the same name takes a numeric suffix. On the base `ApiError` — what an operation with no declared error bodies rejects with — `payload.kind` is `string`, so comparing it to `"undeclared"` narrows **nothing**: use `"rawBody" in err.payload`. Which arms an operation declares, with the status each covers, is the **Error arms** bullet on its page below.

**Matcher precedence** for a subclass with several arms, in two passes: an exact numeric status is looked up across the whole table **first**, then the first covering `[lo, hi]` range. A body that does not fit the arm it matched is a `DecodeError`. A status no row covers is the `"undeclared"` arm with its bytes untouched — a spec's `default` response is not a row, so a gateway's or a WAF's own status lands there rather than failing the `default` schema.

**The non-throwing form exists on every operation.** `.asApiResult()` returns `ApiResult<T, E>` and does **not** reject for an HTTP error status — every other failure still rejects, `DecodeError` included, so the `catch` stays. It must be called on the value the operation returned: `ApiPromise` overrides `Symbol.species`, so `.then()`, `.catch()` and `.finally()` hand back a plain `Promise` and the method is gone.

```ts
try {
  const result = await client.activitySeries
    .activitySeriesDeleteDeprecatedFbe2Ffcb({ id: "some example string" })
    .asApiResult();
  // TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
  if (result.ok) {
    // TODO: Use 'result.value' — what this operation resolves to
  } else {
    // TODO: Use 'result.message', 'result.method' and 'result.uri', and narrow 'result.payload'
  }
} catch (err) {
  if (err instanceof ActError) {
    // TODO: no error status was produced — err.kind says which failure this is
  } else {
    throw err;
  }
}
```

`result.payload` is the same payload union a thrown `ApiError` carries on `err.payload`, and `result.message`, `result.method` and `result.uri` are that error's own members — so the **Error arms** bullet on an operation's page enumerates the payload either way, and the `catch` above it is for the rest of the family. `result.method` and `result.uri` are named on this map alone.

Of **410 operations**, **409** declare typed error bodies and **1** rejects with the base `ApiError`, whose payload is always the `"undeclared"` arm.

---

## Operations — by resource (31 groups, 410 operations)

Each page below carries one block per operation, with bullets in the fixed order **Server**, **Signature**, **Wire**, **Auth**, **Request body**, **SDK-sent**, **Returns**, **Error**, **Error arms**, then a **Fields** table mapping every request field to the channel it travels on, and a **Type sources** table naming the declaring file and schema value of every type the operation mentions. With `api-reference.md` documenting operations only, that table is the route from an operation to the file declaring what it takes.

**Each block states what is specific to its operation. Everything in the table below holds for EVERY operation unless that operation says otherwise, so a block silent on one of these points is telling you the default here applies — take it and move on rather than opening the source to confirm it.**

| Applies to every operation | Stated where | A block departs from it only by |
| --- | --- | --- |
| **Call shape `op(request, options?)`** — one flat request object first, the per-call options second. When the request type has no required field the request is `request?:` and may be omitted — `client.activitySeries.activitySeriesGetDeprecatedFe2F02D8()` sends what `client.activitySeries.activitySeriesGetDeprecatedFe2F02D8({})` sends; 61 of the 410 operations are in that case. There is no positional overload. What the second argument carries is a `signal`, a `retry` override and a log level; a per-call base URL, header or auth override does not exist | here, Getting a client | never — it always holds |
| **The request object is flat and channel-blind.** A field named `body` *is* the whole request body; every other field is fanned out to path, query, header or form by the SDK. Nothing in the object is nested by channel | here | never — the **Fields** table `Channel` column always resolves it |
| **Throw-based, returning `ApiPromise<T, E>`.** `await` it for `T`; call `.asApiResult()` on the returned value for the non-throwing `ApiResult<T, E>`. No operation is result-only | here, Error-handling model | the operation is paged — it returns a `Pageable<TPage, TItem, E>`: a loop over it throws `E` at the first error status, and `.asApiResult()` on the returned value is the form whose `.pages()` yields one `ApiResult<TPage, E>` per page |
| **`E` is the base `ApiError`** and the payload is always the `"undeclared"` arm | Error-handling model | the spec declared error bodies — the **Error** bullet names a subclass and an **Error arms** bullet gives each arm's tag, status and body |
| **The request body and its media type are stated on every block**, by a **Request body** bullet that is never omitted. `none` means no body **and no `Content-Type` header**, and a named media type means the body is **required** — the request type's field is not optional | here | the spec declared the body optional — the bullet adds **Optional**, the field is `field?:`, and omitting it sends no body and no `Content-Type` header at all |
| **Resolves once, to one whole value** — except a binary body, which resolves to a stream the caller reads. No SSE and no partial results | here, Not on this SDK | the operation is paged — it returns a `Pageable`, the first request goes out when a loop starts, and each page resolves on its own as the loop reaches it. Its **Returns** bullet says so |
| **Six identity headers ride every request** — `User-Agent`, `X-APIMatic-Lang`, `X-APIMatic-Package-Version`, `X-APIMatic-Gen-Version`, `X-APIMatic-OS` and `X-APIMatic-Runtime`. They identify the generated SDK, so **no option configures them** | here | the operation declared a header of the same name — the operation's layer is folded after the client's, so its value wins |
| **A fresh `Idempotency-Key` rides every non-GET call that does not declare that header itself**, minted per call in the operation's own header layer. It makes a *replayed* request safe, not a repeated one — a value that changes per call deduplicates nothing, so it is no substitute for a key the API documents. **No option sets it directly, and a call's `beforeRequest` hook can replace it**; once minted it is always sent — a runtime with no `crypto` global mints it from `Math.random` mixed with the clock and a per-process counter | here | the operation is a GET, or declared that header itself — then its own value stands and nothing is minted |
| **Server group `default`** | here, Servers & auth | the operation is on another group — its block carries a **Server** bullet |
| **Every operation states its auth requirement**, by an **Auth** bullet that is never omitted — one scheme, a composition over schemes, or `none` for a public operation; a client-credentials scheme names the scopes the operation asks for, and a requirement that also admits anonymous callers ends `or anonymous` | here, Servers & auth | never — the bullet is always present |
| **Every value is schema-encoded before the request is built** — a wrong type or format rejects and nothing is sent. **An omitted field that has a default is still sent, with that default**, filled by the SDK rather than by the server | here | the field has a default — it appears in the **Fields** table `Default` column |
| **Field names are TypeScript camelCase and the wire name is the same** | here | some field differs — the **Fields** table gains a `Wire` column, where an em dash means "same as the field name" |
| **Arrays repeat their key and objects bracket-expand** | the serialization block below | never — this SDK declares no per-field serialization style, so every array takes this one |

**Wire serialization, once, for every channel** (source: `src/core/param-value.ts`, `src/core/url.ts`, `src/core/headers.ts`, `src/core/params.ts`). This block ships with `src/core/` and is versioned with it:

- **`path`** takes no style. An array is comma-joined with each element percent-encoded **separately**; an object becomes one percent-encoded JSON document inside the segment. A field whose encoded value is `undefined` throws `TypeError` naming the unfilled placeholder — a guard no operation reaches, since a path parameter is always required and its schema rejects `undefined` first, as an `EncodeError`; `null` collapses the segment.
- **`header`** takes no style. An array is comma-joined un-encoded (OpenAPI `simple`). `undefined` says nothing, while `null` and an empty array are tombstones that remove the header. Later layers win by **lowercased** name, in the order body content type, then client defaults, then operation.
- **`query`** and **`form`** repeat an array's key and bracket-expand an object at any depth (`filter[status]=open`, `ranges[amount][min]=10`). An array of *objects* bracket-expands per element with **no index**, so element boundaries collapse.
- Nullish **fields** are dropped from every channel except `path`, where `null` collapses the segment. A nullish array **element** is dropped, so an all-nullish array emits no key at all.
- `form` bodies use RFC 1866 encoding (space becomes `+`); `query` uses `%20`. On the wire both key and value go through `encodeURIComponent`, plus a further escape of `!`, `'`, `(`, `)` and `*`.

**The verb and route are on the pages below**, where a map for a language whose method names are derived from the route can leave them to the source. A TypeScript method name carries none of it, and a `path` field row is unreadable without the route template it fills.

**Endpoint prose is not on this map.** Where the *semantics* of an operation decide what you must pass — a field whose value changes server-side behaviour, an ordering or exclusivity rule between fields — read `api-reference.md`, whose entries are keyed by the same signature these pages print. Blocks here give you the contract: names, channels, types, defaults, errors.

| Resource (`client.X`) | Ops | Operations | Page |
| --- | --- | --- | --- |
| `activitySeries` | 6 | `activitySeriesDeleteDeprecatedFbe2Ffcb` · `activitySeriesGetDeprecated1026Bb09` · `activitySeriesGetDeprecatedFe2F02D8` · `activitySeriesPatchDeprecated70F1Ee46` · `activitySeriesPostDeprecated3028Aef2` · `activitySeriesPutDeprecatedCda0E3Cc` | [map/operations/activity-series.md](map/operations/activity-series.md) |
| `analytics` | 29 | `analyticsGetActivityByUserDetails703Ca4Fb` · `analyticsGetActivityByUserEe78D56B` · `analyticsGetCampaignLeadInfoE08Ec92C` · `analyticsGetCampaignLeads417Af467` · `analyticsGetCampaignResults0F89Cfc0` · `analyticsGetCampaignSent4B94D20E` · `analyticsGetCustomDataDetailsAe15B56B` · `analyticsGetCustomDataB83Cb8C8` · `analyticsGetEmarketingHistory1Fecbf61` · `analyticsGetKpiData4Dfff7Fb` · `analyticsGetLimitedTaskListActivities65Ecb9F3` · `analyticsGetOpportunityActualVersusPredictedRevenue3Dbfebce` · `analyticsGetOpportunityAverageTimeInStageDcae7Dc3` · `analyticsGetOpportunityCloseReasonCountAbe6C32D` · `analyticsGetOpportunityCloseReasonDetails6Bba1207` · `analyticsGetOpportunityCountByStagesCd8840Ae` · `analyticsGetOpportunityForecastByProductDetailsE8Be0Dd8` · `analyticsGetOpportunityForecastByProduct6A5F800E` · `analyticsGetOpportunityForecastByRepDetails987464Ae` · `analyticsGetOpportunityForecastByRepF4797D7A` · `analyticsGetOpportunityInPipeline139Fd0C7` · `analyticsGetOpportunityInPipeline28599Da0` · `analyticsGetOpportunityRevenueVersusCostD5Aa80A8` · `analyticsGetOpportunitySalesByProductDetails89Ce77Dd` · `analyticsGetOpportunitySalesByProductE254Ef71` · `analyticsGetOpportunitySalesByRepDetails4Be7Ff32` · `analyticsGetOpportunitySalesByRep75Fc5215` · `analyticsGetOpportunityWonVersusLost797C4A7F` · `analyticsGetTopOpenOpportunities19Fbf97E` | [map/operations/analytics.md](map/operations/analytics.md) |
| `calendar` | 4 | `calendarGetPreferencesAd38D5Be` · `calendarGet4342D274` · `calendarPostPreference4E44150A` · `calendarPutPreferenceDe71004C` | [map/operations/calendar.md](map/operations/calendar.md) |
| `companies` | 23 | `companiesDeleteAssociatedCompaniesFromContactE46F5427` · `companiesDeleteAssociatedCompaniesFromContactF2Baec23` · `companiesDeleteAssociatedCompaniesFromOpportunity5A36C037` · `companiesDeleteAssociatedCompaniesFromOpportunityC7536000` · `companiesDeleteCompanyB5D7C6B0` · `companiesGetAssociatedCompaniesByContact87388C7A` · `companiesGetAssociatedCompaniesFromActivity67Cdae40` · `companiesGetAssociatedCompaniesFromCustomEntity86Bb9475` · `companiesGetAssociatedCompaniesFromOpportunity2E5B3F85` · `companiesGetCompaniesBf3259E6` · `companiesGetCompanyAccessLevelBbd21Bbe` · `companiesGetCompanyDivisionsE369E41D` · `companiesGetCompanyWebInfo45513234` · `companiesGetCompanyAc884Df5` · `companiesPatchCompany316D8304` · `companiesPostCompany6941Acd1` · `companiesPutAssociatedCompaniesToContact49B35Db0` · `companiesPutAssociatedCompaniesToContactB13F22Ef` · `companiesPutAssociatedCompaniesToOpportunityD1Eda1D2` · `companiesPutAssociatedCompaniesToOpportunityD9F284C2` · `companiesPutCompanyAccessorsF48F95Ca` · `companiesPutCompanyWebInfo3631Acf6` · `companiesPutCompanyA1350C65` | [map/operations/companies.md](map/operations/companies.md) |
| `configurations` | 10 | `configurationsDeleteAnalyticConfigurationInsightViewDefinitions49Fef34F` · `configurationsDeleteAnalyticConfigurationMyActViewDefinitions09B0834E` · `configurationsGetAnalyticConfigurationInsightViewDefinitions393Bfedd` · `configurationsGetAnalyticConfigurationKpiViewDefinitions8C0032C7` · `configurationsGetAnalyticConfigurationMyActViewDefinitions64469Cb9` · `configurationsGetAnalyticConfigurationOpportunityPipelineViewSettings6Aeeaaa0` · `configurationsPutAnalyticConfigurationInsightViewDefinitionsD6450485` · `configurationsPutAnalyticConfigurationKpiViewDefinitions7F2F92D8` · `configurationsPutAnalyticConfigurationMyActViewDefinitions63Cd19Dc` · `configurationsPutAnalyticConfigurationOpportunityPipelineViewSettings6B0Fe79A` | [map/operations/configurations.md](map/operations/configurations.md) |
| `contacts` | 33 | `contactsDeleteAssociatedContactsFromCompany01636144` · `contactsDeleteAssociatedContactsFromCompanyBf82Bc0F` · `contactsDeleteAssociatedContactsFromGroup62F8F0Fa` · `contactsDeleteAssociatedContactsFromGroupAcb6D180` · `contactsDeleteAssociatedContactsFromOpportunity1D52Afd2` · `contactsDeleteAssociatedContactsFromOpportunity474A1A27` · `contactsDeleteContact59870332` · `contactsGetAssociatedContactsFromCompany34A1C438` · `contactsGetAssociatedContactsFromCustomEntity6197F6E7` · `contactsGetAssociatedContactsFromGroup8Fb71684` · `contactsGetAssociatedContactsFromOpportunity25342Ca2` · `contactsGetContactAccessLevel1Fd81Cbe` · `contactsGetContactWebInfo52862Aa8` · `contactsGetContactE09Eb702` · `contactsGetContactsByGroupArray1477F23B` · `contactsGetContactsByIds55F074Bd` · `contactsGetContactsNearby79C9A6E2` · `contactsGetContacts70C5959A` · `contactsGetMyRecordA9Bca3Eb` · `contactsPatchContact7296Ff7D` · `contactsPostContact03914590` · `contactsPutAssociatedContactsToCompany621Af2E3` · `contactsPutAssociatedContactsToCompanyAff2F533` · `contactsPutAssociatedContactsToGroup4264268C` · `contactsPutAssociatedContactsToGroupF1Ca97F7` · `contactsPutAssociatedContactsToOpportunity098F6405` · `contactsPutAssociatedContactsToOpportunityC1B26508` · `contactsPutContactAccessors626023E8` · `contactsPutContact9B5285C5` · `contactsPutDuplicateContacts5Bfa5E9A` · `contactsPutDuplicateContactsA9B3D92A` · `contactsPutHotLeadSubscription2249F5F4` · `contactsPutWebInfo802Ba403` | [map/operations/contacts.md](map/operations/contacts.md) |
| `cors` | 4 | `corsDeleteAllowedCorsOriginC0A842D5` · `corsGetAllowedCors656A6Dca` · `corsGetAllowedCors949584D1` · `corsPutAllowedCorsOriginFd355C2F` | [map/operations/cors.md](map/operations/cors.md) |
| `customEntities` | 5 | `customEntitiesDeleteB426Ab4B` · `customEntitiesGet534E3316` · `customEntitiesGetE50407Cc` · `customEntitiesPost4Be499F1` · `customEntitiesPutE2Ee1D22` | [map/operations/custom-entities.md](map/operations/custom-entities.md) |
| `database` | 13 | `databaseDeleteDatabaseBackup13928Ffb` · `databaseDeleteDemoDataE0546Cc6` · `databaseGetDatabaseBackupA1F60887` · `databaseGetDatabaseBackups202Fe0Bb` · `databaseGetDemoDataStatusD1Cd9D1F` · `databaseGetLock1B68F9F3` · `databaseGetOpenSessionsE10D6976` · `databasePostDatabaseBackupC5Ec02Be` · `databasePostDatabase2Ebcd826` · `databasePostDemoData8Bc3A811` · `databasePostLock59B1C239` · `databasePostUnlock2Cd3Dc88` · `databasePutDatabaseBackup7E76A423` | [map/operations/database.md](map/operations/database.md) |
| `documentTypes` | 4 | `documentTypesGetHistoryTypesByDocumentType82E4F41A` · `documentTypesGetHistoryTypesByDocumentTypes9824C3Ca` · `documentTypesGetLibraryDocumentHistoryTypeByName59C45724` · `documentTypesGetLibraryDocumentHistoryTypes51035Bb4` | [map/operations/document-types.md](map/operations/document-types.md) |
| `documents` | 9 | `documentsDelete279427F5` · `documentsGetByCompanyC720909D` · `documentsGetByContact82B4A666` · `documentsGetByGroupEe07Fd6E` · `documentsGetByOpportunityFcf404D8` · `documentsGet7Bf30D0C` · `documentsGetB0F423Df` · `documentsPostEff22Da1` · `documentsPut33A1Cd5B` | [map/operations/documents.md](map/operations/documents.md) |
| `geographics` | 5 | `geographicsDeletePhoneMask6E1968Fc` · `geographicsGetContactGeolocations88Fa78Ba` · `geographicsGetCountries36346831` · `geographicsGetPhoneFormatsDf3Dde31` · `geographicsPutDefaultPhoneMaskB645F864` | [map/operations/geographics.md](map/operations/geographics.md) |
| `groups` | 29 | `groupsDeleteAssociatedGroupsFromContactCfef8Edf` · `groupsDeleteAssociatedGroupsFromContactD64A54E1` · `groupsDeleteAssociatedGroupsFromOpportunity4A000B6E` · `groupsDeleteAssociatedGroupsFromOpportunity678469A3` · `groupsDeleteGroup26D17601` · `groupsGetAssociatedGroupsFromContact584D5498` · `groupsGetAssociatedGroupsFromCustomEntity2B27D8F3` · `groupsGetAssociatedGroupsFromGroup163D567E` · `groupsGetAssociatedGroupsFromOpportunityB7851Ae9` · `groupsGetDynamicListCriteriaMetadata5F31C879` · `groupsGetDynamicListCriteriaOperators199Db107` · `groupsGetDynamicListCriteria02B7B98D` · `groupsGetGroupAccessLevel907B2362` · `groupsGetGroups99Bf0A48` · `groupsGetGroupsDd9B20F4` · `groupsPatchGroupF19E7730` · `groupsPostDynamicListCriteriaCompanyPreview192Bfb76` · `groupsPostDynamicListCriteriaContactPreview04388Db5` · `groupsPostDynamicListCriteriaGroupPreviewC2843Be4` · `groupsPostDynamicListCriteriaOpportunityPreview29303F6D` · `groupsPostDynamicListCriteriaPreviewC5992D65` · `groupsPostGroup22C1Ba27` · `groupsPutAssociatedGroupsToContactA219Addd` · `groupsPutAssociatedGroupsToContactF74551Da` · `groupsPutAssociatedGroupsToOpportunity4Ad8Aa6A` · `groupsPutAssociatedGroupsToOpportunity7Bca2Fde` · `groupsPutDynamicListCriteria1D93Bfeb` · `groupsPutGroupAccessors2D0Dd7Fe` · `groupsPutGroupFeb23D37` | [map/operations/groups.md](map/operations/groups.md) |
| `history` | 13 | `historyDeleteContact20F52D44` · `historyDeleteBd3B55A2` · `historyGetByActivity18775420` · `historyGetByCompanyD8603D38` · `historyGetByContact6664D670` · `historyGetByGroupB093613F` · `historyGetByOpportunityBc00064D` · `historyGetE89Efec9` · `historyGetF9Fa0741` · `historyPatchB2B2Dd81` · `historyPostE2B6Cabd` · `historyPutContactInHistory59F6F097` · `historyPut5Ef99B3D` | [map/operations/history.md](map/operations/history.md) |
| `historyTypes` | 5 | `historyTypesGetDeprecatedHistoryTypeByName3232927F` · `historyTypesGetDeprecatedHistoryTypes76F493Ab` · `historyTypesGetHistoryTypeById4E0Af16E` · `historyTypesGetHistoryTypesByTaskTypeIdC004Badf` · `historyTypesGetHistoryTypes2691B741` | [map/operations/history-types.md](map/operations/history-types.md) |
| `import` | 4 | `importGetImportResult0Bf82A0A` · `importPostImportMappingC381049D` · `importPostImportFf1F73F5` · `importPostStartImport39Edcfd5` | [map/operations/import.md](map/operations/import.md) |
| `marketingAutomations` | 3 | `marketingAutomationsGetCampaignResults2Dd93C76` · `marketingAutomationsGetCampaign29De6Bdc` · `marketingAutomationsPostEmail60Dbc5D7` | [map/operations/marketing-automations.md](map/operations/marketing-automations.md) |
| `metadataInfo` | 22 | `metadataInfoDeleteDropDownList796D9B2D` · `metadataInfoDeleteField96Acdbd0` · `metadataInfoDeleteTable98A5268E` · `metadataInfoGetAllowedDataTypesC0Bd5F64` · `metadataInfoGetCacheRefresh2B36A257` · `metadataInfoGetDropDownListE02B587D` · `metadataInfoGetDropDownLists1C3E17D1` · `metadataInfoGetDropDownPickListItemC1E8E2A4` · `metadataInfoGetDropDownPickListItems452A074F` · `metadataInfoGetEntities76Edef77` · `metadataInfoGetField43A47Ef1` · `metadataInfoGetField76332063` · `metadataInfoGetField92E2951A` · `metadataInfoGetFields387Ca408` · `metadataInfoGetPicklist0Eaac225` · `metadataInfoGetPicklists8295Bdc6` · `metadataInfoPostCacheRefreshD813A0E2` · `metadataInfoPostDropDownList15B36751` · `metadataInfoPostFieldAd1Fa9C5` · `metadataInfoPostTable6Abdbd3A` · `metadataInfoPutDropDownList235230B0` · `metadataInfoPutFieldE8Fc57Ab` | [map/operations/metadata-info.md](map/operations/metadata-info.md) |
| `notes` | 16 | `notesDeprecateDisassociateNoteFromContactA08A29Ee` · `notesDeleteNoteFromContact285Bfdc0` · `notesDelete158A8476` · `notesDisassociateNoteFromContact8Feb308D` · `notesGetByCompaniesAfa93Dff` · `notesGetByContact0Ecbdd59` · `notesGetByGroupDep998Be8Ab` · `notesGetByGroup032215Ff` · `notesGetByOpportunityDeprecated8998Bfa6` · `notesGetByOpportunityDb8Ccf05` · `notesGet2C9Bcb52` · `notesGet82Ba5566` · `notesPatch5F3A0F8F` · `notesPostDe6D7616` · `notesPutContactInNoteE698D4D1` · `notesPut3281Df1B` | [map/operations/notes.md](map/operations/notes.md) |
| `opportunities` | 45 | `opportunitiesDeleteAssociatedOpportunitiesFromCompany041429A2` · `opportunitiesDeleteAssociatedOpportunitiesFromCompanyDbeae28F` · `opportunitiesDeleteAssociatedOpportunitiesFromContact5C2F219C` · `opportunitiesDeleteAssociatedOpportunitiesFromContact73Bca205` · `opportunitiesDeleteAssociatedOpportunitiesFromGroup83F48409` · `opportunitiesDeleteAssociatedOpportunitiesFromGroupFdc315Ea` · `opportunitiesDeleteOpportunityProcess97684F2C` · `opportunitiesDeleteOpportunityProduct82B0765D` · `opportunitiesDeleteOpportunityStageFbc359Ae` · `opportunitiesDeleteOpportunityC205C3A0` · `opportunitiesGetAssociatedOpportunitiesFromCompanyD898E4Cf` · `opportunitiesGetAssociatedOpportunitiesFromContactDfc33Eae` · `opportunitiesGetAssociatedOpportunitiesFromCustomEntityCaf7B8D5` · `opportunitiesGetAssociatedOpportunitiesFromGroupFdd26Ab8` · `opportunitiesGetLookupBee648B9` · `opportunitiesGetOpportunitiesDc941A41` · `opportunitiesGetOpportunityAccessLevel8D67555D` · `opportunitiesGetOpportunityListCda0Cd53` · `opportunitiesGetOpportunityProcessD2Caf9Ee` · `opportunitiesGetOpportunityProcesses5865E751` · `opportunitiesGetOpportunityProductB07Eb976` · `opportunitiesGetOpportunityProducts8E133Cee` · `opportunitiesGetOpportunityStageAcc53B3A` · `opportunitiesGetOpportunityStagesByProcessB86A73Fe` · `opportunitiesGetOpportunityStages6D9C2133` · `opportunitiesGetOpportunityE0756909` · `opportunitiesPatchOpportunityProcess06A5Ec19` · `opportunitiesPatchOpportunityProduct647E55Bb` · `opportunitiesPatchOpportunityStage33Fd1F55` · `opportunitiesPatchOpportunity254E3997` · `opportunitiesPostOpportunityProcess4F592A0C` · `opportunitiesPostOpportunityProduct128Dc173` · `opportunitiesPostOpportunityStageB14F6438` · `opportunitiesPostOpportunityA5Efcd6E` · `opportunitiesPutAssociatedOpportunitiesToCompany9E6C3979` · `opportunitiesPutAssociatedOpportunitiesToCompanyB42852B2` · `opportunitiesPutAssociatedOpportunitiesToContact11F1253C` · `opportunitiesPutAssociatedOpportunitiesToContactA692E128` · `opportunitiesPutAssociatedOpportunitiesToGroup1Af6F015` · `opportunitiesPutAssociatedOpportunitiesToGroup5Bc8251D` · `opportunitiesPutOpportunityAccessors9206D7E6` · `opportunitiesPutOpportunityProcess2391Cbff` · `opportunitiesPutOpportunityProduct9E7Ea7C6` · `opportunitiesPutOpportunityStageC1A3196D` · `opportunitiesPutOpportunityA7A0Ec30` | [map/operations/opportunities.md](map/operations/opportunities.md) |
| `preferences` | 12 | `preferencesDeletePreferencesDac20Ccd` · `preferencesGetColorPaletteCd5A7Dac` · `preferencesGetContactSalutationPreferences2C8E9C92` · `preferencesGetContactsDuplicatesSettings35C0Db85` · `preferencesGetDuplicateFieldsD08C6E56` · `preferencesGetPreferences1Be4A240` · `preferencesGetTasksPreferences0D5D4992` · `preferencesPostPreferencesAc8Ae5E2` · `preferencesPutContactSalutationPreferences610E1A3F` · `preferencesPutContactsDuplicatesSettings331Ae30F` · `preferencesPutPreferences6Dbb04E0` · `preferencesPutTasksPreferences33Bb4F54` | [map/operations/preferences.md](map/operations/preferences.md) |
| `products` | 6 | `productsDelete8Eb4A086` · `productsGet00075A29` · `productsGetC9A89283` · `productsPatch779E4Af5` · `productsPost37Ad3De4` · `productsPut90182304` | [map/operations/products.md](map/operations/products.md) |
| `secondaryContacts` | 7 | `secondaryContactsDelete33369209` · `secondaryContactsGet5Ae7C09D` · `secondaryContactsGetCd9Bb980` · `secondaryContactsPatch29Cc2E85` · `secondaryContactsPostC7Cbe102` · `secondaryContactsPutPromoteBaf24408` · `secondaryContactsPut5975Aaf3` | [map/operations/secondary-contacts.md](map/operations/secondary-contacts.md) |
| `supplementalFiles` | 16 | `supplementalFilesDeleteByActivity6E842025` · `supplementalFilesDeleteByDocumentD3D6Ec90` · `supplementalFilesDeleteByHistoryA660565D` · `supplementalFilesDeleteByNote6C96060F` · `supplementalFilesGetByActivityCf24B225` · `supplementalFilesGetByDocument969374C4` · `supplementalFilesGetByHistoryC6Fd6D97` · `supplementalFilesGetByNoteE6495E1B` · `supplementalFilesGetLayoutDefinitionB202Bfc9` · `supplementalFilesGetLayoutDefinitionsA76A2Fac` · `supplementalFilesGetUploadStatusA24Af9D4` · `supplementalFilesPostActivityAttachment1E201089` · `supplementalFilesPostDocumentAttachments32Fdfb20` · `supplementalFilesPostHistoryAttachmentsB509Af9D` · `supplementalFilesPostNoteAttachmentsAcc89468` · `supplementalFilesPostTemplatesE92Ab914` | [map/operations/supplemental-files.md](map/operations/supplemental-files.md) |
| `syncData` | 4 | `syncDataPostRefreshEmailIntegarionCache480299E9` · `syncDataPostSearchContactsByBusinessEmail094Fd90D` · `syncDataPostSearchSyncedCalendarUidsAc7119F4` · `syncDataPostSearchSyncedExternalId8F2C702D` | [map/operations/sync-data.md](map/operations/sync-data.md) |
| `system` | 5 | `systemGetMultilanguageCurrencies56F2B4Ed` · `systemGetMultilanguageCurrencyDeprecatedF1F71F04` · `systemGetMultilanguageCurrency403C990D` · `systemGetSerialNumberD9Ef7725` · `systemGetVersion2833248C` | [map/operations/system.md](map/operations/system.md) |
| `taskTypes` | 8 | `taskTypesDeleteAa10E002` · `taskTypesGetById82B0E217` · `taskTypesGetRegardingDropdownList9668D3E9` · `taskTypesGetCa70Dd31` · `taskTypesPatchUpdateBatchOfActivityTasksDe61Ffcd` · `taskTypesPatchC3E0417B` · `taskTypesPost49D8Fca6` · `taskTypesPut85Cd258C` | [map/operations/task-types.md](map/operations/task-types.md) |
| `tasks` | 37 | `tasksDeleteAssociatedTasksFromContactB922C336` · `tasksDeleteClearTask3Dc85A04` · `tasksDeleteClearTaskE382B558` · `tasksDeleteRecurringTasks82Deae6F` · `tasksDeleteTask79C0B39F` · `tasksDeleteTasks1Fef77B8` · `tasksGetAssociatedTasksFromCompanyEb48D54F` · `tasksGetAssociatedTasksFromContact416Bb7A5` · `tasksGetAssociatedTasksFromGroupDcedde6D` · `tasksGetAssociatedTasksFromOpportunityA2697D87` · `tasksGetRecurringTasks662Bb41B` · `tasksGetRecurringTasks6D8Fb44E` · `tasksGetTaskAlarmUpdates31784C81` · `tasksGetTaskAlarmsE7125A25` · `tasksGetTaskPriorities7082F9Ff` · `tasksGetTasks82532732` · `tasksGetTasks95690A14` · `tasksGetTasksA7Ae9362` · `tasksPatchRecurringTasksAe95Dd6C` · `tasksPatchTasks419Eca90` · `tasksPostRecurringTask6D08C5A4` · `tasksPostScheduledForActivity8C8B84E3` · `tasksPostTasks87E31868` · `tasksPutAssociatedTasksFromContact70092312` · `tasksPutClearAllTaskAlarmsBfab9D20` · `tasksPutClearTaskAlarmsMulti6D1600Dd` · `tasksPutClearTaskAlarmsA1Bc070F` · `tasksPutClearTask0212212A` · `tasksPutClearTask4Bc27298` · `tasksPutDuplicateTasks207483Be` · `tasksPutDuplicateTasks315F2Fb1` · `tasksPutMarkAllTaskSnoozeAlarmsRead25Db106B` · `tasksPutMarkTaskSnoozeAlarmsRead3A2Bcc86` · `tasksPutRecurringTask0777Aa11` · `tasksPutScheduledForActivity625Fbbdc` · `tasksPutSnoozeTaskAlarms0Badf053` · `tasksPutTasksF1B2C288` | [map/operations/tasks.md](map/operations/tasks.md) |
| `teams` | 7 | `teamsDelete271736Ca` · `teamsGetTeamRoster7201F6F3` · `teamsGet0D2F7Cc7` · `teamsGet97F70E6A` · `teamsPatch90233207` · `teamsPost80B0D373` · `teamsPutDe1E6972` | [map/operations/teams.md](map/operations/teams.md) |
| `users` | 17 | `usersDeleteAnalyticConfigurationViewDefinitionsBde9Ad07` · `usersDeleteAndContact6643F4Aa` · `usersDelete3C7F08Ed` · `usersGetAccessors17298Fe5` · `usersGetAnalyticConfigurationViewDefinitions3800Da22` · `usersGetAvailablePermissions784083Af` · `usersGetOpportunityPipelineViewSettingsC69F11A7` · `usersGetPermissionsB71A17B9` · `usersGetPermissionsBb6D4D6B` · `usersGetPermissionsDd385B36` · `usersGetPermissionsFae9Ef9C` · `usersGet8564C547` · `usersGetBf8Bffda` · `usersPost0F04839D` · `usersPost3Cf6457E` · `usersPutAnalyticConfigurationViewDefinitions676A59Fa` · `usersPutOpportunityPipelineViewSettingsCb26E079` | [map/operations/users.md](map/operations/users.md) |
| `webhooks` | 9 | `webhooksContinue511537A0` · `webhooksDelete649F8293` · `webhooksGet3F017Bc6` · `webhooksGet8857Fc56` · `webhooksPatchB8C243E8` · `webhooksPostEe3Ccfa8` · `webhooksPutTokenResetC1A718D3` · `webhooksPut20B03A3C` · `webhooksSuspendA12B132D` | [map/operations/webhooks.md](map/operations/webhooks.md) |

---

## Models — where they live, how to build them

**Shapes live only in the source.** Every module under `src/models/` declares exactly one model type and the schema value beside it, and both are re-exported from the package root. Take the pair from an operation's **Type sources** table, or build the directory from the kind below. **Do not derive the path from the type name** — the transform is not reversible in general, and the table is the authority. Never grep for a type.

| Group | Count | Directory |
| --- | --- | --- |
| Objects (plain `type`, no class) | 183 | `src/models/` |
| Enums (open; const companion plus schema) | 43 | `src/models/` |
| Typed error classes (`ApiError` subclass, one per typed operation) | 409 | `src/resources/`, in the declaring module's namespace |

Conventions: every model is a plain `type`, not a class — build one with an object literal; there is no constructor and no builder. `f: T` is required, `f?: T` is optional (omit the key), and `f: T | null` is a **required, nullable** field where `null` is a value distinct from an omitted key. Optional properties are declared `f?: T`, not `f?: T | undefined`, so under `exactOptionalPropertyTypes` you must **omit or spread** an absent field rather than assign `undefined` to it. A schema value is directly usable both ways: `Schema<T, W = Encoded<T>>` is `{ decode(v: unknown): T; encode(v: T): W; validate(v: T): ValidationResult }` — `validate` runs `encode`'s rules without the conversion and without the throw, and answers `{ success: true }` or `{ success: false, message }` — and `Encoded<T>` is the wire projection — a `Date` becomes `string | number`, a `Uint8Array` becomes a base64 `string`, recursing through arrays and objects. `EnumSchema<T>` adds `readonly values: readonly T[]`, so an enum's known set is testable at run time. Enums are **not** TypeScript `enum`s and are open: a `const` companion plus a union that includes `(string & {})` or `(number & {})`, so **any** value of the base type is assignable and the schema validates the base type only, never membership — read the member names and the values they send off the companion, and use `.values` to test membership yourself. A discriminated union is narrowed with an exhaustive `switch` on its tag, with no fallback arm and no type guard to import; one without a discriminant is narrowed on the shape of its arms, which its declaration spells out. A property default is filled by the SDK on **encode as well as decode**, so omitting one still sends it — read it off the `defaulted(…)` entry in the schema, or off the property's `@default`. A numeric property is a `number` whatever its format, and its schema follows the type. `type: integer` with no format, `int32` or `int64` rejects a fraction and any value outside the safe-integer range; `type: number` with no format, `float`, `double` or `bigdecimal` rejects a non-finite value. A property's wire name is its `_keysMap` entry in the schema and may differ from the TypeScript name — read it there rather than deriving it. A model whose spec schema is open — `additionalProperties` absent, `true`, or a schema — carries one more optional field, `additionalProperties?: Record<string, T>`, where `T` is the value schema's own type: `JsonValue` for `true` or absent, otherwise the declared type. On the way in, every wire key the model does not declare lands in it, under its wire name and validated against `T` as a declared field would be; the field is **present only when the wire carried an extra**, so test for it with `?.`. On the way out, write extras into it and the SDK spreads them onto the wire as plain siblings of the declared fields; a value that is not a `T`, or a key the model already declares, is an `EncodeError` before any request is sent. A model whose schema says `additionalProperties: false` has no such field, and an unknown key on it still passes through both directions untouched. When the spec itself declares a property named `additionalProperties`, that property keeps its name and the record is `additionalProperties2` instead — so whether a model has the field, what it is called and what its `T` is, is read off the model's declaration, never off the spec. A named spec schema whose resolved form is a bare container, or which is used only as a form-encoded body, gets no model file and no exported name: the first is written inline at each use site, the second is flattened onto the operation's request type, one field per property, so read that field list from the request type.

**A schema whose spec declares value constraints carries them on its public schema, and the operations run a structural twin.** The public schema enforces the spec's `minLength`/`maxLength`, `pattern`, `format` (`email`, `hostname`, `ipv4`, `ipv6`, `uri`, `uri-reference`, `json-pointer`), `minimum`/`maximum`, `exclusiveMinimum`/`exclusiveMaximum`, `multipleOf`, `minItems`/`maxItems`/`uniqueItems` and `minProperties`/`maxProperties`, and the keywords on an array's `items` and a map's `additionalProperties`, reported under the item's index or the value's key, in both directions: its `validate(value)` returns `{ success: true }` or `{ success: false, message }`, the message naming every field that breaks one and why, and is how you check a value before sending it. A check never fires on an omitted optional field, and a missing required field is the same structural failure it is on every other model. The SDK's own operations do not apply these constraints — they encode and decode through a structural twin the module keeps for itself and the package root does not export — so a value the service would accept is never refused on the way out, and a service that is ahead of the spec is never refused on the way in. A model that nests a constrained one carries the same split, so its `validate` checks the nested value too and reports its fields under their full path, while the operation sends it through the unexported twin and accepts whatever you built. A model splits this way: `actWebApiModelsDatabaseNewDatabaseRequestSchema` enforces the keywords and the unexported `actWebApiModelsDatabaseNewDatabaseRequestInternalSchema` is what the operations run. Every other model's schema is structural only.

**An operation whose request fields carry constraints of their own exports a request schema beside its request type** — `Database.databasePostDatabase2Ebcd826RequestSchema` — which the operation never runs: pass the request object to its `validate` before the call, the way a model's schema checks a model. A field that only nests a constrained model earns no request schema; validate that model with its own.

Every name comes from the package root — there is no default export, and no deep imports:

```ts
import { type ClearType, clearTypeSchema } from "act";
```

---

## Servers & auth

**Auth — none.** The spec declares no security schemes, so every operation is public and the client sends no credential.

**serverOptions.** 1 logical server; each operation is bound to one at generation time, and a block carries a **Server** bullet only when its group is not `default`. Override `serverOptions`.

**Base URLs and overrides.** One row per group, and every cell is overridden at `serverOptions.<name>`, where `<name>` is `baseUrl` for the whole template or the variable name for one substitution. An override merges with the built-in defaults **key by key**.

| Group | Base URL template | Template variables (default) |
| --- | --- | --- |
| `default` | `https://apimta.act.com/act.web.api` | — |

A `baseUrl` override replaces the template verbatim; variable values are percent-encoded into it. Server variables are filled in once, as the client is built; only the path parameters are expanded per request.

Retries are configurable via `ClientOptions.retry` (`RetryOptions`, source `src/core/retry.ts`) — the field table is under Getting a client.

---

## Runtime & packaging

The facts that change what you type, and the floors that decide whether the package loads at all. This section is the home for all of them.

|  |  |
| --- | --- |
| One entry, two dialects | `import` resolves `dist/esm`, `require` resolves `dist/commonjs`, both through the single `.` export. In a TypeScript CommonJS file the typed spelling is `import sdk = require("act")`; a plain `require` destructure works at run time but yields no types. `instanceof` is reliable **within** one dialect — if your app loads both, the two copies declare separate error classes |
| Consumer compiler settings | Under `exactOptionalPropertyTypes`, **omit or spread** an absent optional rather than assigning `undefined` to it. Under `verbatimModuleSyntax`, names that carry no runtime value (the options types, every model type) must be imported with `import type` |
| Required globals, and only these | Always: `fetch` (or a replacement passed as the `fetch` option), `AbortController`, `AbortSignal.any`, `Headers`, `Request`, `URL`, `setTimeout` and `clearTimeout`, `JSON`, `BigInt`, and `console`, which is read as the package loads. `crypto.randomUUID` or `crypto.getRandomValues` mints the `Idempotency-Key` a non-GET call carries — **read and never required**, since a runtime offering neither fills the bytes from `Math.random` mixed with the clock and a per-process counter, so the header is always sent. Three more are **read and never required** — `process`, `navigator` and `EdgeRuntime`, which name the host in `X-APIMatic-OS` and `X-APIMatic-Runtime`. A runtime offering none of them sends neither header and works unchanged. `process.env.ACT_LOG` is read at most once, when the client is built and code sets neither a `logger` nor a valid `level`. Logging writes to `console` only as the default logger, and for the warning on a `ACT_LOG` value that is not a level. |
| Values that cross the boundary | `Date` for `date-time`, `string` for `date`, `ArrayBuffer` for an undeclared error body, `Headers` on a result and on a thrown `ResponseError`. The engine also carries a `bigint` int64 path and a base64 `bytes()` codec, reached only where a model uses them |
| Browser distribution | The package ships `dist/esm` and `dist/commonjs` and nothing else — **no bundle, no UMD file, no CDN artifact**. Use it through a bundler, which resolves `zod/v4-mini`, deduplicates it against your own copy and tree-shakes the rest |
| Other runtimes | Deno, Bun, Cloudflare Workers and Vercel Edge are all likely to work — the SDK needs only the globals above and imports no Node built-in — but **none of them is tested for this package**, so nothing here claims support for them |

The browser floor is set by `AbortSignal.any`, which every call uses to combine `RequestOptions.signal`, or a signal that never aborts when there is none, with the attempt's timer. The emitted output needs less: `tshy` builds at `target: ES2022`, so native `#private` fields and methods survive into `dist/`, and those load from Chrome 85, Firefox 90 and Safari 15.

| Browser | Minimum |
| --- | --- |
| Chrome / Edge | **116** |
| Firefox | **124** |
| Safari / iOS Safari | **17.4** |

Below that table the module still loads, down to the emitted-output floor, but every call rejects with a `TypeError`.

