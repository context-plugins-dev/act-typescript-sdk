import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsDatabaseDatabaseBackupInfo = {
  fileName?: string;
  submitted?: string;
  created?: string;
  isUploaded?: boolean;
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsDatabaseDatabaseBackupInfoSchema: Schema<ActWebApiModelsDatabaseDatabaseBackupInfo> =
  s.object<ActWebApiModelsDatabaseDatabaseBackupInfo>(
    {
      fileName: s.optional(s.string()),
      submitted: s.optional(s.string()),
      created: s.optional(s.string()),
      isUploaded: s.optional(s.boolean()),
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
