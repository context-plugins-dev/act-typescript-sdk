import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsContactsEmbeddedContact = {
  id?: string;
  displayName?: string;
  /** AS-1763 - API: Expose Opportunity Company name for use in Companion, removed [JsonIgnore] */
  company?: string;
  /** Invited contact flag */
  isInvited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsContactsEmbeddedContactSchema: Schema<ActWebApiModelsContactsEmbeddedContact> =
  s.object<ActWebApiModelsContactsEmbeddedContact>(
    {
      id: s.optional(s.string()),
      displayName: s.optional(s.string()),
      company: s.optional(s.string()),
      isInvited: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
