import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsListsXmlValue = {
  type?: string;
  dataItem?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsListsXmlValueSchema: Schema<ActWebApiModelsListsXmlValue> =
  s.object<ActWebApiModelsListsXmlValue>(
    {
      type: s.optional(s.string()),
      dataItem: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
