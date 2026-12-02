import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** This model is used to create a database backup file. */
export type ActWebApiModelsDatabaseDatabaseBackupUser = {
  /** An Act! user that has administrative privileges */
  username?: string;
  /** The password that will be used to secure the database basckup file. */
  password?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsDatabaseDatabaseBackupUserSchema: Schema<ActWebApiModelsDatabaseDatabaseBackupUser> =
  s.object<ActWebApiModelsDatabaseDatabaseBackupUser>(
    {
      username: s.optional(s.string()),
      password: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
