import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The record type is the entity (Company, Contact, Group, Opportunity) that the layout definition
 * represents.
 */
export const Entity = {
  Contact: "Contact",
  Company: "Company",
  Group: "Group",
  Opportunity: "Opportunity",
  Product: "Product",
} as const;
export type Entity = (typeof Entity)[keyof typeof Entity] | (string & {});

export const entitySchema: EnumSchema<Entity> = s.enumOf<Entity>(Entity);
