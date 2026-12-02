import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsCompaniesEmbeddedCompanySchema,
  type ActWebApiModelsCompaniesEmbeddedCompany,
} from "./act-web-api-models-companies-embedded-company.js";
import {
  actWebApiModelsContactsEmbeddedContactSchema,
  type ActWebApiModelsContactsEmbeddedContact,
} from "./act-web-api-models-contacts-embedded-contact.js";
import {
  actWebApiModelsGroupsEmbeddedGroupSchema,
  type ActWebApiModelsGroupsEmbeddedGroup,
} from "./act-web-api-models-groups-embedded-group.js";
import {
  actWebApiModelsOpportunitiesEmbeddedOpportunitySchema,
  type ActWebApiModelsOpportunitiesEmbeddedOpportunity,
} from "./act-web-api-models-opportunities-embedded-opportunity.js";

/** Represents the base properties of a custom table. */
export type ActWebApiModelsCustomEntity = {
  /** The unique identifier (id) for this custom entity. */
  id?: string;
  /** List of companies that are associated to this custom entity. */
  companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
  /** List of contacts that are associated to this custom entity. */
  contacts?: ActWebApiModelsContactsEmbeddedContact[];
  /** List of groups that are associated to this custom entity. */
  groups?: ActWebApiModelsGroupsEmbeddedGroup[];
  /** List of opportunity that are associated to this custom entity. */
  opportunity?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
  /** The date that this record was created. */
  created?: Date;
  /** The date that this record was edited. */
  edited?: Date;
  /** The user's name that last editied this record. */
  editedBy?: string;
  /** The user's name that owners this record. */
  recordOwner?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsCustomEntitySchema: Schema<ActWebApiModelsCustomEntity> =
  s.object<ActWebApiModelsCustomEntity>(
    {
      id: s.optional(s.string()),
      companies: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
      contacts: s.optional(s.array(s.lazy(() => actWebApiModelsContactsEmbeddedContactSchema))),
      groups: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
      opportunity: s.optional(s.array(s.lazy(() => actWebApiModelsOpportunitiesEmbeddedOpportunitySchema))),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      editedBy: s.optional(s.string()),
      recordOwner: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
