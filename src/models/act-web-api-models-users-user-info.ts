import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsUsersUserInfo = {
  id?: string;
  username?: string;
  role?: string;
  displayName?: string;
  email?: string;
  firstName?: string;
  lastLogOnDate?: Date;
  lastName?: string;
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersUserInfoSchema: Schema<ActWebApiModelsUsersUserInfo> =
  s.object<ActWebApiModelsUsersUserInfo>(
    {
      id: s.optional(s.string()),
      username: s.optional(s.string()),
      role: s.optional(s.string()),
      displayName: s.optional(s.string()),
      email: s.optional(s.string()),
      firstName: s.optional(s.string()),
      lastLogOnDate: s.optional(s.dateTime()),
      lastName: s.optional(s.string()),
      status: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
