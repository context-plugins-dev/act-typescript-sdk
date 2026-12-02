import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsProductsProductSchema,
  type ActWebApiModelsProductsProduct,
} from "../models/act-web-api-models-products-product.js";
import type { Servers } from "../servers.js";

export class Products {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Delete an existing product
   *
   * @returns NoContent indicates that the request has been successfully processed and that the
   * response is intentionally blank.
   *
   * @throws {@link Products.ProductsDelete8Eb4A086Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  productsDelete8Eb4A086(
    request: Products.ProductsDelete8Eb4A086Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Products.ProductsDelete8Eb4A086Error> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/api/Products/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Products.ProductsDelete8Eb4A086Error,
      },
      options,
    );
  }

  /**
   * Get a specific product
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Products.ProductsGet00075A29Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  productsGet00075A29(
    request: Products.ProductsGet00075A29Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsProductsProduct, Products.ProductsGet00075A29Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/Products/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsProductsProductSchema },
        errorFactory: Products.ProductsGet00075A29Error,
      },
      options,
    );
  }

  /**
   * Get all products matching an (optional) OData query
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Products.ProductsGetC9A89283Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  productsGetC9A89283(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsProductsProduct[], Products.ProductsGetC9A89283Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/Products"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsProductsProductSchema)) },
        errorFactory: Products.ProductsGetC9A89283Error,
      },
      options,
    );
  }

  /**
   * Partially update an already existing product
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Products.ProductsPatch779E4Af5Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  productsPatch779E4Af5(
    request: Products.ProductsPatch779E4Af5Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsProductsProduct, Products.ProductsPatch779E4Af5Error> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/api/Products/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "cost", value: request.cost, schema: s.optional(s.float64()) },
            { name: "createDate", value: request.createDate, schema: s.optional(s.dateTime()) },
            { name: "editDate", value: request.editDate, schema: s.optional(s.dateTime()) },
            { name: "itemNumber", value: request.itemNumber, schema: s.optional(s.string()) },
            { name: "price", value: request.price, schema: s.optional(s.float64()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsProductsProductSchema },
        errorFactory: Products.ProductsPatch779E4Af5Error,
      },
      options,
    );
  }

  /**
   * Create a new product
   *
   * @returns Created indicates that the request resulted in a new resource created before the
   * response was sent.
   *
   * @throws {@link Products.ProductsPost37Ad3De4Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  productsPost37Ad3De4(
    request: Products.ProductsPost37Ad3De4Request = {},
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsProductsProduct, Products.ProductsPost37Ad3De4Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/Products"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "cost", value: request.cost, schema: s.optional(s.float64()) },
            { name: "createDate", value: request.createDate, schema: s.optional(s.dateTime()) },
            { name: "editDate", value: request.editDate, schema: s.optional(s.dateTime()) },
            { name: "itemNumber", value: request.itemNumber, schema: s.optional(s.string()) },
            { name: "price", value: request.price, schema: s.optional(s.float64()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsProductsProductSchema },
        errorFactory: Products.ProductsPost37Ad3De4Error,
      },
      options,
    );
  }

  /**
   * Update an already existing product
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Products.ProductsPut90182304Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  productsPut90182304(
    request: Products.ProductsPut90182304Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsProductsProduct, Products.ProductsPut90182304Error> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/api/Products/{id}"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.idTemplate, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "id", value: request.id, schema: s.optional(s.string()) },
            { name: "name", value: request.name, schema: s.optional(s.string()) },
            { name: "cost", value: request.cost, schema: s.optional(s.float64()) },
            { name: "createDate", value: request.createDate, schema: s.optional(s.dateTime()) },
            { name: "editDate", value: request.editDate, schema: s.optional(s.dateTime()) },
            { name: "itemNumber", value: request.itemNumber, schema: s.optional(s.string()) },
            { name: "price", value: request.price, schema: s.optional(s.float64()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: actWebApiModelsProductsProductSchema },
        errorFactory: Products.ProductsPut90182304Error,
      },
      options,
    );
  }
}

export namespace Products {
  export type ProductsDelete8Eb4A086Request = {
    /** The unique identifier (id) for a given product. */
    id: string;
  };

  export class ProductsDelete8Eb4A086Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ProductsDelete8Eb4A086Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ProductsGet00075A29Request = {
    /** The unique identifier (id) for a given product. */
    id: string;
  };

  export class ProductsGet00075A29Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ProductsGet00075A29Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class ProductsGetC9A89283Error extends ApiError {
    declare readonly payload: Declared<"error401", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ProductsGetC9A89283Error> = [
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ProductsPatch779E4Af5Request = {
    /** The unique identifier (id) for a given product. */
    idTemplate: string;
    /** A unique identifier (id) for a given product. */
    id?: string;
    /** The name of the product. */
    name?: string;
    /** The cost of the product. */
    cost?: number;
    /** The date that the product was created. */
    createDate?: Date;
    /** The date that the opportunity product was lasted modified. */
    editDate?: Date;
    /** A item number assigned to this opportunity product. */
    itemNumber?: string;
    /** The price of the opportunity product. */
    price?: number;
  };

  export class ProductsPatch779E4Af5Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ProductsPatch779E4Af5Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ProductsPost37Ad3De4Request = {
    /** A unique identifier (id) for a given product. */
    id?: string;
    /** The name of the product. */
    name?: string;
    /** The cost of the product. */
    cost?: number;
    /** The date that the product was created. */
    createDate?: Date;
    /** The date that the opportunity product was lasted modified. */
    editDate?: Date;
    /** A item number assigned to this opportunity product. */
    itemNumber?: string;
    /** The price of the opportunity product. */
    price?: number;
  };

  export class ProductsPost37Ad3De4Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ProductsPost37Ad3De4Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ProductsPut90182304Request = {
    /** The unique identifier (id) for a given product. */
    idTemplate: string;
    /** A unique identifier (id) for a given product. */
    id?: string;
    /** The name of the product. */
    name?: string;
    /** The cost of the product. */
    cost?: number;
    /** The date that the product was created. */
    createDate?: Date;
    /** The date that the opportunity product was lasted modified. */
    editDate?: Date;
    /** A item number assigned to this opportunity product. */
    itemNumber?: string;
    /** The price of the opportunity product. */
    price?: number;
  };

  export class ProductsPut90182304Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ProductsPut90182304Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
