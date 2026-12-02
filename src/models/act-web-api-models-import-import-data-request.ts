import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsImportResolvedMappingSchema,
  type ActWebApiModelsImportResolvedMapping,
} from "./act-web-api-models-import-resolved-mapping.js";
import { entityTypeSchema, type EntityType } from "./entity-type.js";

export type ActWebApiModelsImportImportDataRequest = {
  mappings?: ActWebApiModelsImportResolvedMapping[];
  hasHeaders?: boolean;
  contentType?: string;
  entityType?: EntityType;
  tempFilePath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsImportImportDataRequestSchema: Schema<ActWebApiModelsImportImportDataRequest> =
  s.object<ActWebApiModelsImportImportDataRequest>(
    {
      mappings: s.optional(s.array(s.lazy(() => actWebApiModelsImportResolvedMappingSchema))),
      hasHeaders: s.optional(s.boolean()),
      contentType: s.optional(s.string()),
      entityType: s.optional(s.lazy(() => entityTypeSchema)),
      tempFilePath: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
