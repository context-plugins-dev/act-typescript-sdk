import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsActivitiesEmbededActivityContact = {
  /** A unique identifier that represents the attendee. */
  id?: string;
  /** The name of the attendee. */
  displayName?: string;
  /** The name of the attendee. */
  emailAddress?: string;
  /** The name of the attendee. */
  isInvited?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsActivitiesEmbededActivityContactSchema: Schema<ActWebApiModelsActivitiesEmbededActivityContact> =
  s.object<ActWebApiModelsActivitiesEmbededActivityContact>(
    {
      id: s.optional(s.string()),
      displayName: s.optional(s.string()),
      emailAddress: s.optional(s.string()),
      isInvited: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
