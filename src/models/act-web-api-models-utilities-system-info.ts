import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsUtilitiesCultureSchema,
  type ActWebApiModelsUtilitiesCulture,
} from "./act-web-api-models-utilities-culture.js";

/** Provides system information about the API */
export type ActWebApiModelsUtilitiesSystemInfo = {
  /** The API version. */
  apiVersion?: string;
  /** The Act! SDK version. */
  sdkVersion?: string;
  /** The Act! Update version. */
  update?: number;
  /** Provides information about the current culture. */
  culture?: ActWebApiModelsUtilitiesCulture;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUtilitiesSystemInfoSchema: Schema<ActWebApiModelsUtilitiesSystemInfo> =
  s.object<ActWebApiModelsUtilitiesSystemInfo>(
    {
      apiVersion: s.optional(s.string()),
      sdkVersion: s.optional(s.string()),
      update: s.optional(s.int()),
      culture: s.optional(s.lazy(() => actWebApiModelsUtilitiesCultureSchema)),
    },
    { additionalProperties: s.json() },
  );
