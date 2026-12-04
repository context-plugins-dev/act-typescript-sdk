import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** This class describes a particular product that is associated with an opportunity. */
export type ActWebApiModelsOpportunitiesOpportunityProduct = {
  /** A unique identifier (id) for a given opportunity product. */
  id?: string;
  /** The name of the opportunity product. */
  name?: string;
  /** The cost of the opportunity product. */
  cost?: number;
  /** The date that the opportunity product was created. */
  createDate?: Date;
  /** The opportunity product's discounted percentage (ignore on updates). */
  discount?: number;
  /** The discounted price of the opportunity product. */
  discountPrice?: number;
  /** The date that the opportunity product was lasted modified. */
  editDate?: Date;
  /** A item number assigned to this opportunity product. */
  itemNumber?: string;
  /** A unique identifier (id) for a given opportunity. */
  opportunityId?: string;
  /** The price of the opportunity product. */
  price?: number;
  /** A unique identifier (id) for a given product. */
  productId?: string;
  /** The quantity of opportunity products. */
  quantity?: number;
  /** The quantity of opportunity products. */
  type?: string;
  /** The total pricie of the opportunity product (adjusted price * quantity). */
  total?: number;
  /** Define is product linked with Quickbooks Product */
  isQuickbooksProduct?: boolean;
  customFields?: Record<string, Record<string, unknown>>;
  created?: Date;
  edited?: Date;
  editedBy?: string;
  recordManager?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsOpportunitiesOpportunityProductSchema: Schema<ActWebApiModelsOpportunitiesOpportunityProduct> =
  s.object<ActWebApiModelsOpportunitiesOpportunityProduct>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      cost: s.optional(s.float64()),
      createDate: s.optional(s.dateTime()),
      discount: s.optional(s.float64()),
      discountPrice: s.optional(s.float64()),
      editDate: s.optional(s.dateTime()),
      itemNumber: s.optional(s.string()),
      opportunityId: s.optional(s.string()),
      price: s.optional(s.float64()),
      productId: s.optional(s.string()),
      quantity: s.optional(s.float64()),
      type: s.optional(s.string()),
      total: s.optional(s.float64()),
      isQuickbooksProduct: s.optional(s.boolean()),
      customFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      editedBy: s.optional(s.string()),
      recordManager: s.optional(s.string()),
      _keysMap: {
        opportunityId: "opportunityID",
        productId: "productID",
      },
    },
    { additionalProperties: s.json() },
  );
