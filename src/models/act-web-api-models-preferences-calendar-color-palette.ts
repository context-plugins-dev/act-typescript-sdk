import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type ActWebApiModelsPreferencesCalendarColorPalette = {
  name?: Name;
  hex?: string;
  /**
   * Stands for "Red Green Blue." RGB refers to three hues of light that can be mixed together to
   * create different colors.
   */
  rgb?: string;
  /**
   * Stands for "Cyan Magenta Yellow Black." These are the four basic colors used for printing color
   * images.
   */
  cmyk?: string;
  /** HSV (hue, saturation, value). */
  hsv?: string;
  /** HSL (hue, saturation, lighting). */
  hsl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsPreferencesCalendarColorPaletteSchema: Schema<ActWebApiModelsPreferencesCalendarColorPalette> =
  s.object<ActWebApiModelsPreferencesCalendarColorPalette>(
    {
      name: s.optional(s.lazy(() => nameSchema)),
      hex: s.optional(s.string()),
      rgb: s.optional(s.string()),
      cmyk: s.optional(s.string()),
      hsv: s.optional(s.string()),
      hsl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
