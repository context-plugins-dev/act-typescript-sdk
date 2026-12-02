import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Anchor tags associated with an entity. */
export type ActWebApiModelsUsersHyperLinks = {
  id?: string;
  /** Name of the anchor link tag */
  name?: string;
  /** Specifies the URL of the page the link will redirect to. */
  href?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersHyperLinksSchema: Schema<ActWebApiModelsUsersHyperLinks> =
  s.object<ActWebApiModelsUsersHyperLinks>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      href: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
