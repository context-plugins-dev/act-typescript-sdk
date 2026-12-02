import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RecordTypeActWebApiPreferencesApi = {
  Contact: "Contact",
  Company: "Company",
  Group: "Group",
} as const;
export type RecordTypeActWebApiPreferencesApi =
  | (typeof RecordTypeActWebApiPreferencesApi)[keyof typeof RecordTypeActWebApiPreferencesApi]
  | (string & {});

export const recordTypeActWebApiPreferencesApiSchema: EnumSchema<RecordTypeActWebApiPreferencesApi> =
  s.enumOf<RecordTypeActWebApiPreferencesApi>(RecordTypeActWebApiPreferencesApi);
