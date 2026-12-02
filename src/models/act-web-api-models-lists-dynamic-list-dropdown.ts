import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsListsDynamicListDropdown = {
  /** The name of the dropdown list. */
  name?: string;
  /** If values can be added outside of what is defined in the list. */
  isEditable?: boolean;
  /** The value items of the dropdown list. */
  items?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsListsDynamicListDropdownSchema: Schema<ActWebApiModelsListsDynamicListDropdown> =
  s.object<ActWebApiModelsListsDynamicListDropdown>(
    {
      name: s.optional(s.string()),
      isEditable: s.optional(s.boolean()),
      items: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
