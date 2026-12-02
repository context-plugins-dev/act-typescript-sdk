import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsGeographicsCountry1Schema,
  type ActWebApiModelsGeographicsCountry1,
} from "./act-web-api-models-geographics-country1.js";

export type ActWebApiModelsGeographicsMask = {
  /** The unique identifier (id) for this phone format mask. */
  id?: string;
  /** A territory where this phone format mask is uses. */
  country?: ActWebApiModelsGeographicsCountry1;
  /** Indicates that this mask is the default phone format mask. */
  default?: boolean;
  /** The mask that is used to format the phone number. */
  format?: string;
  /** Indicates that this mask is in an active state or not. */
  isActive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsGeographicsMaskSchema: Schema<ActWebApiModelsGeographicsMask> =
  s.object<ActWebApiModelsGeographicsMask>(
    {
      id: s.optional(s.string()),
      country: s.optional(s.lazy(() => actWebApiModelsGeographicsCountry1Schema)),
      default: s.optional(s.boolean()),
      format: s.optional(s.string()),
      isActive: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
