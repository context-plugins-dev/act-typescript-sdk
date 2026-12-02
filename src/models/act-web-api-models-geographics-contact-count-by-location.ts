import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A nation with its own government, occupying a particular territory. */
export type ActWebApiModelsGeographicsContactCountByLocation = {
  /** A nation with its own government, occupying a particular territory. */
  countryName?: string;
  /** A code of letters and digits added to a postal address to aid in the sorting of mail. */
  postalCode?: string;
  /**
   * The angular distance of a place north or south of the earth's equator, or of a celestial object
   * north or south of the celestial equator, usually expressed in degrees and minutes.
   */
  latitude?: number;
  /**
   * The angular distance of a place east or west of the meridian at Greenwich, England, or west of
   * the standard meridian of a celestial object, usually expressed in degrees and minutes.
   */
  longitude?: number;
  /** Total number of contacts for a given location. */
  contactCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsGeographicsContactCountByLocationSchema: Schema<ActWebApiModelsGeographicsContactCountByLocation> =
  s.object<ActWebApiModelsGeographicsContactCountByLocation>(
    {
      countryName: s.optional(s.string()),
      postalCode: s.optional(s.string()),
      latitude: s.optional(s.float64()),
      longitude: s.optional(s.float64()),
      contactCount: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
