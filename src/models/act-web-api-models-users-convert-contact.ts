import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsUsersPermissionSchema,
  type ActWebApiModelsUsersPermission,
} from "./act-web-api-models-users-permission.js";
import {
  statusActWebApiUsersApiSchema,
  type StatusActWebApiUsersApi,
} from "./status-act-web-api-users-api.js";

/** Create a new user account */
export type ActWebApiModelsUsersConvertContact = {
  /** A unique login id */
  username?: string;
  /** The password used to login */
  password?: string;
  roleName?: string;
  status?: StatusActWebApiUsersApi;
  mustChangePassword?: boolean;
  canChangePassword?: boolean;
  passwordExpires?: boolean;
  permissions?: ActWebApiModelsUsersPermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersConvertContactSchema: Schema<ActWebApiModelsUsersConvertContact> =
  s.object<ActWebApiModelsUsersConvertContact>(
    {
      username: s.optional(s.string()),
      password: s.optional(s.string()),
      roleName: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusActWebApiUsersApiSchema)),
      mustChangePassword: s.optional(s.boolean()),
      canChangePassword: s.optional(s.boolean()),
      passwordExpires: s.optional(s.boolean()),
      permissions: s.optional(s.array(s.lazy(() => actWebApiModelsUsersPermissionSchema))),
    },
    { additionalProperties: s.json() },
  );
