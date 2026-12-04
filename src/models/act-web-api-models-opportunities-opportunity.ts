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
  actWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunitySchema,
  type ActWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunity,
} from "./act-web-api-models-opportunities-stage-act-web-api-models-opportunities-opportunity.js";
import {
  statusActWebApiModelsOpportunitiesOpportunitySchema,
  type StatusActWebApiModelsOpportunitiesOpportunity,
} from "./status-act-web-api-models-opportunities-opportunity.js";

/** A contact or company which has been qualified. */
export type ActWebApiModelsOpportunitiesOpportunity = {
  /** A unique identifier that represents a potential piece of business. */
  id?: string;
  /** The name of an opportunity. */
  name?: string;
  /** The date that the opportunity as closed. */
  actualCloseDate?: Date;
  /** List of companies that are associated to this opportunity entity. */
  companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
  /** Gets the name of the competitor for this opportunity. */
  competitor?: string;
  /** The names of the contacts associated with this opportunity. */
  contactNames?: string;
  /** List of contacts that are associated to this opportunity entity. */
  contacts?: ActWebApiModelsContactsEmbeddedContact[];
  /** The name of the creator of this opportunity. */
  creator?: string;
  /** The number of days this opportunity has been opened. */
  daysOpen?: number;
  /** the number of days this opportunity has been in a given stage. */
  daysInStage?: number;
  /** The date the opportunity is expected to be closed. */
  estimatedCloseDate?: Date;
  /** The date the opportunity stage started. */
  stageStartDate?: Date;
  /** Represents the net sales less the cost of goods and services sold. */
  grossMargin?: number;
  /** List of groups that are associated to this opportunity entity. */
  groups?: ActWebApiModelsGroupsEmbeddedGroup[];
  /** Indicates whether this opportunity is private */
  isPrivate?: boolean;
  /** Access Levels */
  acl?: string;
  /** The date the opportunity was opened. */
  openDate?: Date;
  /** The likelihood this opportunity will will be won by the close date. */
  probability?: number;
  /** The total cost of the product or services. */
  productTotal?: number;
  /** Comma-delimited list of product names. */
  product?: string;
  /** Describes why the opportunity status changed. */
  reason?: string;
  /** Describes the source of the opportunity. */
  source?: string;
  /** The external source id for the opportunity */
  sourceId?: string;
  /** The stage of the opportunity. */
  stage?: ActWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunity;
  /** This gets/sets the opportunity status (0 = Open, 1 = Won, 2 = Lost, or 3 = inactive). */
  status?: StatusActWebApiModelsOpportunitiesOpportunity;
  /** This displays the opportunity status name (Open, Won, Lost, or inactive). */
  statusName?: string;
  /** This readonly property displays the date that the opportunity was imported into the system. */
  importDate?: Date;
  /** The average total per associated company. */
  totalPerCompany?: number;
  /** The average total per associated contact. */
  totalPerContact?: number;
  /** The average total per associated group. */
  totalPerGroup?: number;
  /** The weight of the product. */
  weightedTotal?: number;
  /** Quickbooks external Id to match record with quickbooks contact */
  quickbooksInvoiceId?: string;
  /** If true: prevents related entities from serializing. */
  relatedEntitiesResolver?: boolean;
  /** The record manager. */
  recordManagerId?: string;
  customFields?: Record<string, Record<string, unknown>>;
  created?: Date;
  edited?: Date;
  editedBy?: string;
  recordManager?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsOpportunitiesOpportunitySchema: Schema<ActWebApiModelsOpportunitiesOpportunity> =
  s.object<ActWebApiModelsOpportunitiesOpportunity>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      actualCloseDate: s.optional(s.dateTime()),
      companies: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
      competitor: s.optional(s.string()),
      contactNames: s.optional(s.string()),
      contacts: s.optional(s.array(s.lazy(() => actWebApiModelsContactsEmbeddedContactSchema))),
      creator: s.optional(s.string()),
      daysOpen: s.optional(s.int()),
      daysInStage: s.optional(s.int()),
      estimatedCloseDate: s.optional(s.dateTime()),
      stageStartDate: s.optional(s.dateTime()),
      grossMargin: s.optional(s.float64()),
      groups: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
      isPrivate: s.optional(s.boolean()),
      acl: s.optional(s.string()),
      openDate: s.optional(s.dateTime()),
      probability: s.optional(s.int()),
      productTotal: s.optional(s.float64()),
      product: s.optional(s.string()),
      reason: s.optional(s.string()),
      source: s.optional(s.string()),
      sourceId: s.optional(s.string()),
      stage: s.optional(
        s.lazy(() => actWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunitySchema),
      ),
      status: s.optional(s.lazy(() => statusActWebApiModelsOpportunitiesOpportunitySchema)),
      statusName: s.optional(s.string()),
      importDate: s.optional(s.dateTime()),
      totalPerCompany: s.optional(s.float64()),
      totalPerContact: s.optional(s.float64()),
      totalPerGroup: s.optional(s.float64()),
      weightedTotal: s.optional(s.float64()),
      quickbooksInvoiceId: s.optional(s.string()),
      relatedEntitiesResolver: s.optional(s.boolean()),
      recordManagerId: s.optional(s.string()),
      customFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      editedBy: s.optional(s.string()),
      recordManager: s.optional(s.string()),
      _keysMap: {
        recordManagerId: "recordManagerID",
      },
    },
    { additionalProperties: s.json() },
  );
