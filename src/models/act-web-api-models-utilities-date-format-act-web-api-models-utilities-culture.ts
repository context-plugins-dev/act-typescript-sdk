import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The Culture */
export type ActWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCulture = {
  /** Gets the custom format string for a long date and long time value. */
  fullDateTimePattern?: string;
  /** Gets the custom format string for a long date value. */
  longDatePattern?: string;
  /** Gets the custom format string for a long time value. */
  longTimePattern?: string;
  /** Gets the custom format string for a short date value. */
  shortDatePattern?: string;
  /** Gets the custom format string for a short time value. */
  shortTimePattern?: string;
  /** Gets the custom format string for a sortable date and time value. */
  sortableDateTimePattern?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCultureSchema: Schema<ActWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCulture> =
  s.object<ActWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCulture>(
    {
      fullDateTimePattern: s.optional(s.string()),
      longDatePattern: s.optional(s.string()),
      longTimePattern: s.optional(s.string()),
      shortDatePattern: s.optional(s.string()),
      shortTimePattern: s.optional(s.string()),
      sortableDateTimePattern: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
