import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The company's shipping address. */
export type ActWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaa = {
  /** Primary street address */
  line1?: string;
  /** Secondary street address */
  line2?: string;
  /** Miscellaneous street address */
  line3?: string;
  /** An inhabited place of greater size, population, or importance than a town or village. */
  city?: string;
  /** A nation or territory considered as an organized political community under one government. */
  state?: string;
  /** A code of letters and digits added to a postal address to aid in the sorting of mail. */
  postalCode?: string;
  /** A nation with its own government, occupying a particular territory. */
  country?: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaaSchema: Schema<ActWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaa> =
  s.object<ActWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaa>(
    {
      line1: s.optional(s.string()),
      line2: s.optional(s.string()),
      line3: s.optional(s.string()),
      city: s.optional(s.string()),
      state: s.optional(s.string()),
      postalCode: s.optional(s.string()),
      country: s.optional(s.string()),
      latitude: s.optional(s.float64()),
      longitude: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
