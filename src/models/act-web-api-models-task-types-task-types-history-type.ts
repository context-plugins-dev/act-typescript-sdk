import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clearTypeSchema, type ClearType } from "./clear-type.js";

export type ActWebApiModelsTaskTypesTaskTypesHistoryType = {
  id?: number;
  /** Gets the name of this history type. */
  name?: string;
  /** Gets brief description of this history type. */
  description?: string;
  clearType?: ClearType;
  /** Indicates that this history type is default. */
  isDefault?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema: Schema<ActWebApiModelsTaskTypesTaskTypesHistoryType> =
  s.object<ActWebApiModelsTaskTypesTaskTypesHistoryType>(
    {
      id: s.optional(s.int()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      clearType: s.optional(s.lazy(() => clearTypeSchema)),
      isDefault: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
