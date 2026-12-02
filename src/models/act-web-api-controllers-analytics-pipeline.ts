import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActWebApiControllersAnalyticsPipeline = {
  start?: Date;
  end?: Date;
  dateType?: number;
  valueType?: number;
  probabilityValue?: number;
  probabilityOperation?: string;
  amountValue?: number;
  amountOperation?: string;
  omitPrivate?: boolean;
  typeIds?: string[];
  userIds?: string[];
  stageIds?: string[];
  pickListItemIds?: string[];
  statuses?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiControllersAnalyticsPipelineSchema: Schema<ActWebApiControllersAnalyticsPipeline> =
  s.object<ActWebApiControllersAnalyticsPipeline>(
    {
      start: s.optional(s.dateTime()),
      end: s.optional(s.dateTime()),
      dateType: s.optional(s.int()),
      valueType: s.optional(s.int()),
      probabilityValue: s.optional(s.int()),
      probabilityOperation: s.optional(s.string()),
      amountValue: s.optional(s.float64()),
      amountOperation: s.optional(s.string()),
      omitPrivate: s.optional(s.boolean()),
      typeIds: s.optional(s.array(s.string())),
      userIds: s.optional(s.array(s.string())),
      stageIds: s.optional(s.array(s.string())),
      pickListItemIds: s.optional(s.array(s.string())),
      statuses: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
