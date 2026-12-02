import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actWebApiModelsListsXmlValueSchema,
  type ActWebApiModelsListsXmlValue,
} from "./act-web-api-models-lists-xml-value.js";
import { domainSchema, type Domain } from "./domain.js";
import { logicalOperatorSchema, type LogicalOperator } from "./logical-operator.js";
import { operatorSchema, type Operator } from "./operator.js";

/** Represents a single criteria item for filtering opportunities */
export type ActWebApiModelsListsCriteria = {
  columnId?: string;
  tableName?: string;
  columnName?: string;
  tableDisplayName?: string;
  columnDisplayName?: string;
  domain?: Domain;
  operator?: Operator;
  leftParentheses?: number;
  rightParentheses?: number;
  values?: ActWebApiModelsListsXmlValue[];
  logicalOperator?: LogicalOperator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actWebApiModelsListsCriteriaSchema: Schema<ActWebApiModelsListsCriteria> =
  s.object<ActWebApiModelsListsCriteria>(
    {
      columnId: s.optional(s.string()),
      tableName: s.optional(s.string()),
      columnName: s.optional(s.string()),
      tableDisplayName: s.optional(s.string()),
      columnDisplayName: s.optional(s.string()),
      domain: s.optional(s.lazy(() => domainSchema)),
      operator: s.optional(s.lazy(() => operatorSchema)),
      leftParentheses: s.optional(s.int()),
      rightParentheses: s.optional(s.int()),
      values: s.optional(s.array(s.lazy(() => actWebApiModelsListsXmlValueSchema))),
      logicalOperator: s.optional(s.lazy(() => logicalOperatorSchema)),
    },
    { additionalProperties: s.json() },
  );
