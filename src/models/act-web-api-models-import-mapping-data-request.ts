import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsImportMappingDataRequest = {
  /** Array of headers to map with fields */
  headers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsImportMappingDataRequestSchema: Schema<ActWebApiModelsImportMappingDataRequest> =
  s.object<ActWebApiModelsImportMappingDataRequest>(
    {
      headers: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
