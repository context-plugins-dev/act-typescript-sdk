import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A company entity that displayed as a sub-child to a parent entity. */
export type ActWebApiModelsCompaniesEmbeddedCompany = {
  /** Gets a unique identifier (id) for a given company. */
  id?: string;
  /** Gets the name of the company. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsCompaniesEmbeddedCompanySchema: Schema<ActWebApiModelsCompaniesEmbeddedCompany> =
  s.object<ActWebApiModelsCompaniesEmbeddedCompany>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
