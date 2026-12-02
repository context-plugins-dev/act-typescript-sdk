import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** A company is any entity that engages in business. */
export type ActWebApiModelsCompaniesSubCompany = {
  /** The unique identifier (id) for this company. */
  id?: string;
  /** The company's given name. */
  name?: string;
  /** The unique identifier (id) of the parent company. */
  rootParentId?: string;
  /** The unique identifier (id) of the parent company. */
  parentId?: string;
  /** This readonly property indicates that this company has divisions. */
  hasDivisions?: boolean;
  /** The positional level of where this company lays within a company hierarchy. */
  hierarchyLevel?: number;
  /** List of divisions (sub-companies) that are associated to this opportunity entity. */
  divisions?: ActWebApiModelsCompaniesSubCompany[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsCompaniesSubCompanySchema: Schema<ActWebApiModelsCompaniesSubCompany> =
  s.object<ActWebApiModelsCompaniesSubCompany>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      rootParentId: s.optional(s.string()),
      parentId: s.optional(s.string()),
      hasDivisions: s.optional(s.boolean()),
      hierarchyLevel: s.optional(s.int()),
      divisions: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesSubCompanySchema))),
      _keysMap: {
        rootParentId: "rootParentID",
        parentId: "parentID",
      },
    },
    { additionalProperties: s.json() },
  );
