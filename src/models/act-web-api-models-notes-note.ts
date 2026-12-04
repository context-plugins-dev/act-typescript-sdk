import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema,
  type ActWebApiModelsAttachmentsAttachmentVariantEvjgva,
} from "./act-web-api-models-attachments-attachment-variant-evjgva.js";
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

export type ActWebApiModelsNotesNote = {
  id?: string;
  recordManager?: string;
  recordManagerId?: string;
  createUserId?: string;
  isPrivate?: boolean;
  noteText?: string;
  /**
   * The type of note. POST: optional — defaults to 100 (General) if omitted. PATCH: optional —
   * existing value preserved if omitted. PUT: required — omitting returns 400.
   */
  noteTypeId?: number;
  displayDate?: Date;
  created?: Date;
  edited?: Date;
  /** List of companies that are associated to this note entity. */
  companies?: ActWebApiModelsCompaniesEmbeddedCompany[];
  /** List of companies that are associated to this note entity. */
  contacts?: ActWebApiModelsContactsEmbeddedContact[];
  /** List a groups that are associated to this note entity. */
  groups?: ActWebApiModelsGroupsEmbeddedGroup[];
  /** List a opportunities that are associated to this note entity. */
  opportunities?: ActWebApiModelsOpportunitiesEmbeddedOpportunity[];
  /** Gets the attachment referenced by this note. */
  attachment?: ActWebApiModelsAttachmentsAttachmentVariantEvjgva;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsNotesNoteSchema: Schema<ActWebApiModelsNotesNote> =
  s.object<ActWebApiModelsNotesNote>(
    {
      id: s.optional(s.string()),
      recordManager: s.optional(s.string()),
      recordManagerId: s.optional(s.string()),
      createUserId: s.optional(s.string()),
      isPrivate: s.optional(s.boolean()),
      noteText: s.optional(s.string()),
      noteTypeId: s.optional(s.int()),
      displayDate: s.optional(s.dateTime()),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      companies: s.optional(s.array(s.lazy(() => actWebApiModelsCompaniesEmbeddedCompanySchema))),
      contacts: s.optional(s.array(s.lazy(() => actWebApiModelsContactsEmbeddedContactSchema))),
      groups: s.optional(s.array(s.lazy(() => actWebApiModelsGroupsEmbeddedGroupSchema))),
      opportunities: s.optional(s.array(s.lazy(() => actWebApiModelsOpportunitiesEmbeddedOpportunitySchema))),
      attachment: s.optional(s.lazy(() => actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema)),
      _keysMap: {
        recordManagerId: "recordManagerID",
        createUserId: "createUserID",
        noteTypeId: "noteTypeID",
      },
    },
    { additionalProperties: s.json() },
  );
