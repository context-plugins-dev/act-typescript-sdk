import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsActivitiesActivityPriority = {
  /** Gets the unique identifier */
  id?: number;
  /** Gets the textual name. */
  name?: string;
  /** Gets brief description of this activity priority. */
  description?: string;
  /** Indicates that the priority is active. */
  isActive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsActivitiesActivityPrioritySchema: Schema<ActWebApiModelsActivitiesActivityPriority> =
  s.object<ActWebApiModelsActivitiesActivityPriority>(
    {
      id: s.optional(s.int()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      isActive: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
