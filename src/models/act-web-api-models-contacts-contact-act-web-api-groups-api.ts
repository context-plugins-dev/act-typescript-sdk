import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsAddressActWebApiModelsContactsContactVariantBhwthgSchema,
  type ActWebApiModelsAddressActWebApiModelsContactsContactVariantBhwthg,
} from "./act-web-api-models-address-act-web-api-models-contacts-contact-variant-bhwthg.js";
import {
  actWebApiModelsAddressActWebApiModelsContactsContactVariantHnjfvwSchema,
  type ActWebApiModelsAddressActWebApiModelsContactsContactVariantHnjfvw,
} from "./act-web-api-models-address-act-web-api-models-contacts-contact-variant-hnjfvw.js";

/**
 * The person who is designated for giving information or being a representative for an
 * organization.
 */
export type ActWebApiModelsContactsContactActWebApiGroupsApi = {
  /** The unique identifier (id) for this contact. */
  id?: string;
  /**
   * The relative social or professional position of an individual within a group or organization.
   */
  idStatus?: string;
  /** An indicator if this contact is also a user within the system. */
  isUser?: boolean;
  /** The organization that this contact is associated with. */
  company?: string;
  /** An area of special expertise or responsibility. */
  department?: string;
  /** The unique identifier (companyID) for a given companies. */
  companyId?: string;
  /** The type of contact: Contact, Secondary, or User. */
  contactType?: string;
  /** A patronymic prefix. */
  namePrefix?: string;
  /** A personal given name. */
  firstName?: string;
  /** A name between one's first name and surname. */
  middleName?: string;
  /** The family name or surname. */
  lastName?: string;
  /**
   * Provides additional information about the person that identifies an individual position,
   * educational degree, accreditation, orffice, or honors.
   */
  nameSuffix?: string;
  /**
   * The first name, any middle names, and surname of a contact. This may also include name prefixes
   * and sufixes that are defined within Act!
   */
  fullName?: string;
  /** Assign this contact as a favorite. */
  isFavorite?: boolean;
  /** Identifies last communication or action with a contact. */
  isImported?: boolean;
  /** This readonly property displays the date that the opportunity was imported into the system. */
  importDate?: Date;
  /** Identifies last communication or action with a contact. */
  isPrivate?: boolean;
  /** Access Levels */
  acl?: string;
  /** Identifies last communication or action with a contact. */
  lastResults?: string;
  lastEmail?: Date;
  lastAttempt?: Date;
  lastReach?: Date;
  lastMeeting?: Date;
  lastLetterSent?: Date;
  /** An online identifier alias. */
  messengerId?: string;
  /** Indicates how this contact came about. */
  referredBy?: string;
  /** A gesture or utterance made as a greeting or acknowledgment. */
  salutation?: string;
  /** The title or position this contact holds. */
  jobTitle?: string;
  /** The contact's */
  amaScore?: number;
  /** A unique electronic address that an individual can be contacted. */
  emailAddress?: string;
  /** A unique electronic address that an individual can be contacted. */
  altEmailAddress?: string;
  /** A unique electronic address that an individual can be contacted. */
  personalEmailAddress?: string;
  /** The contact's web site. */
  website?: string;
  /** The anniversary of the day on which a person was born. */
  birthday?: Date;
  /** The contact's business address. */
  businessAddress?: ActWebApiModelsAddressActWebApiModelsContactsContactVariantHnjfvw;
  /** The contact's business phone number. */
  businessPhone?: string;
  /** The contact's business phone number extension. */
  businessExtension?: string;
  /** The contact's business phone country code. */
  businessCountryCode?: number;
  /** The contact's business phone mask format. */
  businessMaskFormat?: string;
  /** The contact's mobile phone number. */
  mobilePhone?: string;
  /** The contact's mobile phone extension. */
  mobileExtension?: string;
  /** The contact's mobile phone country code. */
  mobileCountryCode?: number;
  /** The contact's mobile phone mask format. */
  mobileMaskFormat?: string;
  /** The contact's fax phone number. */
  faxPhone?: string;
  /** The contact's fax phone number extension. */
  faxExtension?: string;
  /** The contact's fax phone country code. */
  faxCountryCode?: number;
  /** The contact's fax phone mask format. */
  faxMaskFormat?: string;
  /** The contact's home address. */
  homeAddress?: ActWebApiModelsAddressActWebApiModelsContactsContactVariantBhwthg;
  /** The contact's home phone number. */
  homePhone?: string;
  /** The contact's home phone extension. */
  homeExtension?: string;
  /** The contact's home phone country code. */
  homeCountryCode?: number;
  /** The contact's home phone mask format. */
  homeMaskFormat?: string;
  /** The contact's alternate phone number. */
  alternatePhone?: string;
  /** The contact's alternate phone number extension. */
  alternateExtension?: string;
  /** The contact's alternate phone country code. */
  alternateCountryCode?: number;
  /** The contact's alternate phone mask. */
  alternateMaskFormat?: string;
  /** The contact's pager phone number. */
  pagerPhone?: string;
  /** The contact's pager phone number extension */
  pagerExtension?: string;
  /** The contact's pager phone country code. */
  pagerCountryCode?: number;
  /** The contact's pager phone mask. */
  pagerMaskFormat?: string;
  aemOptOut?: boolean;
  aemBounceBack?: boolean;
  /** The record manager. */
  recordManagerId?: string;
  /** Quickbooks external Id to match record with quickbooks contact */
  quickbooksId?: string;
  /** Nylas contact Id to match record with a contact */
  nylasContactId?: string;
  customFields?: Record<string, Record<string, unknown>>;
  created?: Date;
  edited?: Date;
  editedBy?: string;
  recordManager?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsContactsContactActWebApiGroupsApiSchema: Schema<ActWebApiModelsContactsContactActWebApiGroupsApi> =
  s.object<ActWebApiModelsContactsContactActWebApiGroupsApi>(
    {
      id: s.optional(s.string()),
      idStatus: s.optional(s.string()),
      isUser: s.optional(s.boolean()),
      company: s.optional(s.string()),
      department: s.optional(s.string()),
      companyId: s.optional(s.string()),
      contactType: s.optional(s.string()),
      namePrefix: s.optional(s.string()),
      firstName: s.optional(s.string()),
      middleName: s.optional(s.string()),
      lastName: s.optional(s.string()),
      nameSuffix: s.optional(s.string()),
      fullName: s.optional(s.string()),
      isFavorite: s.optional(s.boolean()),
      isImported: s.optional(s.boolean()),
      importDate: s.optional(s.dateTime()),
      isPrivate: s.optional(s.boolean()),
      acl: s.optional(s.string()),
      lastResults: s.optional(s.string()),
      lastEmail: s.optional(s.dateTime()),
      lastAttempt: s.optional(s.dateTime()),
      lastReach: s.optional(s.dateTime()),
      lastMeeting: s.optional(s.dateTime()),
      lastLetterSent: s.optional(s.dateTime()),
      messengerId: s.optional(s.string()),
      referredBy: s.optional(s.string()),
      salutation: s.optional(s.string()),
      jobTitle: s.optional(s.string()),
      amaScore: s.optional(s.int()),
      emailAddress: s.optional(s.string()),
      altEmailAddress: s.optional(s.string()),
      personalEmailAddress: s.optional(s.string()),
      website: s.optional(s.string()),
      birthday: s.optional(s.dateTime()),
      businessAddress: s.optional(
        s.lazy(() => actWebApiModelsAddressActWebApiModelsContactsContactVariantHnjfvwSchema),
      ),
      businessPhone: s.optional(s.string()),
      businessExtension: s.optional(s.string()),
      businessCountryCode: s.optional(s.int()),
      businessMaskFormat: s.optional(s.string()),
      mobilePhone: s.optional(s.string()),
      mobileExtension: s.optional(s.string()),
      mobileCountryCode: s.optional(s.int()),
      mobileMaskFormat: s.optional(s.string()),
      faxPhone: s.optional(s.string()),
      faxExtension: s.optional(s.string()),
      faxCountryCode: s.optional(s.int()),
      faxMaskFormat: s.optional(s.string()),
      homeAddress: s.optional(
        s.lazy(() => actWebApiModelsAddressActWebApiModelsContactsContactVariantBhwthgSchema),
      ),
      homePhone: s.optional(s.string()),
      homeExtension: s.optional(s.string()),
      homeCountryCode: s.optional(s.int()),
      homeMaskFormat: s.optional(s.string()),
      alternatePhone: s.optional(s.string()),
      alternateExtension: s.optional(s.string()),
      alternateCountryCode: s.optional(s.int()),
      alternateMaskFormat: s.optional(s.string()),
      pagerPhone: s.optional(s.string()),
      pagerExtension: s.optional(s.string()),
      pagerCountryCode: s.optional(s.int()),
      pagerMaskFormat: s.optional(s.string()),
      aemOptOut: s.optional(s.boolean()),
      aemBounceBack: s.optional(s.boolean()),
      recordManagerId: s.optional(s.string()),
      quickbooksId: s.optional(s.string()),
      nylasContactId: s.optional(s.string()),
      customFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      editedBy: s.optional(s.string()),
      recordManager: s.optional(s.string()),
      _keysMap: {
        companyId: "companyID",
        messengerId: "messengerID",
        recordManagerId: "recordManagerID",
      },
    },
    { additionalProperties: s.json() },
  );
