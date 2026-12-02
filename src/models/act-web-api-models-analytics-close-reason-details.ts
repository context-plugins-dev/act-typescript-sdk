import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsAnalyticsCloseReasonDetails = {
  oppId?: string;
  oppName?: string;
  status?: string;
  closeReason?: string;
  actualValue?: number;
  actualCloseDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAnalyticsCloseReasonDetailsSchema: Schema<ActWebApiModelsAnalyticsCloseReasonDetails> =
  s.object<ActWebApiModelsAnalyticsCloseReasonDetails>(
    {
      oppId: s.optional(s.string()),
      oppName: s.optional(s.string()),
      status: s.optional(s.string()),
      closeReason: s.optional(s.string()),
      actualValue: s.optional(s.float64()),
      actualCloseDate: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
