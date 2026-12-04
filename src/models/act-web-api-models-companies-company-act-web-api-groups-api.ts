import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaaSchema,
  type ActWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaa,
} from "./act-web-api-models-address-act-web-api-models-companies-company-variant-ubgfaa.js";
import {
  actWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantWxdvxvSchema,
  type ActWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantWxdvxv,
} from "./act-web-api-models-address-act-web-api-models-companies-company-variant-wxdvxv.js";
import {
  actWebApiModelsAddressActWebApiModelsCompaniesCompanySchema,
  type ActWebApiModelsAddressActWebApiModelsCompaniesCompany,
} from "./act-web-api-models-address-act-web-api-models-companies-company.js";

/** A company is any entity that engages in business. */
export type ActWebApiModelsCompaniesCompanyActWebApiGroupsApi = {
  /** The unique identifier (id) for this company. */
  id?: string;
  /** The company's given name. */
  name?: string;
  /** The company's business address. */
  address?: ActWebApiModelsAddressActWebApiModelsCompaniesCompany;
  /** The company's billing address. */
  billingAddress?: ActWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantWxdvxv;
  /** A brief written representation or account of this company. */
  description?: string;
  /**
   * The name of a smaller part of a parent company tasked with overseeing different types of
   * products or services than those offered by the parent company.
   */
  division?: string;
  /** The company's fax phone number. */
  fax?: string;
  /** The company's fax phone number extension. */
  faxExtension?: string;
  /** This readonly property indicates that this company has divisions. */
  hasDivisions?: boolean;
  /** The positional level of where this company lays within a company hierarchy. */
  hierarchyLevel?: number;
  /**
   * The relative social or professional position of an individual within a group or organization.
   */
  idStatus?: string;
  /** This readonly property displays the date that the opportunity was imported into the system. */
  importDate?: Date;
  /**
   * Economic activity concerned with the processing of raw materials and manufacture of goods in
   * factories.
   */
  industry?: string;
  /** Indicates elevated security that only the creator/owner has access to this company. */
  isPrivate?: boolean;
  /** Access Levels */
  acl?: string;
  /** The total number of employees that this company operates with. */
  numberOfEmployees?: number;
  /** The unique identifier (id) of the parent company. */
  rootParentId?: string;
  /** The unique identifier (id) of the parent company. */
  parentId?: string;
  /** The company's phone number. */
  phone?: string;
  /** The company's phone number extension. */
  phoneExtension?: string;
  /** Mention or allude to. */
  referredBy?: string;
  /**
   * A part of a country, of the world, etc., that is different or separate from other parts in some
   * way.
   */
  region?: string;
  /**
   * The amount of money that this company actually receives during a specific period, including
   * discounts and deductions for returned merchandise.
   */
  revenue?: number;
  /** The company's shipping address. */
  shippingAddress?: ActWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaa;
  /**
   * Standard Industrial Classification (SIC) codes are four-digit numerical codes assigned by the
   * U.S. government to business establishments to identify the primary business of the
   * establishment.
   */
  sicCode?: string;
  /** Geographical area. */
  territory?: string;
  /**
   * An arrangement of characters (usually letters) representing a particular security listed on an
   * exchange or otherwise traded publicly.
   */
  tickerSymbol?: string;
  /** The company's toll free phone number. */
  tollFreePhone?: string;
  /** The company's toll free phone number. */
  tollFreeExtension?: string;
  /** The company's website. */
  website?: string;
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

export const actWebApiModelsCompaniesCompanyActWebApiGroupsApiSchema: Schema<ActWebApiModelsCompaniesCompanyActWebApiGroupsApi> =
  s.object<ActWebApiModelsCompaniesCompanyActWebApiGroupsApi>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      address: s.optional(s.lazy(() => actWebApiModelsAddressActWebApiModelsCompaniesCompanySchema)),
      billingAddress: s.optional(
        s.lazy(() => actWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantWxdvxvSchema),
      ),
      description: s.optional(s.string()),
      division: s.optional(s.string()),
      fax: s.optional(s.string()),
      faxExtension: s.optional(s.string()),
      hasDivisions: s.optional(s.boolean()),
      hierarchyLevel: s.optional(s.int()),
      idStatus: s.optional(s.string()),
      importDate: s.optional(s.dateTime()),
      industry: s.optional(s.string()),
      isPrivate: s.optional(s.boolean()),
      acl: s.optional(s.string()),
      numberOfEmployees: s.optional(s.int()),
      rootParentId: s.optional(s.string()),
      parentId: s.optional(s.string()),
      phone: s.optional(s.string()),
      phoneExtension: s.optional(s.string()),
      referredBy: s.optional(s.string()),
      region: s.optional(s.string()),
      revenue: s.optional(s.float64()),
      shippingAddress: s.optional(
        s.lazy(() => actWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaaSchema),
      ),
      sicCode: s.optional(s.string()),
      territory: s.optional(s.string()),
      tickerSymbol: s.optional(s.string()),
      tollFreePhone: s.optional(s.string()),
      tollFreeExtension: s.optional(s.string()),
      website: s.optional(s.string()),
      recordManagerId: s.optional(s.string()),
      customFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      editedBy: s.optional(s.string()),
      recordManager: s.optional(s.string()),
      _keysMap: {
        rootParentId: "rootParentID",
        parentId: "parentID",
        recordManagerId: "recordManagerID",
      },
    },
    { additionalProperties: s.json() },
  );
