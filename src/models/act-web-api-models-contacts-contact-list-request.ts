import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Assign contacts request model. */
export type ActWebApiModelsContactsContactListRequest = {
  /** List of contact identifiers. */
  contacts?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsContactsContactListRequestSchema: Schema<ActWebApiModelsContactsContactListRequest> =
  s.object<ActWebApiModelsContactsContactListRequest>(
    {
      contacts: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
