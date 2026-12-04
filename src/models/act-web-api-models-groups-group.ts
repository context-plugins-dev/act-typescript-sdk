import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsAddressVariantQsmirvSchema,
  type ActWebApiModelsAddressVariantQsmirv,
} from "./act-web-api-models-address-variant-qsmirv.js";

/** Represents a group of ACT! entities. */
export type ActWebApiModelsGroupsGroup = {
  /** The unique identifier (id) for a group. */
  id?: string;
  /** The name of the group. */
  name?: string;
  /** A brief written respresentation of a group. */
  description?: string;
  /**
   * Get the total number of contacts within the group. Contacts is nullable and hide it if the
   * value is null
   */
  contacts?: number;
  /** The group's parent entity. */
  parentId?: string;
  /** This readonly property indicates that this group has sub groups. */
  hasSubgroups?: boolean;
  /** The level this group appears in its hierarchy. */
  hierarchyLevel?: number;
  /** Indicates elevated security that only the creator/owner has access to this company. */
  isPrivate?: boolean;
  /** Access Levels */
  acl?: string;
  /** This readonly property displays the date that the opportunity was imported into the system. */
  importDate?: Date;
  /** The group address. */
  address?: ActWebApiModelsAddressVariantQsmirv;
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

export const actWebApiModelsGroupsGroupSchema: Schema<ActWebApiModelsGroupsGroup> =
  s.object<ActWebApiModelsGroupsGroup>(
    {
      id: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      contacts: s.optional(s.int()),
      parentId: s.optional(s.string()),
      hasSubgroups: s.optional(s.boolean()),
      hierarchyLevel: s.optional(s.int()),
      isPrivate: s.optional(s.boolean()),
      acl: s.optional(s.string()),
      importDate: s.optional(s.dateTime()),
      address: s.optional(s.lazy(() => actWebApiModelsAddressVariantQsmirvSchema)),
      recordManagerId: s.optional(s.string()),
      customFields: s.optional(s.record(s.string(), s.record(s.string(), s.unknown()))),
      created: s.optional(s.dateTime()),
      edited: s.optional(s.dateTime()),
      editedBy: s.optional(s.string()),
      recordManager: s.optional(s.string()),
      _keysMap: {
        parentId: "parentID",
        recordManagerId: "recordManagerID",
      },
    },
    { additionalProperties: s.json() },
  );
