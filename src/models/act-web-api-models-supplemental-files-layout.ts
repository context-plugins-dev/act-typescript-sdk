import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { entitySchema, type Entity } from "./entity.js";

export type ActWebApiModelsSupplementalFilesLayout = {
  /**
   * The record type is the entity (Company, Contact, Group, Opportunity) that the layout definition
   * represents.
   */
  entity?: Entity;
  /** The name of the layout file. */
  fileName?: string;
  /** The default layout. */
  isDefault?: boolean;
  /** The date and time of the last modification. */
  lastEdit?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsSupplementalFilesLayoutSchema: Schema<ActWebApiModelsSupplementalFilesLayout> =
  s.object<ActWebApiModelsSupplementalFilesLayout>(
    {
      entity: s.optional(s.lazy(() => entitySchema)),
      fileName: s.optional(s.string()),
      isDefault: s.optional(s.boolean()),
      lastEdit: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
