import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsUsersUserInfoSchema,
  type ActWebApiModelsUsersUserInfo,
} from "./act-web-api-models-users-user-info.js";

export type ActWebApiModelsTeamsTeam = {
  id?: string;
  name?: string;
  description?: string;
  roster?: ActWebApiModelsUsersUserInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsTeamsTeamSchema: Schema<ActWebApiModelsTeamsTeam> =
  s.object<ActWebApiModelsTeamsTeam>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      roster: s.optional(s.array(s.lazy(() => actWebApiModelsUsersUserInfoSchema))),
    },
    { additionalProperties: s.json() },
  );
