import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsSalesByProductDetail = {
  oppName?: string;
  productName?: string;
  productValue?: number;
  closedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsSalesByProductDetailSchema: Schema<ActWebApiModelsAnalyticsSalesByProductDetail> =
  s.object<ActWebApiModelsAnalyticsSalesByProductDetail>(
    {
      oppName: s.optional(s.string()),
      productName: s.optional(s.string()),
      productValue: s.optional(s.float64()),
      closedDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
