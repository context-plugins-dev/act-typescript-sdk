import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A territory where this phone format mask is uses. */
export type ActWebApiModelsGeographicsCountryActWebApiModelsGeographicsMask = {
  /** The unique identifier (id) for this country. */
  id?: string;
  /** The country's given name. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsGeographicsCountryActWebApiModelsGeographicsMaskSchema: Schema<ActWebApiModelsGeographicsCountryActWebApiModelsGeographicsMask> =
  s.object<ActWebApiModelsGeographicsCountryActWebApiModelsGeographicsMask>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
