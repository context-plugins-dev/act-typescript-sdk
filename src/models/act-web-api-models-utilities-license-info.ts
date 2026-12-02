import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Registered license information */
export type ActWebApiModelsUtilitiesLicenseInfo = {
  /** The registered Act! license serial number */
  serialNumber?: string;
  /** The licensing option selected for this serial number (Subscription or Perpetual) */
  type?: string;
  /** The number of user seats available for this serial number */
  userLicenses?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsUtilitiesLicenseInfoSchema: Schema<ActWebApiModelsUtilitiesLicenseInfo> =
  s.object<ActWebApiModelsUtilitiesLicenseInfo>(
    {
      serialNumber: s.optional(s.string()),
      type: s.optional(s.string()),
      userLicenses: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
