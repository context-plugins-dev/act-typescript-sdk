import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Assign contacts request model. */
export type ActWebApiModelsCompaniesCompanyListRequest = {
  /** List of contact identifiers. */
  companies?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsCompaniesCompanyListRequestSchema: Schema<ActWebApiModelsCompaniesCompanyListRequest> =
  s.object<ActWebApiModelsCompaniesCompanyListRequest>(
    {
      companies: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
