import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A nation with its own government, occupying a particular territory. */
export type ActWebApiModelsGeographicsCountry = {
  /** The unique identifier (id) for this country. */
  id?: string;
  /** The country's given name. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsGeographicsCountrySchema: Schema<ActWebApiModelsGeographicsCountry> =
  s.object<ActWebApiModelsGeographicsCountry>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
