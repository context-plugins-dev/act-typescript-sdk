import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsUsersHyperLinksSchema,
  type ActWebApiModelsUsersHyperLinks,
} from "./act-web-api-models-users-hyper-links.js";

export type ActWebApiModelsUsersWebInfo = {
  id?: string;
  name?: string;
  hyperLinks?: ActWebApiModelsUsersHyperLinks[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersWebInfoSchema: Schema<ActWebApiModelsUsersWebInfo> =
  s.object<ActWebApiModelsUsersWebInfo>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      hyperLinks: s.optional(s.array(s.lazy(() => actWebApiModelsUsersHyperLinksSchema))),
    },
    { additionalProperties: s.json() },
  );
