import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actWebApiModelsAnalyticsCampaignInfoSchema,
  type ActWebApiModelsAnalyticsCampaignInfo,
} from "../models/act-web-api-models-analytics-campaign-info.js";
import {
  actWebApiModelsAnalyticsCampaignLeadInfoSchema,
  type ActWebApiModelsAnalyticsCampaignLeadInfo,
} from "../models/act-web-api-models-analytics-campaign-lead-info.js";
import {
  actWebApiModelsAnalyticsCampaignResultSchema,
  type ActWebApiModelsAnalyticsCampaignResult,
} from "../models/act-web-api-models-analytics-campaign-result.js";
import {
  actWebApiModelsAnalyticsCloseReasonCountSchema,
  type ActWebApiModelsAnalyticsCloseReasonCount,
} from "../models/act-web-api-models-analytics-close-reason-count.js";
import {
  actWebApiModelsAnalyticsCloseReasonDetailsSchema,
  type ActWebApiModelsAnalyticsCloseReasonDetails,
} from "../models/act-web-api-models-analytics-close-reason-details.js";
import {
  actWebApiModelsAnalyticsCustomDataSchema,
  type ActWebApiModelsAnalyticsCustomData,
} from "../models/act-web-api-models-analytics-custom-data.js";
import {
  actWebApiModelsAnalyticsEmarketingHistorySchema,
  type ActWebApiModelsAnalyticsEmarketingHistory,
} from "../models/act-web-api-models-analytics-emarketing-history.js";
import {
  actWebApiModelsAnalyticsForecastByProductDetailSchema,
  type ActWebApiModelsAnalyticsForecastByProductDetail,
} from "../models/act-web-api-models-analytics-forecast-by-product-detail.js";
import {
  actWebApiModelsAnalyticsForecastByProductSchema,
  type ActWebApiModelsAnalyticsForecastByProduct,
} from "../models/act-web-api-models-analytics-forecast-by-product.js";
import {
  actWebApiModelsAnalyticsForecastByRepDetailSchema,
  type ActWebApiModelsAnalyticsForecastByRepDetail,
} from "../models/act-web-api-models-analytics-forecast-by-rep-detail.js";
import {
  actWebApiModelsAnalyticsForecastByRepSchema,
  type ActWebApiModelsAnalyticsForecastByRep,
} from "../models/act-web-api-models-analytics-forecast-by-rep.js";
import {
  actWebApiModelsAnalyticsKpiDataSchema,
  type ActWebApiModelsAnalyticsKpiData,
} from "../models/act-web-api-models-analytics-kpi-data.js";
import {
  actWebApiModelsAnalyticsMarketingLeadSchema,
  type ActWebApiModelsAnalyticsMarketingLead,
} from "../models/act-web-api-models-analytics-marketing-lead.js";
import {
  actWebApiModelsAnalyticsOpportunityStageCountSchema,
  type ActWebApiModelsAnalyticsOpportunityStageCount,
} from "../models/act-web-api-models-analytics-opportunity-stage-count.js";
import {
  actWebApiModelsAnalyticsPeriodicActualAndPredictedRevenueSchema,
  type ActWebApiModelsAnalyticsPeriodicActualAndPredictedRevenue,
} from "../models/act-web-api-models-analytics-periodic-actual-and-predicted-revenue.js";
import {
  actWebApiModelsAnalyticsPeriodicRevenueAndCostSchema,
  type ActWebApiModelsAnalyticsPeriodicRevenueAndCost,
} from "../models/act-web-api-models-analytics-periodic-revenue-and-cost.js";
import {
  actWebApiModelsAnalyticsPipelineOpportunitySchema,
  type ActWebApiModelsAnalyticsPipelineOpportunity,
} from "../models/act-web-api-models-analytics-pipeline-opportunity.js";
import {
  actWebApiModelsAnalyticsSalesByProductDetailSchema,
  type ActWebApiModelsAnalyticsSalesByProductDetail,
} from "../models/act-web-api-models-analytics-sales-by-product-detail.js";
import {
  actWebApiModelsAnalyticsSalesByProductSchema,
  type ActWebApiModelsAnalyticsSalesByProduct,
} from "../models/act-web-api-models-analytics-sales-by-product.js";
import {
  actWebApiModelsAnalyticsSalesByRepDetailSchema,
  type ActWebApiModelsAnalyticsSalesByRepDetail,
} from "../models/act-web-api-models-analytics-sales-by-rep-detail.js";
import {
  actWebApiModelsAnalyticsSalesByRepSchema,
  type ActWebApiModelsAnalyticsSalesByRep,
} from "../models/act-web-api-models-analytics-sales-by-rep.js";
import {
  actWebApiModelsAnalyticsTaskListActivitySchema,
  type ActWebApiModelsAnalyticsTaskListActivity,
} from "../models/act-web-api-models-analytics-task-list-activity.js";
import {
  actWebApiModelsAnalyticsTimeInStageSchema,
  type ActWebApiModelsAnalyticsTimeInStage,
} from "../models/act-web-api-models-analytics-time-in-stage.js";
import {
  actWebApiModelsAnalyticsUserActivityCountSchema,
  type ActWebApiModelsAnalyticsUserActivityCount,
} from "../models/act-web-api-models-analytics-user-activity-count.js";
import {
  actWebApiModelsAnalyticsUserActivityDetailSchema,
  type ActWebApiModelsAnalyticsUserActivityDetail,
} from "../models/act-web-api-models-analytics-user-activity-detail.js";
import {
  actWebApiModelsAnalyticsWonLostMetricsSchema,
  type ActWebApiModelsAnalyticsWonLostMetrics,
} from "../models/act-web-api-models-analytics-won-lost-metrics.js";
import { argsIntervalSchema, type ArgsInterval } from "../models/args-interval.js";
import { statusSchema, type Status } from "../models/status.js";
import type { Servers } from "../servers.js";

export class Analytics {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Generates activity sales by user detail data for a given user
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetActivityByUserDetails703Ca4FbError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetActivityByUserDetails703Ca4Fb(
    request: Analytics.AnalyticsGetActivityByUserDetails703Ca4FbRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsUserActivityDetail[],
    Analytics.AnalyticsGetActivityByUserDetails703Ca4FbError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/activities/analytics/activity-by-user-details"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "typeIds", value: request.typeIds, schema: s.array(s.string()) },
          { name: "userId", value: request.userId, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsUserActivityDetailSchema)),
        },
        errorFactory: Analytics.AnalyticsGetActivityByUserDetails703Ca4FbError,
      },
      options,
    );
  }

  /**
   * Generates activity sales by user data for given users
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetActivityByUserEe78D56BError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetActivityByUserEe78D56B(
    request: Analytics.AnalyticsGetActivityByUserEe78D56BRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsUserActivityCount[],
    Analytics.AnalyticsGetActivityByUserEe78D56BError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/activities/analytics/activity-by-user"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "typeIds", value: request.typeIds, schema: s.optional(s.array(s.string())) },
          { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsUserActivityCountSchema)),
        },
        errorFactory: Analytics.AnalyticsGetActivityByUserEe78D56BError,
      },
      options,
    );
  }

  /**
   * Gets opportunities within a campaign within a specified date range (optional…
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetCampaignLeadInfoE08Ec92CError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetCampaignLeadInfoE08Ec92C(
    request: Analytics.AnalyticsGetCampaignLeadInfoE08Ec92CRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsCampaignLeadInfo[],
    Analytics.AnalyticsGetCampaignLeadInfoE08Ec92CError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/emarketing/analytics/campaign-lead-info"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "statuses", value: request.statuses, schema: s.optional(s.array(s.string())) },
          { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
          { name: "campaignIds", value: request.campaignIds, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsCampaignLeadInfoSchema)),
        },
        errorFactory: Analytics.AnalyticsGetCampaignLeadInfoE08Ec92CError,
      },
      options,
    );
  }

  /**
   * Gets contacts leads
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetCampaignLeads417Af467Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetCampaignLeads417Af467(
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsAnalyticsMarketingLead[], Analytics.AnalyticsGetCampaignLeads417Af467Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/emarketing/analytics/campaign-leads"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsAnalyticsMarketingLeadSchema)) },
        errorFactory: Analytics.AnalyticsGetCampaignLeads417Af467Error,
      },
      options,
    );
  }

  /**
   * Gets campaign result information
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetCampaignResults0F89Cfc0Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetCampaignResults0F89Cfc0(
    request: Analytics.AnalyticsGetCampaignResults0F89Cfc0Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsCampaignResult[],
    Analytics.AnalyticsGetCampaignResults0F89Cfc0Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/emarketing/analytics/campaign-results"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "campaignIds", value: request.campaignIds, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsCampaignResultSchema)),
        },
        errorFactory: Analytics.AnalyticsGetCampaignResults0F89Cfc0Error,
      },
      options,
    );
  }

  /**
   * Gets campaign sent within a specified date range
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetCampaignSent4B94D20EError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetCampaignSent4B94D20E(
    request: Analytics.AnalyticsGetCampaignSent4B94D20ERequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsAnalyticsCampaignInfo[], Analytics.AnalyticsGetCampaignSent4B94D20EError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/emarketing/analytics/campaign-sent"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsAnalyticsCampaignInfoSchema)) },
        errorFactory: Analytics.AnalyticsGetCampaignSent4B94D20EError,
      },
      options,
    );
  }

  /**
   * Gets a custom analytic query to view specific data
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetCustomDataDetailsAe15B56BError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetCustomDataDetailsAe15B56B(
    request: Analytics.AnalyticsGetCustomDataDetailsAe15B56BRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsAnalyticsCustomData, Analytics.AnalyticsGetCustomDataDetailsAe15B56BError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/{entityname}/analytics/query-details"),
        auth: noneAuth,
        pathParams: [{ name: "entityname", value: request.entityname, schema: s.string() }],
        query: [
          { name: "field", value: request.field, schema: s.string() },
          { name: "fieldValue", value: request.fieldValue, schema: s.string() },
          { name: "start", value: request.start, schema: s.optional(s.dateTime()) },
          { name: "end", value: request.end, schema: s.optional(s.dateTime()) },
          { name: "dateType", value: request.dateType, schema: s.optional(s.int()) },
          { name: "valueType", value: request.valueType, schema: s.optional(s.int()) },
          { name: "probabilityValue", value: request.probabilityValue, schema: s.optional(s.int()) },
          {
            name: "probabilityOperation",
            value: request.probabilityOperation,
            schema: s.optional(s.string()),
          },
          { name: "amountValue", value: request.amountValue, schema: s.optional(s.float64()) },
          { name: "amountOperation", value: request.amountOperation, schema: s.optional(s.string()) },
          { name: "omitPrivate", value: request.omitPrivate, schema: s.optional(s.boolean()) },
          { name: "typeIds", value: request.typeIds, schema: s.optional(s.array(s.string())) },
          { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
          { name: "stageIds", value: request.stageIds, schema: s.optional(s.array(s.string())) },
          {
            name: "pickListItemIds",
            value: request.pickListItemIds,
            schema: s.optional(s.array(s.string())),
          },
          { name: "statuses", value: request.statuses, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsAnalyticsCustomDataSchema },
        errorFactory: Analytics.AnalyticsGetCustomDataDetailsAe15B56BError,
      },
      options,
    );
  }

  /**
   * Gets a custom analytic query to view specific data
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetCustomDataB83Cb8C8Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetCustomDataB83Cb8C8(
    request: Analytics.AnalyticsGetCustomDataB83Cb8C8Request,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsAnalyticsCustomData, Analytics.AnalyticsGetCustomDataB83Cb8C8Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/{entityname}/analytics/query"),
        auth: noneAuth,
        pathParams: [{ name: "entityname", value: request.entityname, schema: s.string() }],
        query: [
          { name: "field", value: request.field, schema: s.string() },
          { name: "operation", value: request.operation, schema: s.string() },
          { name: "start", value: request.start, schema: s.optional(s.dateTime()) },
          { name: "end", value: request.end, schema: s.optional(s.dateTime()) },
          { name: "dateType", value: request.dateType, schema: s.optional(s.int()) },
          { name: "valueType", value: request.valueType, schema: s.optional(s.int()) },
          { name: "probabilityValue", value: request.probabilityValue, schema: s.optional(s.int()) },
          {
            name: "probabilityOperation",
            value: request.probabilityOperation,
            schema: s.optional(s.string()),
          },
          { name: "amountValue", value: request.amountValue, schema: s.optional(s.float64()) },
          { name: "amountOperation", value: request.amountOperation, schema: s.optional(s.string()) },
          { name: "omitPrivate", value: request.omitPrivate, schema: s.optional(s.boolean()) },
          { name: "typeIds", value: request.typeIds, schema: s.optional(s.array(s.string())) },
          { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
          { name: "stageIds", value: request.stageIds, schema: s.optional(s.array(s.string())) },
          {
            name: "pickListItemIds",
            value: request.pickListItemIds,
            schema: s.optional(s.array(s.string())),
          },
          { name: "statuses", value: request.statuses, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsAnalyticsCustomDataSchema },
        errorFactory: Analytics.AnalyticsGetCustomDataB83Cb8C8Error,
      },
      options,
    );
  }

  /**
   * Gets historical e-marketing information for a given date range
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetEmarketingHistory1Fecbf61Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetEmarketingHistory1Fecbf61(
    request: Analytics.AnalyticsGetEmarketingHistory1Fecbf61Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsEmarketingHistory,
    Analytics.AnalyticsGetEmarketingHistory1Fecbf61Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/emarketing/analytics/history"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsAnalyticsEmarketingHistorySchema },
        errorFactory: Analytics.AnalyticsGetEmarketingHistory1Fecbf61Error,
      },
      options,
    );
  }

  /**
   * Gets analytic KPI query to view specific data
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetKpiData4Dfff7FbError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetKpiData4Dfff7Fb(
    request: Analytics.AnalyticsGetKpiData4Dfff7FbRequest,
    options?: RequestOptions,
  ): ApiPromise<ActWebApiModelsAnalyticsKpiData, Analytics.AnalyticsGetKpiData4Dfff7FbError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/analytics/kpi"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "groupName", value: request.groupName, schema: s.string() },
          { name: "start", value: request.start, schema: s.optional(s.dateTime()) },
          { name: "end", value: request.end, schema: s.optional(s.dateTime()) },
          { name: "dateType", value: request.dateType, schema: s.optional(s.int()) },
          { name: "valueType", value: request.valueType, schema: s.optional(s.int()) },
          { name: "probabilityValue", value: request.probabilityValue, schema: s.optional(s.int()) },
          {
            name: "probabilityOperation",
            value: request.probabilityOperation,
            schema: s.optional(s.string()),
          },
          { name: "amountValue", value: request.amountValue, schema: s.optional(s.float64()) },
          { name: "amountOperation", value: request.amountOperation, schema: s.optional(s.string()) },
          { name: "omitPrivate", value: request.omitPrivate, schema: s.optional(s.boolean()) },
          { name: "typeIds", value: request.typeIds, schema: s.optional(s.array(s.string())) },
          { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
          { name: "stageIds", value: request.stageIds, schema: s.optional(s.array(s.string())) },
          {
            name: "pickListItemIds",
            value: request.pickListItemIds,
            schema: s.optional(s.array(s.string())),
          },
          { name: "statuses", value: request.statuses, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: actWebApiModelsAnalyticsKpiDataSchema },
        errorFactory: Analytics.AnalyticsGetKpiData4Dfff7FbError,
      },
      options,
    );
  }

  /**
   * Generates the task list activities for analytics task list widget
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetLimitedTaskListActivities65Ecb9F3Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetLimitedTaskListActivities65Ecb9F3(
    request: Analytics.AnalyticsGetLimitedTaskListActivities65Ecb9F3Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsTaskListActivity[],
    Analytics.AnalyticsGetLimitedTaskListActivities65Ecb9F3Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/activities/analytics/task-list"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "max", value: request.max, schema: s.optional(s.int()) },
          { name: "typeIds", value: request.typeIds, schema: s.optional(s.array(s.string())) },
          { name: "priorityIds", value: request.priorityIds, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsTaskListActivitySchema)),
        },
        errorFactory: Analytics.AnalyticsGetLimitedTaskListActivities65Ecb9F3Error,
      },
      options,
    );
  }

  /**
   * Generates actual vs predicted opportunity revenue
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityActualVersusPredictedRevenue3Dbfebce(
    request: Analytics.AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsPeriodicActualAndPredictedRevenue[],
    Analytics.AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/actual-predicted"),
        auth: noneAuth,
        pathParams: [],
        query: [
          {
            name: "args.interval",
            value: request.argsInterval,
            schema: s.optional(s.lazy(() => argsIntervalSchema)),
          },
          { name: "args.start", value: request.argsStart, schema: s.optional(s.dateTime()) },
          { name: "args.end", value: request.argsEnd, schema: s.optional(s.dateTime()) },
          { name: "args.fiscalYearStart", value: request.argsFiscalYearStart, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsPeriodicActualAndPredictedRevenueSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceError,
      },
      options,
    );
  }

  /**
   * Generates opportunity data for the average time in a stage
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityAverageTimeInStageDcae7Dc3(
    request: Analytics.AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsTimeInStage[],
    Analytics.AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/stage-time"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "stageIds", value: request.stageIds, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsAnalyticsTimeInStageSchema)) },
        errorFactory: Analytics.AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Error,
      },
      options,
    );
  }

  /**
   * Generates opportunity data to summerizes how many times a reason has been closed
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityCloseReasonCountAbe6C32DError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityCloseReasonCountAbe6C32D(
    request: Analytics.AnalyticsGetOpportunityCloseReasonCountAbe6C32DRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsCloseReasonCount[],
    Analytics.AnalyticsGetOpportunityCloseReasonCountAbe6C32DError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/close-reason"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "status", value: request.status, schema: statusSchema },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsCloseReasonCountSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityCloseReasonCountAbe6C32DError,
      },
      options,
    );
  }

  /**
   * Generates opportunity data that details the reason for being closed
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityCloseReasonDetails6Bba1207Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityCloseReasonDetails6Bba1207(
    request: Analytics.AnalyticsGetOpportunityCloseReasonDetails6Bba1207Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsCloseReasonDetails[],
    Analytics.AnalyticsGetOpportunityCloseReasonDetails6Bba1207Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/close-reason-details"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "status", value: request.status, schema: statusSchema },
          { name: "closeReason", value: request.closeReason, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsCloseReasonDetailsSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityCloseReasonDetails6Bba1207Error,
      },
      options,
    );
  }

  /**
   * Generates a summary of the total number of opportunities within a stage
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityCountByStagesCd8840AeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityCountByStagesCd8840Ae(
    request: Analytics.AnalyticsGetOpportunityCountByStagesCd8840AeRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsOpportunityStageCount[],
    Analytics.AnalyticsGetOpportunityCountByStagesCd8840AeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/stages/analytics/opportunity-count"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.dateTime()) },
          { name: "end", value: request.end, schema: s.optional(s.dateTime()) },
          { name: "dateType", value: request.dateType, schema: s.optional(s.int()) },
          { name: "valueType", value: request.valueType, schema: s.optional(s.int()) },
          { name: "probabilityValue", value: request.probabilityValue, schema: s.optional(s.int()) },
          {
            name: "probabilityOperation",
            value: request.probabilityOperation,
            schema: s.optional(s.string()),
          },
          { name: "amountValue", value: request.amountValue, schema: s.optional(s.float64()) },
          { name: "amountOperation", value: request.amountOperation, schema: s.optional(s.string()) },
          { name: "omitPrivate", value: request.omitPrivate, schema: s.optional(s.boolean()) },
          { name: "typeIds", value: request.typeIds, schema: s.optional(s.array(s.string())) },
          { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
          { name: "stageIds", value: request.stageIds, schema: s.optional(s.array(s.string())) },
          {
            name: "pickListItemIds",
            value: request.pickListItemIds,
            schema: s.optional(s.array(s.string())),
          },
          { name: "statuses", value: request.statuses, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsOpportunityStageCountSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityCountByStagesCd8840AeError,
      },
      options,
    );
  }

  /**
   * Generates forecasted opportunity data by a given product
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Error} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityForecastByProductDetailsE8Be0Dd8(
    request: Analytics.AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsForecastByProductDetail[],
    Analytics.AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/forecast-by-product-details"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "productId", value: request.productId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsForecastByProductDetailSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Error,
      },
      options,
    );
  }

  /**
   * Generates forecasted opportunity data by given products
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityForecastByProduct6A5F800EError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityForecastByProduct6A5F800E(
    request: Analytics.AnalyticsGetOpportunityForecastByProduct6A5F800ERequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsForecastByProduct[],
    Analytics.AnalyticsGetOpportunityForecastByProduct6A5F800EError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/forecast-by-product"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "productIds", value: request.productIds, schema: s.optional(s.array(s.string())) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsForecastByProductSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityForecastByProduct6A5F800EError,
      },
      options,
    );
  }

  /**
   * Generates forecasted opportunity data by a given user
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityForecastByRepDetails987464AeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityForecastByRepDetails987464Ae(
    request: Analytics.AnalyticsGetOpportunityForecastByRepDetails987464AeRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsForecastByRepDetail[],
    Analytics.AnalyticsGetOpportunityForecastByRepDetails987464AeError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/forecast-by-rep-details"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "userId", value: request.userId, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsForecastByRepDetailSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityForecastByRepDetails987464AeError,
      },
      options,
    );
  }

  /**
   * Generates forecasted opportunity data by given users
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityForecastByRepF4797D7AError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityForecastByRepF4797D7A(
    request: Analytics.AnalyticsGetOpportunityForecastByRepF4797D7ARequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsForecastByRep[],
    Analytics.AnalyticsGetOpportunityForecastByRepF4797D7AError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/forecast-by-rep"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsAnalyticsForecastByRepSchema)) },
        errorFactory: Analytics.AnalyticsGetOpportunityForecastByRepF4797D7AError,
      },
      options,
    );
  }

  /**
   * Gets all opportunity matching the custom filter that are currently being worked
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityInPipeline139Fd0C7Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityInPipeline139Fd0C7(
    request: Analytics.AnalyticsGetOpportunityInPipeline139Fd0C7Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsPipelineOpportunity[],
    Analytics.AnalyticsGetOpportunityInPipeline139Fd0C7Error
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/api/opportunities/analytics/pipelines"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "start", value: request.start, schema: s.optional(s.dateTime()) },
            { name: "end", value: request.end, schema: s.optional(s.dateTime()) },
            { name: "dateType", value: request.dateType, schema: s.optional(s.int()) },
            { name: "valueType", value: request.valueType, schema: s.optional(s.int()) },
            { name: "probabilityValue", value: request.probabilityValue, schema: s.optional(s.int()) },
            {
              name: "probabilityOperation",
              value: request.probabilityOperation,
              schema: s.optional(s.string()),
            },
            { name: "amountValue", value: request.amountValue, schema: s.optional(s.float64()) },
            { name: "amountOperation", value: request.amountOperation, schema: s.optional(s.string()) },
            { name: "omitPrivate", value: request.omitPrivate, schema: s.optional(s.boolean()) },
            { name: "typeIds", value: request.typeIds, schema: s.optional(s.array(s.string())) },
            { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
            { name: "stageIds", value: request.stageIds, schema: s.optional(s.array(s.string())) },
            {
              name: "pickListItemIds",
              value: request.pickListItemIds,
              schema: s.optional(s.array(s.string())),
            },
            { name: "statuses", value: request.statuses, schema: s.optional(s.array(s.string())) },
          ],
        },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsPipelineOpportunitySchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityInPipeline139Fd0C7Error,
      },
      options,
    );
  }

  /**
   * Gets all opportunity matching the custom filter that are currently being worked
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityInPipeline28599Da0Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityInPipeline28599Da0(
    request: Analytics.AnalyticsGetOpportunityInPipeline28599Da0Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsPipelineOpportunity[],
    Analytics.AnalyticsGetOpportunityInPipeline28599Da0Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/analytics/pipeline"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.dateTime()) },
          { name: "end", value: request.end, schema: s.optional(s.dateTime()) },
          { name: "dateType", value: request.dateType, schema: s.optional(s.int()) },
          { name: "valueType", value: request.valueType, schema: s.optional(s.int()) },
          { name: "probabilityValue", value: request.probabilityValue, schema: s.optional(s.int()) },
          {
            name: "probabilityOperation",
            value: request.probabilityOperation,
            schema: s.optional(s.string()),
          },
          { name: "amountValue", value: request.amountValue, schema: s.optional(s.float64()) },
          { name: "amountOperation", value: request.amountOperation, schema: s.optional(s.string()) },
          { name: "omitPrivate", value: request.omitPrivate, schema: s.optional(s.boolean()) },
          { name: "typeIds", value: request.typeIds, schema: s.optional(s.array(s.string())) },
          { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
          { name: "stageIds", value: request.stageIds, schema: s.optional(s.array(s.string())) },
          {
            name: "pickListItemIds",
            value: request.pickListItemIds,
            schema: s.optional(s.array(s.string())),
          },
          { name: "statuses", value: request.statuses, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsPipelineOpportunitySchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityInPipeline28599Da0Error,
      },
      options,
    );
  }

  /**
   * Generates opportunity periodic revenue versus cost data for given products
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityRevenueVersusCostD5Aa80A8(
    request: Analytics.AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Request = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsPeriodicRevenueAndCost[],
    Analytics.AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/cost"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "productIds", value: request.productIds, schema: s.optional(s.array(s.string())) },
          {
            name: "args.interval",
            value: request.argsInterval,
            schema: s.optional(s.lazy(() => argsIntervalSchema)),
          },
          { name: "args.start", value: request.argsStart, schema: s.optional(s.dateTime()) },
          { name: "args.end", value: request.argsEnd, schema: s.optional(s.dateTime()) },
          { name: "args.fiscalYearStart", value: request.argsFiscalYearStart, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsPeriodicRevenueAndCostSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Error,
      },
      options,
    );
  }

  /**
   * Generates opportunity sales by product detail data for a given product
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunitySalesByProductDetails89Ce77DdError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunitySalesByProductDetails89Ce77Dd(
    request: Analytics.AnalyticsGetOpportunitySalesByProductDetails89Ce77DdRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsSalesByProductDetail[],
    Analytics.AnalyticsGetOpportunitySalesByProductDetails89Ce77DdError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/sales-by-product-details"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "productId", value: request.productId, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsSalesByProductDetailSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunitySalesByProductDetails89Ce77DdError,
      },
      options,
    );
  }

  /**
   * Generates opportunity sales by product data for given products
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunitySalesByProductE254Ef71Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunitySalesByProductE254Ef71(
    request: Analytics.AnalyticsGetOpportunitySalesByProductE254Ef71Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsSalesByProduct[],
    Analytics.AnalyticsGetOpportunitySalesByProductE254Ef71Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/sales-by-product"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "productIds", value: request.productIds, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsSalesByProductSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunitySalesByProductE254Ef71Error,
      },
      options,
    );
  }

  /**
   * Generates opportunity sales by user data for a given user
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Error} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunitySalesByRepDetails4Be7Ff32(
    request: Analytics.AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsSalesByRepDetail[],
    Analytics.AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/sales-by-rep-details"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "userId", value: request.userId, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsSalesByRepDetailSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Error,
      },
      options,
    );
  }

  /**
   * Generates opportunity sales by user data for given users
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunitySalesByRep75Fc5215Error} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunitySalesByRep75Fc5215(
    request: Analytics.AnalyticsGetOpportunitySalesByRep75Fc5215Request,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsSalesByRep[],
    Analytics.AnalyticsGetOpportunitySalesByRep75Fc5215Error
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/sales-by-rep"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
          { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.array(s.lazy(() => actWebApiModelsAnalyticsSalesByRepSchema)) },
        errorFactory: Analytics.AnalyticsGetOpportunitySalesByRep75Fc5215Error,
      },
      options,
    );
  }

  /**
   * Generates opportunty win versus loss data
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetOpportunityWonVersusLost797C4A7FError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetOpportunityWonVersusLost797C4A7F(
    request: Analytics.AnalyticsGetOpportunityWonVersusLost797C4A7FRequest,
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsWonLostMetrics[],
    Analytics.AnalyticsGetOpportunityWonVersusLost797C4A7FError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunity/analytics/revenue/won-lost"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.dateTime() },
          { name: "end", value: request.end, schema: s.dateTime() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsWonLostMetricsSchema)),
        },
        errorFactory: Analytics.AnalyticsGetOpportunityWonVersusLost797C4A7FError,
      },
      options,
    );
  }

  /**
   * Gets all opportunity matching the custom filter that are currently being worked
   *
   * @returns OK indicates that the request succeeded and that the requested information is in the
   * response.
   *
   * @throws {@link Analytics.AnalyticsGetTopOpenOpportunities19Fbf97EError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link ActError} when no usable response was produced: a connection failure, a timeout,
   * a body that would not decode, a value that would not encode, or a credential that could not be
   * obtained
   */
  analyticsGetTopOpenOpportunities19Fbf97E(
    request: Analytics.AnalyticsGetTopOpenOpportunities19Fbf97ERequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ActWebApiModelsAnalyticsPipelineOpportunity[],
    Analytics.AnalyticsGetTopOpenOpportunities19Fbf97EError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/api/opportunities/analytics/top-open"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "start", value: request.start, schema: s.optional(s.dateTime()) },
          { name: "end", value: request.end, schema: s.optional(s.dateTime()) },
          { name: "dateType", value: request.dateType, schema: s.optional(s.int()) },
          { name: "valueType", value: request.valueType, schema: s.optional(s.int()) },
          { name: "probabilityValue", value: request.probabilityValue, schema: s.optional(s.int()) },
          {
            name: "probabilityOperation",
            value: request.probabilityOperation,
            schema: s.optional(s.string()),
          },
          { name: "amountValue", value: request.amountValue, schema: s.optional(s.float64()) },
          { name: "amountOperation", value: request.amountOperation, schema: s.optional(s.string()) },
          { name: "omitPrivate", value: request.omitPrivate, schema: s.optional(s.boolean()) },
          { name: "max", value: request.max, schema: s.optional(s.int()) },
          { name: "typeIds", value: request.typeIds, schema: s.optional(s.array(s.string())) },
          { name: "userIds", value: request.userIds, schema: s.optional(s.array(s.string())) },
          { name: "stageIds", value: request.stageIds, schema: s.optional(s.array(s.string())) },
          {
            name: "pickListItemIds",
            value: request.pickListItemIds,
            schema: s.optional(s.array(s.string())),
          },
          { name: "statuses", value: request.statuses, schema: s.optional(s.array(s.string())) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: s.array(s.lazy(() => actWebApiModelsAnalyticsPipelineOpportunitySchema)),
        },
        errorFactory: Analytics.AnalyticsGetTopOpenOpportunities19Fbf97EError,
      },
      options,
    );
  }
}

export namespace Analytics {
  export type AnalyticsGetActivityByUserDetails703Ca4FbRequest = {
    start: Date;
    end: Date;
    typeIds: string[];
    userId: string;
  };

  export class AnalyticsGetActivityByUserDetails703Ca4FbError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetActivityByUserDetails703Ca4FbError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetActivityByUserEe78D56BRequest = {
    start: Date;
    end: Date;
    typeIds?: string[];
    userIds?: string[];
  };

  export class AnalyticsGetActivityByUserEe78D56BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetActivityByUserEe78D56BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetCampaignLeadInfoE08Ec92CRequest = {
    start: Date;
    end: Date;
    statuses?: string[];
    userIds?: string[];
    campaignIds?: string[];
  };

  export class AnalyticsGetCampaignLeadInfoE08Ec92CError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetCampaignLeadInfoE08Ec92CError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export class AnalyticsGetCampaignLeads417Af467Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetCampaignLeads417Af467Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetCampaignResults0F89Cfc0Request = {
    start: Date;
    end: Date;
    campaignIds?: string[];
  };

  export class AnalyticsGetCampaignResults0F89Cfc0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetCampaignResults0F89Cfc0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetCampaignSent4B94D20ERequest = {
    start: Date;
    end: Date;
  };

  export class AnalyticsGetCampaignSent4B94D20EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetCampaignSent4B94D20EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetCustomDataDetailsAe15B56BRequest = {
    entityname: string;
    field: string;
    fieldValue: string;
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
  };

  export class AnalyticsGetCustomDataDetailsAe15B56BError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetCustomDataDetailsAe15B56BError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetCustomDataB83Cb8C8Request = {
    entityname: string;
    field: string;
    operation: string;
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
  };

  export class AnalyticsGetCustomDataB83Cb8C8Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetCustomDataB83Cb8C8Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetEmarketingHistory1Fecbf61Request = {
    start: Date;
    end: Date;
  };

  export class AnalyticsGetEmarketingHistory1Fecbf61Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetEmarketingHistory1Fecbf61Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetKpiData4Dfff7FbRequest = {
    groupName: string;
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
  };

  export class AnalyticsGetKpiData4Dfff7FbError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetKpiData4Dfff7FbError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetLimitedTaskListActivities65Ecb9F3Request = {
    start: Date;
    end: Date;
    max?: number;
    typeIds?: string[];
    priorityIds?: string[];
  };

  export class AnalyticsGetLimitedTaskListActivities65Ecb9F3Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetLimitedTaskListActivities65Ecb9F3Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceRequest = {
    /** An intervening period of time. */
    argsInterval?: ArgsInterval;
    /** The start date that the period requesting. */
    argsStart?: Date;
    /** The end date that the period requesting. */
    argsEnd?: Date;
    /** The oppourtunity products that will be evaludated to generate the revenue data. */
    argsFiscalYearStart?: number;
  };

  export class AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityActualVersusPredictedRevenue3DbfebceError> =
      [
        { on: 400, kind: "error400", decode: { kind: "empty" } },
        { on: 401, kind: "error401", decode: { kind: "empty" } },
        { on: 404, kind: "error404", decode: { kind: "empty" } },
        { on: 500, kind: "error500", decode: { kind: "empty" } },
      ];
  }

  export type AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Request = {
    start: Date;
    end: Date;
    stageIds?: string[];
  };

  export class AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityAverageTimeInStageDcae7Dc3Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityCloseReasonCountAbe6C32DRequest = {
    start: Date;
    end: Date;
    status: Status;
  };

  export class AnalyticsGetOpportunityCloseReasonCountAbe6C32DError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityCloseReasonCountAbe6C32DError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityCloseReasonDetails6Bba1207Request = {
    start: Date;
    end: Date;
    status: Status;
    closeReason: string;
  };

  export class AnalyticsGetOpportunityCloseReasonDetails6Bba1207Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityCloseReasonDetails6Bba1207Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityCountByStagesCd8840AeRequest = {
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
  };

  export class AnalyticsGetOpportunityCountByStagesCd8840AeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityCountByStagesCd8840AeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Request = {
    productId: string;
  };

  export class AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityForecastByProductDetailsE8Be0Dd8Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityForecastByProduct6A5F800ERequest = {
    productIds?: string[];
  };

  export class AnalyticsGetOpportunityForecastByProduct6A5F800EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityForecastByProduct6A5F800EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityForecastByRepDetails987464AeRequest = {
    userId: string;
  };

  export class AnalyticsGetOpportunityForecastByRepDetails987464AeError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityForecastByRepDetails987464AeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityForecastByRepF4797D7ARequest = {
    userIds?: string[];
  };

  export class AnalyticsGetOpportunityForecastByRepF4797D7AError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityForecastByRepF4797D7AError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityInPipeline139Fd0C7Request = {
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
  };

  export class AnalyticsGetOpportunityInPipeline139Fd0C7Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityInPipeline139Fd0C7Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityInPipeline28599Da0Request = {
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
  };

  export class AnalyticsGetOpportunityInPipeline28599Da0Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityInPipeline28599Da0Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Request = {
    productIds?: string[];
    /** An intervening period of time. */
    argsInterval?: ArgsInterval;
    /** The start date that the period requesting. */
    argsStart?: Date;
    /** The end date that the period requesting. */
    argsEnd?: Date;
    /** The oppourtunity products that will be evaludated to generate the revenue data. */
    argsFiscalYearStart?: number;
  };

  export class AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityRevenueVersusCostD5Aa80A8Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunitySalesByProductDetails89Ce77DdRequest = {
    start: Date;
    end: Date;
    productId: string;
  };

  export class AnalyticsGetOpportunitySalesByProductDetails89Ce77DdError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunitySalesByProductDetails89Ce77DdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunitySalesByProductE254Ef71Request = {
    start: Date;
    end: Date;
    productIds?: string[];
  };

  export class AnalyticsGetOpportunitySalesByProductE254Ef71Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunitySalesByProductE254Ef71Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Request = {
    start: Date;
    end: Date;
    userId: string;
  };

  export class AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunitySalesByRepDetails4Be7Ff32Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunitySalesByRep75Fc5215Request = {
    start: Date;
    end: Date;
    userIds?: string[];
  };

  export class AnalyticsGetOpportunitySalesByRep75Fc5215Error extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunitySalesByRep75Fc5215Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetOpportunityWonVersusLost797C4A7FRequest = {
    start: Date;
    end: Date;
  };

  export class AnalyticsGetOpportunityWonVersusLost797C4A7FError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetOpportunityWonVersusLost797C4A7FError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AnalyticsGetTopOpenOpportunities19Fbf97ERequest = {
    start?: Date;
    end?: Date;
    dateType?: number;
    valueType?: number;
    probabilityValue?: number;
    probabilityOperation?: string;
    amountValue?: number;
    amountOperation?: string;
    omitPrivate?: boolean;
    max?: number;
    typeIds?: string[];
    userIds?: string[];
    stageIds?: string[];
    pickListItemIds?: string[];
    statuses?: string[];
  };

  export class AnalyticsGetTopOpenOpportunities19Fbf97EError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error401", undefined>
      | Declared<"error404", undefined>
      | Declared<"error500", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyticsGetTopOpenOpportunities19Fbf97EError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 401, kind: "error401", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
