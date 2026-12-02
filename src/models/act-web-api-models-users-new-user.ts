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
export type ActWebApiModelsUsersNewUser = {
  /** A unique login id */
  username?: string;
  /** The password used to login */
  password?: string;
  /** Represents the first name of a contact name. */
  firstName?: string;
  /** Represents the middle name of a contact name. */
  middleName?: string;
  /** Represents the last name of a contact name. */
  lastName?: string;
  /** Represents the first name prefix of a contact name. */
  namePrefix?: string;
  /** Represents the suffix of a contact name. */
  nameSuffix?: string;
  /**
   * The first name, any middle names, and surname of a contact. This may also include name prefixes
   * and sufixes that are defined within Act!
   */
  fullName?: string;
  /** Represents the salutation of the contact name */
  salutation?: string;
  roleName?: string;
  status?: StatusActWebApiUsersApi;
  mustChangePassword?: boolean;
  canChangePassword?: boolean;
  passwordExpires?: boolean;
  permissions?: ActWebApiModelsUsersPermission[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUsersNewUserSchema: Schema<ActWebApiModelsUsersNewUser> =
  s.object<ActWebApiModelsUsersNewUser>(
    {
      username: s.optional(s.string()),
      password: s.optional(s.string()),
      firstName: s.optional(s.string()),
      middleName: s.optional(s.string()),
      lastName: s.optional(s.string()),
      namePrefix: s.optional(s.string()),
      nameSuffix: s.optional(s.string()),
      fullName: s.optional(s.string()),
      salutation: s.optional(s.string()),
      roleName: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusActWebApiUsersApiSchema)),
      mustChangePassword: s.optional(s.boolean()),
      canChangePassword: s.optional(s.boolean()),
      passwordExpires: s.optional(s.boolean()),
      permissions: s.optional(s.array(s.lazy(() => actWebApiModelsUsersPermissionSchema))),
    },
    { additionalProperties: s.json() },
  );
