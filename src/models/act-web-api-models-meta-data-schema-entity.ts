import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiModelsMetaDataSchemaEntity = {
  id?: string;
  name?: string;
  displayName?: string;
  isCustom?: boolean;
  recordType?: string;
  parents?: string;
  createUserId?: string;
  createDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsMetaDataSchemaEntitySchema: Schema<ActWebApiModelsMetaDataSchemaEntity> =
  s.object<ActWebApiModelsMetaDataSchemaEntity>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      displayName: s.optional(s.string()),
      isCustom: s.optional(s.boolean()),
      recordType: s.optional(s.string()),
      parents: s.optional(s.string()),
      createUserId: s.optional(s.string()),
      createDate: s.optional(s.dateTime()),
      _keysMap: {
        createUserId: "createUserID",
      },
    },
    { additionalProperties: s.json() },
  );
