import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Definition for creating a new custom table (custom entity). */
export type ActWebApiModelsMetaDataSchemaNewCustomTable = {
  /**
   * The technical name of the custom table. Becomes the physical table CUST_&lt;NAME&gt; and
   * primary key &lt;NAME&gt;ID (normalized to upper case). Letters, digits, and underscores only;
   * must begin with a letter or underscore. Maximum 27 characters (the framework prepends a
   * 5-character "CUST_" prefix).
   */
  name: string;
  /**
   * The user-facing display name of the custom table (the APC tab label). Stored verbatim. Maximum
   * 32 characters.
   */
  displayName: string;
  /** An optional description of the custom table. Maximum 128 characters. */
  description?: string;
  /** Indicates whether the custom table is visible in the Define Fields UI. */
  isDefineField?: boolean;
  /**
   * Optional parent entities to link this custom table to: Contacts, Groups, Companies,
   * Opportunities. When empty, a standalone top-level custom table is created; otherwise a
   * sub-entity is created with a many-to-many junction table to each named parent.
   */
  parentEntities?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const actWebApiModelsMetaDataSchemaNewCustomTableProperties: s.Shape<ActWebApiModelsMetaDataSchemaNewCustomTable> =
  {
    name: s.string(),
    displayName: s.string(),
    description: s.optional(s.string()),
    isDefineField: s.optional(s.boolean()),
    parentEntities: s.optional(s.array(s.string())),
  };

export const actWebApiModelsMetaDataSchemaNewCustomTableInternalSchema: Schema<ActWebApiModelsMetaDataSchemaNewCustomTable> =
  s.object<ActWebApiModelsMetaDataSchemaNewCustomTable>(
    actWebApiModelsMetaDataSchemaNewCustomTableProperties,
    { additionalProperties: s.json() },
  );

export const actWebApiModelsMetaDataSchemaNewCustomTableSchema: Schema<ActWebApiModelsMetaDataSchemaNewCustomTable> =
  s.lazySchema(() =>
    s.object<ActWebApiModelsMetaDataSchemaNewCustomTable>(
      {
        ...actWebApiModelsMetaDataSchemaNewCustomTableProperties,
        name: s.string().check(s.minLength(0), s.maxLength(27), s.pattern("^[A-Za-z_][A-Za-z0-9_]*$")),
        displayName: s.string().check(s.minLength(0), s.maxLength(32), s.pattern("^.*\\S.*$")),
        description: s.optional(s.string().check(s.minLength(0), s.maxLength(128))),
      },
      { additionalProperties: s.json() },
    ),
  );
