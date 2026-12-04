import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsAttachmentsAttachmentVariantCzfkdrSchema,
  type ActWebApiModelsAttachmentsAttachmentVariantCzfkdr,
} from "./act-web-api-models-attachments-attachment-variant-czfkdr.js";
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
  actWebApiModelsHistoriesHistoryTypeSchema,
  type ActWebApiModelsHistoriesHistoryType,
} from "./act-web-api-models-histories-history-type.js";
import {
  actWebApiModelsOpportunitiesEmbeddedOpportunitySchema,
  type ActWebApiModelsOpportunitiesEmbeddedOpportunity,
} from "./act-web-api-models-opportunities-embedded-opportunity.js";

export type ActWebApiModelsHistoriesHistory = {
  id?: string;
  recordManagerId?: string;
  recordManager?: string;
  createUserId?: string;
  createUserName?: string;
  editUserId?: string;
  editUserName?: string;
  contactEmail?: string;
  contactPhone?: string;
  contactPhoneExt?: string;
  contactCompany?: string;
  isPrivate?: boolean;
  details?: string;
  regarding?: string;
  duration?: string;
  startTime?: Date;
  endTime?: Date;
  outlookId?: string;
  historyTypeId?: number;
  /** This class provides information about the history event. */
  historyType?: ActWebApiModelsHistoriesHistoryType;
  created?: Date;
  edited?: Date;
  /** List of companies that are associated to this history entity. */
  companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
  /** List of contacts that are associated to this history entity. */
  contacts?: ActWebApiModelsContactsEmbeddedContact[];
  /** List a groups that are associated to this history entity. */
  groups?: ActWebApiModelsGroupsEmbeddedGroup[];
  /** List a opportunities that are associated to this history entity. */
  opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
  /** Gets the attachment referenced by this history item. */
  attachment?: ActWebApiModelsAttachmentsAttachmentVariantCzfkdr;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsHistoriesHistorySchema: Schema<ActWebApiModelsHistoriesHistory> =
  s.object<ActWebApiModelsHistoriesHistory>(
    {
      id: s.optional(s.string()),
      recordManagerId: s.optional(s.string()),
      recordManager: s.optional(s.string()),
      createUserId: s.optional(s.string()),
      createUserName: s.optional(s.string()),
      editUserId: s.optional(s.string()),
      editUserName: s.optional(s.string()),
      contactEmail: s.optional(s.string()),
      contactPhone: s.optional(s.string()),
      contactPhoneExt: s.optional(s.string()),
      contactCompany: s.optional(s.string()),
      isPrivate: s.optional(s.boolean()),
      details: s.optional(s.string()),
      regarding: s.optional(s.string()),
      duration: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      outlookId: s.optional(s.string()),
      historyTypeId: s.optional(s.int()),
      historyType: s.optional(s.lazy(() => actWebApiModelsHistoriesHistoryTypeSchema)),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      companies: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
      contacts: s.optional(s.array(s.lazy(() => actWebApiModelsContactsEmbeddedContactSchema))),
      groups: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
      opportunities: s.optional(s.array(s.lazy(() => actWebApiModelsOpportunitiesEmbeddedOpportunitySchema))),
      attachment: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantCzfkdrSchema)),
      _keysMap: {
        recordManagerId: "recordManagerID",
        createUserId: "createUserID",
        editUserId: "editUserID",
        outlookId: "outlookID",
        historyTypeId: "historyTypeID",
      },
    },
    { additionalProperties: s.json() },
  );
