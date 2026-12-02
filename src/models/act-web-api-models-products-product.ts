import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** This class describes a particular product. */
export type ActWebApiModelsProductsProduct = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsProductsProductSchema: Schema<ActWebApiModelsProductsProduct> =
  s.object<ActWebApiModelsProductsProduct>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      cost: s.optional(s.float64()),
      createDate: s.optional(s.dateTime()),
      editDate: s.optional(s.dateTime()),
      itemNumber: s.optional(s.string()),
      price: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
