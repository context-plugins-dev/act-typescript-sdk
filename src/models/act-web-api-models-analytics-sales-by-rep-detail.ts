import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsSalesByRepDetail = {
  oppName?: string;
  repName?: string;
  oppValue?: number;
  closedDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsSalesByRepDetailSchema: Schema<ActWebApiModelsAnalyticsSalesByRepDetail> =
  s.object<ActWebApiModelsAnalyticsSalesByRepDetail>(
    {
      oppName: s.optional(s.string()),
      repName: s.optional(s.string()),
      oppValue: s.optional(s.float64()),
      closedDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
