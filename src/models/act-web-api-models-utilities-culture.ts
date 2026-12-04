import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCultureSchema,
  type ActWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCulture,
} from "./act-web-api-models-utilities-date-format-act-web-api-models-utilities-culture.js";

/** Provides information about the current culture. */
export type ActWebApiModelsUtilitiesCulture = {
  /** Gets the full localized culture name. */
  displayName?: string;
  /** Gets the culture name in the format languagecode2-country/regioncode2. */
  name?: string;
  /**
   * Gets the culture name, consisting of the language, the country/region, and the optional script,
   * that the culture is set to display.
   */
  nativeName?: string;
  /**
   * Gets the ISO 639-2 three-letter code for the language of the current
   * System.Globalization.CultureInfo.
   */
  threeLetterIsoLanguageName?: string;
  /**
   * Gets the ISO 639-1 two-letter code for the language of the current
   * System.Globalization.CultureInfo.
   */
  twoLetterIsoLanguageName?: string;
  /** The Culture */
  dateTimeFormat?: ActWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCulture;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUtilitiesCultureSchema: Schema<ActWebApiModelsUtilitiesCulture> =
  s.object<ActWebApiModelsUtilitiesCulture>(
    {
      displayName: s.optional(s.string()),
      name: s.optional(s.string()),
      nativeName: s.optional(s.string()),
      threeLetterIsoLanguageName: s.optional(s.string()),
      twoLetterIsoLanguageName: s.optional(s.string()),
      dateTimeFormat: s.optional(
        s.lazy(() => actWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCultureSchema),
      ),
      _keysMap: {
        threeLetterIsoLanguageName: "threeLetterISOLanguageName",
        twoLetterIsoLanguageName: "twoLetterISOLanguageName",
      },
    },
    { additionalProperties: s.json() },
  );
