import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsTasksClearResultType = {
  /** This unique identifier (HistoryTypeId) for a given history type. */
  id?: number;
  /** This defines the type of history event at which it will be known. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTasksClearResultTypeSchema: Schema<ActWebApiModelsTasksClearResultType> =
  s.object<ActWebApiModelsTasksClearResultType>(
    {
      id: s.optional(s.int()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
