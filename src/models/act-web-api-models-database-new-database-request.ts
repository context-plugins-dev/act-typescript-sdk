import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The database name must begin with a letter, consists only of letters, numbers, and underscore
 * characters.
 */
export type ActWebApiModelsDatabaseNewDatabaseRequest = {
  /**
   * Database name (no spaces, punctuation, and must begin with a letter) Maximum length is 32
   * characters.
   */
  databaseName: string;
  /** The database administrator */
  username: string;
  /** The database administrator's password. */
  password: string;
  /** Database will be a shared */
  shared?: boolean;
  /**
   * The currency format that will be used (default if not supplied). api/multilanguage/currencies
   * -- (DisplayText)
   */
  currency?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const actWebApiModelsDatabaseNewDatabaseRequestProperties: s.Shape<ActWebApiModelsDatabaseNewDatabaseRequest> =
  {
    databaseName: s.string(),
    username: s.string(),
    password: s.string(),
    shared: s.optional(s.boolean()),
    currency: s.optional(s.string()),
  };

export const actWebApiModelsDatabaseNewDatabaseRequestInternalSchema: Schema<ActWebApiModelsDatabaseNewDatabaseRequest> =
  s.object<ActWebApiModelsDatabaseNewDatabaseRequest>(actWebApiModelsDatabaseNewDatabaseRequestProperties, {
    additionalProperties: s.json(),
  });

export const actWebApiModelsDatabaseNewDatabaseRequestSchema: Schema<ActWebApiModelsDatabaseNewDatabaseRequest> =
  s.lazySchema(() =>
    s.object<ActWebApiModelsDatabaseNewDatabaseRequest>(
      {
        ...actWebApiModelsDatabaseNewDatabaseRequestProperties,
        databaseName: s.string().check(s.minLength(0), s.maxLength(32)),
      },
      { additionalProperties: s.json() },
    ),
  );
