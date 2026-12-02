import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** An opportunity entity that displayed as a sub-child to a parent entity. */
export type ActWebApiModelsOpportunitiesEmbeddedOpportunity = {
  /** Gets a unique identifier (id) for a given opportunity. */
  id?: string;
  /** Gets the name of the opportunity. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsOpportunitiesEmbeddedOpportunitySchema: Schema<ActWebApiModelsOpportunitiesEmbeddedOpportunity> =
  s.object<ActWebApiModelsOpportunitiesEmbeddedOpportunity>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
