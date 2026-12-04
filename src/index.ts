export { ActClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export { ActivitySeries } from "./resources/activity-series.js";
export { Analytics } from "./resources/analytics.js";
export { Calendar } from "./resources/calendar.js";
export { Companies } from "./resources/companies.js";
export { Configurations } from "./resources/configurations.js";
export { Contacts } from "./resources/contacts.js";
export { Cors } from "./resources/cors.js";
export { CustomEntities } from "./resources/custom-entities.js";
export { Database } from "./resources/database.js";
export { DocumentTypes } from "./resources/document-types.js";
export { Documents } from "./resources/documents.js";
export { Geographics } from "./resources/geographics.js";
export { Groups } from "./resources/groups.js";
export { History } from "./resources/history.js";
export { HistoryTypes } from "./resources/history-types.js";
export { Import } from "./resources/import.js";
export { MarketingAutomations } from "./resources/marketing-automations.js";
export { MetadataInfo } from "./resources/metadata-info.js";
export { Notes } from "./resources/notes.js";
export { Opportunities } from "./resources/opportunities.js";
export { Preferences } from "./resources/preferences.js";
export { Products } from "./resources/products.js";
export { SecondaryContacts } from "./resources/secondary-contacts.js";
export { SupplementalFiles } from "./resources/supplemental-files.js";
export { SyncData } from "./resources/sync-data.js";
export { System } from "./resources/system.js";
export { TaskTypes } from "./resources/task-types.js";
export { Tasks } from "./resources/tasks.js";
export { Teams } from "./resources/teams.js";
export { Users } from "./resources/users.js";
export { Webhooks } from "./resources/webhooks.js";

export { ClearType, clearTypeSchema } from "./models/clear-type.js";
export { ClearingTasks, clearingTasksSchema } from "./models/clearing-tasks.js";
export { DataType, dataTypeSchema } from "./models/data-type.js";
export { DayType, dayTypeSchema } from "./models/day-type.js";
export { DaysOfWeek, daysOfWeekSchema } from "./models/days-of-week.js";
export { Domain, domainSchema } from "./models/domain.js";
export { Entity, entitySchema } from "./models/entity.js";
export { EntityType, entityTypeSchema } from "./models/entity-type.js";
export { FieldType, fieldTypeSchema } from "./models/field-type.js";
export { FirsDayOfWeek, firsDayOfWeekSchema } from "./models/firs-day-of-week.js";
export { FirsDayOfWorkWeek, firsDayOfWorkWeekSchema } from "./models/firs-day-of-work-week.js";
export { LockTypeId, lockTypeIdSchema } from "./models/lock-type-id.js";
export { LogicalOperator, logicalOperatorSchema } from "./models/logical-operator.js";
export { Monitor, monitorSchema } from "./models/monitor.js";
export {
  MonitorActWebApiModelsWebHooksRegistrationViewModel,
  monitorActWebApiModelsWebHooksRegistrationViewModelSchema,
} from "./models/monitor-act-web-api-models-web-hooks-registration-view-model.js";
export { Name, nameSchema } from "./models/name.js";
export { Operator, operatorSchema } from "./models/operator.js";
export { Ordinal, ordinalSchema } from "./models/ordinal.js";
export { Reason, reasonSchema } from "./models/reason.js";
export { ReasonId, reasonIdSchema } from "./models/reason-id.js";
export { RecordType, recordTypeSchema } from "./models/record-type.js";
export { RecurType, recurTypeSchema } from "./models/recur-type.js";
export { StatusOpen, statusOpenSchema } from "./models/status-open.js";
export { StatusVariantHzilgy, statusVariantHzilgySchema } from "./models/status-variant-hzilgy.js";
export {
  StatusActWebApiGroupsApi,
  statusActWebApiGroupsApiSchema,
} from "./models/status-act-web-api-groups-api.js";
export {
  StatusActWebApiUsersApi,
  statusActWebApiUsersApiSchema,
} from "./models/status-act-web-api-users-api.js";
export {
  StatusActWebApiModelsOpportunitiesOpportunity,
  statusActWebApiModelsOpportunitiesOpportunitySchema,
} from "./models/status-act-web-api-models-opportunities-opportunity.js";
export { TriggerEvent, triggerEventSchema } from "./models/trigger-event.js";
export {
  TriggerEventActWebApiModelsWebHooksRegistrationViewModel,
  triggerEventActWebApiModelsWebHooksRegistrationViewModelSchema,
} from "./models/trigger-event-act-web-api-models-web-hooks-registration-view-model.js";
export { Type, typeSchema } from "./models/type.js";
export { TypeYesNo, typeYesNoSchema } from "./models/type-yes-no.js";
export {
  TypeActWebApiMetadataInfoApi,
  typeActWebApiMetadataInfoApiSchema,
} from "./models/type-act-web-api-metadata-info-api.js";
export { TypeActWebApiUsersApi, typeActWebApiUsersApiSchema } from "./models/type-act-web-api-users-api.js";
export {
  TypeActWebApiModelsUsersAccessor,
  typeActWebApiModelsUsersAccessorSchema,
} from "./models/type-act-web-api-models-users-accessor.js";
export { TypedDay, typedDaySchema } from "./models/typed-day.js";
export {
  actWebApiControllersAnalyticsPipelineSchema,
  type ActWebApiControllersAnalyticsPipeline,
} from "./models/act-web-api-controllers-analytics-pipeline.js";
export {
  actWebApiModelsActivitiesActivityOccurrenceSchema,
  type ActWebApiModelsActivitiesActivityOccurrence,
} from "./models/act-web-api-models-activities-activity-occurrence.js";
export {
  actWebApiModelsActivitiesActivityPrioritySchema,
  type ActWebApiModelsActivitiesActivityPriority,
} from "./models/act-web-api-models-activities-activity-priority.js";
export {
  actWebApiModelsActivitiesActivitySeriesSchema,
  type ActWebApiModelsActivitiesActivitySeries,
} from "./models/act-web-api-models-activities-activity-series.js";
export {
  actWebApiModelsActivitiesAlarmedActivitySchema,
  type ActWebApiModelsActivitiesAlarmedActivity,
} from "./models/act-web-api-models-activities-alarmed-activity.js";
export {
  actWebApiModelsActivitiesAlarmedActivityChangesSchema,
  type ActWebApiModelsActivitiesAlarmedActivityChanges,
} from "./models/act-web-api-models-activities-alarmed-activity-changes.js";
export {
  actWebApiModelsActivitiesClearActivitySchema,
  type ActWebApiModelsActivitiesClearActivity,
} from "./models/act-web-api-models-activities-clear-activity.js";
export {
  actWebApiModelsActivitiesEmbededActivityContactSchema,
  type ActWebApiModelsActivitiesEmbededActivityContact,
} from "./models/act-web-api-models-activities-embeded-activity-contact.js";
export {
  actWebApiModelsActivitiesRecurDaySchema,
  type ActWebApiModelsActivitiesRecurDay,
} from "./models/act-web-api-models-activities-recur-day.js";
export {
  actWebApiModelsActivitiesRecurSpecSchema,
  type ActWebApiModelsActivitiesRecurSpec,
} from "./models/act-web-api-models-activities-recur-spec.js";
export {
  actWebApiModelsActivitiesRecurSpecVariantVdwzqeSchema,
  type ActWebApiModelsActivitiesRecurSpecVariantVdwzqe,
} from "./models/act-web-api-models-activities-recur-spec-variant-vdwzqe.js";
export {
  actWebApiModelsAddressSchema,
  type ActWebApiModelsAddress,
} from "./models/act-web-api-models-address.js";
export {
  actWebApiModelsAddressVariantBhwthgSchema,
  type ActWebApiModelsAddressVariantBhwthg,
} from "./models/act-web-api-models-address-variant-bhwthg.js";
export {
  actWebApiModelsAddressVariantHnjfvwSchema,
  type ActWebApiModelsAddressVariantHnjfvw,
} from "./models/act-web-api-models-address-variant-hnjfvw.js";
export {
  actWebApiModelsAddressVariantQsmirvSchema,
  type ActWebApiModelsAddressVariantQsmirv,
} from "./models/act-web-api-models-address-variant-qsmirv.js";
export {
  actWebApiModelsAddressVariantSuwimiSchema,
  type ActWebApiModelsAddressVariantSuwimi,
} from "./models/act-web-api-models-address-variant-suwimi.js";
export {
  actWebApiModelsAddressVariantUbgfaaSchema,
  type ActWebApiModelsAddressVariantUbgfaa,
} from "./models/act-web-api-models-address-variant-ubgfaa.js";
export {
  actWebApiModelsAddressVariantWxdvxvSchema,
  type ActWebApiModelsAddressVariantWxdvxv,
} from "./models/act-web-api-models-address-variant-wxdvxv.js";
export {
  actWebApiModelsAddressActWebApiModelsCompaniesCompanySchema,
  type ActWebApiModelsAddressActWebApiModelsCompaniesCompany,
} from "./models/act-web-api-models-address-act-web-api-models-companies-company.js";
export {
  actWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaaSchema,
  type ActWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantUbgfaa,
} from "./models/act-web-api-models-address-act-web-api-models-companies-company-variant-ubgfaa.js";
export {
  actWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantWxdvxvSchema,
  type ActWebApiModelsAddressActWebApiModelsCompaniesCompanyVariantWxdvxv,
} from "./models/act-web-api-models-address-act-web-api-models-companies-company-variant-wxdvxv.js";
export {
  actWebApiModelsAddressActWebApiModelsContactsContactSchema,
  type ActWebApiModelsAddressActWebApiModelsContactsContact,
} from "./models/act-web-api-models-address-act-web-api-models-contacts-contact.js";
export {
  actWebApiModelsAddressActWebApiModelsContactsContactVariantBhwthgSchema,
  type ActWebApiModelsAddressActWebApiModelsContactsContactVariantBhwthg,
} from "./models/act-web-api-models-address-act-web-api-models-contacts-contact-variant-bhwthg.js";
export {
  actWebApiModelsAddressActWebApiModelsContactsContactVariantHnjfvwSchema,
  type ActWebApiModelsAddressActWebApiModelsContactsContactVariantHnjfvw,
} from "./models/act-web-api-models-address-act-web-api-models-contacts-contact-variant-hnjfvw.js";
export {
  actWebApiModelsAnalyticsCampaignInfoSchema,
  type ActWebApiModelsAnalyticsCampaignInfo,
} from "./models/act-web-api-models-analytics-campaign-info.js";
export {
  actWebApiModelsAnalyticsCampaignLeadInfoSchema,
  type ActWebApiModelsAnalyticsCampaignLeadInfo,
} from "./models/act-web-api-models-analytics-campaign-lead-info.js";
export {
  actWebApiModelsAnalyticsCampaignResultSchema,
  type ActWebApiModelsAnalyticsCampaignResult,
} from "./models/act-web-api-models-analytics-campaign-result.js";
export {
  actWebApiModelsAnalyticsCloseReasonCountSchema,
  type ActWebApiModelsAnalyticsCloseReasonCount,
} from "./models/act-web-api-models-analytics-close-reason-count.js";
export {
  actWebApiModelsAnalyticsCloseReasonDetailsSchema,
  type ActWebApiModelsAnalyticsCloseReasonDetails,
} from "./models/act-web-api-models-analytics-close-reason-details.js";
export {
  actWebApiModelsAnalyticsCustomDataSchema,
  type ActWebApiModelsAnalyticsCustomData,
} from "./models/act-web-api-models-analytics-custom-data.js";
export {
  actWebApiModelsAnalyticsEmailActionSchema,
  type ActWebApiModelsAnalyticsEmailAction,
} from "./models/act-web-api-models-analytics-email-action.js";
export {
  actWebApiModelsAnalyticsEmarketingHistorySchema,
  type ActWebApiModelsAnalyticsEmarketingHistory,
} from "./models/act-web-api-models-analytics-emarketing-history.js";
export {
  actWebApiModelsAnalyticsForecastByProductSchema,
  type ActWebApiModelsAnalyticsForecastByProduct,
} from "./models/act-web-api-models-analytics-forecast-by-product.js";
export {
  actWebApiModelsAnalyticsForecastByProductDetailSchema,
  type ActWebApiModelsAnalyticsForecastByProductDetail,
} from "./models/act-web-api-models-analytics-forecast-by-product-detail.js";
export {
  actWebApiModelsAnalyticsForecastByRepSchema,
  type ActWebApiModelsAnalyticsForecastByRep,
} from "./models/act-web-api-models-analytics-forecast-by-rep.js";
export {
  actWebApiModelsAnalyticsForecastByRepDetailSchema,
  type ActWebApiModelsAnalyticsForecastByRepDetail,
} from "./models/act-web-api-models-analytics-forecast-by-rep-detail.js";
export {
  actWebApiModelsAnalyticsKpiDataSchema,
  type ActWebApiModelsAnalyticsKpiData,
} from "./models/act-web-api-models-analytics-kpi-data.js";
export {
  actWebApiModelsAnalyticsMarketingLeadSchema,
  type ActWebApiModelsAnalyticsMarketingLead,
} from "./models/act-web-api-models-analytics-marketing-lead.js";
export {
  actWebApiModelsAnalyticsOpportunityStageCountSchema,
  type ActWebApiModelsAnalyticsOpportunityStageCount,
} from "./models/act-web-api-models-analytics-opportunity-stage-count.js";
export {
  actWebApiModelsAnalyticsPeriodicActualAndPredictedRevenueSchema,
  type ActWebApiModelsAnalyticsPeriodicActualAndPredictedRevenue,
} from "./models/act-web-api-models-analytics-periodic-actual-and-predicted-revenue.js";
export {
  actWebApiModelsAnalyticsPeriodicRevenueAndCostSchema,
  type ActWebApiModelsAnalyticsPeriodicRevenueAndCost,
} from "./models/act-web-api-models-analytics-periodic-revenue-and-cost.js";
export {
  actWebApiModelsAnalyticsPipelineOpportunitySchema,
  type ActWebApiModelsAnalyticsPipelineOpportunity,
} from "./models/act-web-api-models-analytics-pipeline-opportunity.js";
export {
  actWebApiModelsAnalyticsSalesByProductSchema,
  type ActWebApiModelsAnalyticsSalesByProduct,
} from "./models/act-web-api-models-analytics-sales-by-product.js";
export {
  actWebApiModelsAnalyticsSalesByProductDetailSchema,
  type ActWebApiModelsAnalyticsSalesByProductDetail,
} from "./models/act-web-api-models-analytics-sales-by-product-detail.js";
export {
  actWebApiModelsAnalyticsSalesByRepSchema,
  type ActWebApiModelsAnalyticsSalesByRep,
} from "./models/act-web-api-models-analytics-sales-by-rep.js";
export {
  actWebApiModelsAnalyticsSalesByRepDetailSchema,
  type ActWebApiModelsAnalyticsSalesByRepDetail,
} from "./models/act-web-api-models-analytics-sales-by-rep-detail.js";
export {
  actWebApiModelsAnalyticsTaskListActivitySchema,
  type ActWebApiModelsAnalyticsTaskListActivity,
} from "./models/act-web-api-models-analytics-task-list-activity.js";
export {
  actWebApiModelsAnalyticsTimeInStageSchema,
  type ActWebApiModelsAnalyticsTimeInStage,
} from "./models/act-web-api-models-analytics-time-in-stage.js";
export {
  actWebApiModelsAnalyticsUserActivityCountSchema,
  type ActWebApiModelsAnalyticsUserActivityCount,
} from "./models/act-web-api-models-analytics-user-activity-count.js";
export {
  actWebApiModelsAnalyticsUserActivityDetailSchema,
  type ActWebApiModelsAnalyticsUserActivityDetail,
} from "./models/act-web-api-models-analytics-user-activity-detail.js";
export {
  actWebApiModelsAnalyticsWonLostMetricsSchema,
  type ActWebApiModelsAnalyticsWonLostMetrics,
} from "./models/act-web-api-models-analytics-won-lost-metrics.js";
export {
  actWebApiModelsAttachmentsAttachmentSchema,
  type ActWebApiModelsAttachmentsAttachment,
} from "./models/act-web-api-models-attachments-attachment.js";
export {
  actWebApiModelsAttachmentsAttachmentVariantCzfkdrSchema,
  type ActWebApiModelsAttachmentsAttachmentVariantCzfkdr,
} from "./models/act-web-api-models-attachments-attachment-variant-czfkdr.js";
export {
  actWebApiModelsAttachmentsAttachmentVariantEvjgvaSchema,
  type ActWebApiModelsAttachmentsAttachmentVariantEvjgva,
} from "./models/act-web-api-models-attachments-attachment-variant-evjgva.js";
export {
  actWebApiModelsCalendarCalendarPreferencesSchema,
  type ActWebApiModelsCalendarCalendarPreferences,
} from "./models/act-web-api-models-calendar-calendar-preferences.js";
export {
  actWebApiModelsCalendarScheduleSchema,
  type ActWebApiModelsCalendarSchedule,
} from "./models/act-web-api-models-calendar-schedule.js";
export {
  actWebApiModelsCalendarScheduledItemsSchema,
  type ActWebApiModelsCalendarScheduledItems,
} from "./models/act-web-api-models-calendar-scheduled-items.js";
export {
  actWebApiModelsCompaniesCompanySchema,
  type ActWebApiModelsCompaniesCompany,
} from "./models/act-web-api-models-companies-company.js";
export {
  actWebApiModelsCompaniesCompanyListRequestSchema,
  type ActWebApiModelsCompaniesCompanyListRequest,
} from "./models/act-web-api-models-companies-company-list-request.js";
export {
  actWebApiModelsCompaniesCompanyActWebApiGroupsApiSchema,
  type ActWebApiModelsCompaniesCompanyActWebApiGroupsApi,
} from "./models/act-web-api-models-companies-company-act-web-api-groups-api.js";
export {
  actWebApiModelsCompaniesEmbeddedCompanySchema,
  type ActWebApiModelsCompaniesEmbeddedCompany,
} from "./models/act-web-api-models-companies-embedded-company.js";
export {
  actWebApiModelsCompaniesSubCompanySchema,
  type ActWebApiModelsCompaniesSubCompany,
} from "./models/act-web-api-models-companies-sub-company.js";
export {
  actWebApiModelsConfigurationConfigurationDefinitionSchema,
  type ActWebApiModelsConfigurationConfigurationDefinition,
} from "./models/act-web-api-models-configuration-configuration-definition.js";
export {
  actWebApiModelsConfigurationConfigurationSettingsSchema,
  type ActWebApiModelsConfigurationConfigurationSettings,
} from "./models/act-web-api-models-configuration-configuration-settings.js";
export {
  actWebApiModelsContactsAccessLevelSchema,
  type ActWebApiModelsContactsAccessLevel,
} from "./models/act-web-api-models-contacts-access-level.js";
export {
  actWebApiModelsContactsContactSchema,
  type ActWebApiModelsContactsContact,
} from "./models/act-web-api-models-contacts-contact.js";
export {
  actWebApiModelsContactsContactListRequestSchema,
  type ActWebApiModelsContactsContactListRequest,
} from "./models/act-web-api-models-contacts-contact-list-request.js";
export {
  actWebApiModelsContactsContactActWebApiContactsApiSchema,
  type ActWebApiModelsContactsContactActWebApiContactsApi,
} from "./models/act-web-api-models-contacts-contact-act-web-api-contacts-api.js";
export {
  actWebApiModelsContactsContactActWebApiGroupsApiSchema,
  type ActWebApiModelsContactsContactActWebApiGroupsApi,
} from "./models/act-web-api-models-contacts-contact-act-web-api-groups-api.js";
export {
  actWebApiModelsContactsEmbeddedContactSchema,
  type ActWebApiModelsContactsEmbeddedContact,
} from "./models/act-web-api-models-contacts-embedded-contact.js";
export {
  actWebApiModelsCustomEntitySchema,
  type ActWebApiModelsCustomEntity,
} from "./models/act-web-api-models-custom-entity.js";
export {
  actWebApiModelsDatabaseCurrencySchema,
  type ActWebApiModelsDatabaseCurrency,
} from "./models/act-web-api-models-database-currency.js";
export {
  actWebApiModelsDatabaseDatabaseBackupInfoSchema,
  type ActWebApiModelsDatabaseDatabaseBackupInfo,
} from "./models/act-web-api-models-database-database-backup-info.js";
export {
  actWebApiModelsDatabaseDatabaseBackupUserSchema,
  type ActWebApiModelsDatabaseDatabaseBackupUser,
} from "./models/act-web-api-models-database-database-backup-user.js";
export {
  actWebApiModelsDatabaseLockRequestSchema,
  type ActWebApiModelsDatabaseLockRequest,
} from "./models/act-web-api-models-database-lock-request.js";
export {
  actWebApiModelsDatabaseLockResultSchema,
  type ActWebApiModelsDatabaseLockResult,
} from "./models/act-web-api-models-database-lock-result.js";
export {
  actWebApiModelsDatabaseNewDatabaseRequestSchema,
  type ActWebApiModelsDatabaseNewDatabaseRequest,
} from "./models/act-web-api-models-database-new-database-request.js";
export {
  actWebApiModelsGeographicsContactCountByLocationSchema,
  type ActWebApiModelsGeographicsContactCountByLocation,
} from "./models/act-web-api-models-geographics-contact-count-by-location.js";
export {
  actWebApiModelsGeographicsCountrySchema,
  type ActWebApiModelsGeographicsCountry,
} from "./models/act-web-api-models-geographics-country.js";
export {
  actWebApiModelsGeographicsCountryActWebApiModelsGeographicsMaskSchema,
  type ActWebApiModelsGeographicsCountryActWebApiModelsGeographicsMask,
} from "./models/act-web-api-models-geographics-country-act-web-api-models-geographics-mask.js";
export {
  actWebApiModelsGeographicsMaskSchema,
  type ActWebApiModelsGeographicsMask,
} from "./models/act-web-api-models-geographics-mask.js";
export {
  actWebApiModelsGroupsEmbeddedGroupSchema,
  type ActWebApiModelsGroupsEmbeddedGroup,
} from "./models/act-web-api-models-groups-embedded-group.js";
export {
  actWebApiModelsGroupsGroupSchema,
  type ActWebApiModelsGroupsGroup,
} from "./models/act-web-api-models-groups-group.js";
export {
  actWebApiModelsGroupsGroupListRequestSchema,
  type ActWebApiModelsGroupsGroupListRequest,
} from "./models/act-web-api-models-groups-group-list-request.js";
export {
  actWebApiModelsHistoriesHistorySchema,
  type ActWebApiModelsHistoriesHistory,
} from "./models/act-web-api-models-histories-history.js";
export {
  actWebApiModelsHistoriesHistoryTypeSchema,
  type ActWebApiModelsHistoriesHistoryType,
} from "./models/act-web-api-models-histories-history-type.js";
export {
  actWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivitySchema,
  type ActWebApiModelsHistoriesHistoryTypeActWebApiModelsActivitiesClearActivity,
} from "./models/act-web-api-models-histories-history-type-act-web-api-models-activities-clear-activity.js";
export {
  actWebApiModelsImportGenerateImportSchema,
  type ActWebApiModelsImportGenerateImport,
} from "./models/act-web-api-models-import-generate-import.js";
export {
  actWebApiModelsImportImportDataRequestSchema,
  type ActWebApiModelsImportImportDataRequest,
} from "./models/act-web-api-models-import-import-data-request.js";
export {
  actWebApiModelsImportImportResultSchema,
  type ActWebApiModelsImportImportResult,
} from "./models/act-web-api-models-import-import-result.js";
export {
  actWebApiModelsImportMappingDataSchema,
  type ActWebApiModelsImportMappingData,
} from "./models/act-web-api-models-import-mapping-data.js";
export {
  actWebApiModelsImportMappingDataRequestSchema,
  type ActWebApiModelsImportMappingDataRequest,
} from "./models/act-web-api-models-import-mapping-data-request.js";
export {
  actWebApiModelsImportResolvedMappingSchema,
  type ActWebApiModelsImportResolvedMapping,
} from "./models/act-web-api-models-import-resolved-mapping.js";
export {
  actWebApiModelsImportWebImportFieldSchema,
  type ActWebApiModelsImportWebImportField,
} from "./models/act-web-api-models-import-web-import-field.js";
export {
  actWebApiModelsListsCriteriaSchema,
  type ActWebApiModelsListsCriteria,
} from "./models/act-web-api-models-lists-criteria.js";
export {
  actWebApiModelsListsDynamicListDropdownSchema,
  type ActWebApiModelsListsDynamicListDropdown,
} from "./models/act-web-api-models-lists-dynamic-list-dropdown.js";
export {
  actWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFieldsSchema,
  type ActWebApiModelsListsDynamicListDropdownActWebApiModelsListsDynamicListMetadataFields,
} from "./models/act-web-api-models-lists-dynamic-list-dropdown-act-web-api-models-lists-dynamic-list-metadata-fields.js";
export {
  actWebApiModelsListsDynamicListMetadataSchema,
  type ActWebApiModelsListsDynamicListMetadata,
} from "./models/act-web-api-models-lists-dynamic-list-metadata.js";
export {
  actWebApiModelsListsDynamicListMetadataFieldsSchema,
  type ActWebApiModelsListsDynamicListMetadataFields,
} from "./models/act-web-api-models-lists-dynamic-list-metadata-fields.js";
export {
  actWebApiModelsListsXmlValueSchema,
  type ActWebApiModelsListsXmlValue,
} from "./models/act-web-api-models-lists-xml-value.js";
export {
  actWebApiModelsMarketingAutomationCampaignSchema,
  type ActWebApiModelsMarketingAutomationCampaign,
} from "./models/act-web-api-models-marketing-automation-campaign.js";
export {
  actWebApiModelsMarketingAutomationCampaignResultSchema,
  type ActWebApiModelsMarketingAutomationCampaignResult,
} from "./models/act-web-api-models-marketing-automation-campaign-result.js";
export {
  actWebApiModelsMarketingAutomationMarketingAutomationEmailSchema,
  type ActWebApiModelsMarketingAutomationMarketingAutomationEmail,
} from "./models/act-web-api-models-marketing-automation-marketing-automation-email.js";
export {
  actWebApiModelsMetaDataPicklistsColumnBindingsSchema,
  type ActWebApiModelsMetaDataPicklistsColumnBindings,
} from "./models/act-web-api-models-meta-data-picklists-column-bindings.js";
export {
  actWebApiModelsMetaDataPicklistsCreateDropDownListSchema,
  type ActWebApiModelsMetaDataPicklistsCreateDropDownList,
} from "./models/act-web-api-models-meta-data-picklists-create-drop-down-list.js";
export {
  actWebApiModelsMetaDataPicklistsDropDownListSchema,
  type ActWebApiModelsMetaDataPicklistsDropDownList,
} from "./models/act-web-api-models-meta-data-picklists-drop-down-list.js";
export {
  actWebApiModelsMetaDataPicklistsDropDownPickListItemSchema,
  type ActWebApiModelsMetaDataPicklistsDropDownPickListItem,
} from "./models/act-web-api-models-meta-data-picklists-drop-down-pick-list-item.js";
export {
  actWebApiModelsMetaDataPicklistsPickListSchema,
  type ActWebApiModelsMetaDataPicklistsPickList,
} from "./models/act-web-api-models-meta-data-picklists-pick-list.js";
export {
  actWebApiModelsMetaDataSchemaAssignPicklistSchema,
  type ActWebApiModelsMetaDataSchemaAssignPicklist,
} from "./models/act-web-api-models-meta-data-schema-assign-picklist.js";
export {
  actWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdfSchema,
  type ActWebApiModelsMetaDataSchemaAssignPicklistVariantAtrbdf,
} from "./models/act-web-api-models-meta-data-schema-assign-picklist-variant-atrbdf.js";
export {
  actWebApiModelsMetaDataSchemaColumnSchema,
  type ActWebApiModelsMetaDataSchemaColumn,
} from "./models/act-web-api-models-meta-data-schema-column.js";
export {
  actWebApiModelsMetaDataSchemaEntitySchema,
  type ActWebApiModelsMetaDataSchemaEntity,
} from "./models/act-web-api-models-meta-data-schema-entity.js";
export {
  actWebApiModelsMetaDataSchemaFieldBehaviorSchema,
  type ActWebApiModelsMetaDataSchemaFieldBehavior,
} from "./models/act-web-api-models-meta-data-schema-field-behavior.js";
export {
  actWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkwSchema,
  type ActWebApiModelsMetaDataSchemaFieldBehaviorVariantQglvkw,
} from "./models/act-web-api-models-meta-data-schema-field-behavior-variant-qglvkw.js";
export {
  actWebApiModelsMetaDataSchemaNewColumnSchema,
  type ActWebApiModelsMetaDataSchemaNewColumn,
} from "./models/act-web-api-models-meta-data-schema-new-column.js";
export {
  actWebApiModelsMetaDataSchemaNewCustomTableSchema,
  type ActWebApiModelsMetaDataSchemaNewCustomTable,
} from "./models/act-web-api-models-meta-data-schema-new-custom-table.js";
export {
  actWebApiModelsMetaDataSchemaPickListInfoSchema,
  type ActWebApiModelsMetaDataSchemaPickListInfo,
} from "./models/act-web-api-models-meta-data-schema-pick-list-info.js";
export {
  actWebApiModelsMetaDataTypeCodesActivityTypeSchema,
  type ActWebApiModelsMetaDataTypeCodesActivityType,
} from "./models/act-web-api-models-meta-data-type-codes-activity-type.js";
export {
  actWebApiModelsMetaDataTypeCodesEnumTypesSchema,
  type ActWebApiModelsMetaDataTypeCodesEnumTypes,
} from "./models/act-web-api-models-meta-data-type-codes-enum-types.js";
export {
  actWebApiModelsMetaDataTypeCodesHistoryTypeSchema,
  type ActWebApiModelsMetaDataTypeCodesHistoryType,
} from "./models/act-web-api-models-meta-data-type-codes-history-type.js";
export {
  actWebApiModelsNotesNoteSchema,
  type ActWebApiModelsNotesNote,
} from "./models/act-web-api-models-notes-note.js";
export {
  actWebApiModelsOpportunitiesEmbeddedOpportunitySchema,
  type ActWebApiModelsOpportunitiesEmbeddedOpportunity,
} from "./models/act-web-api-models-opportunities-embedded-opportunity.js";
export {
  actWebApiModelsOpportunitiesOpportunitySchema,
  type ActWebApiModelsOpportunitiesOpportunity,
} from "./models/act-web-api-models-opportunities-opportunity.js";
export {
  actWebApiModelsOpportunitiesOpportunityListRequestSchema,
  type ActWebApiModelsOpportunitiesOpportunityListRequest,
} from "./models/act-web-api-models-opportunities-opportunity-list-request.js";
export {
  actWebApiModelsOpportunitiesOpportunityProductSchema,
  type ActWebApiModelsOpportunitiesOpportunityProduct,
} from "./models/act-web-api-models-opportunities-opportunity-product.js";
export {
  actWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApiSchema,
  type ActWebApiModelsOpportunitiesOpportunityActWebApiOpportunitiesApi,
} from "./models/act-web-api-models-opportunities-opportunity-act-web-api-opportunities-api.js";
export {
  actWebApiModelsOpportunitiesProcessSchema,
  type ActWebApiModelsOpportunitiesProcess,
} from "./models/act-web-api-models-opportunities-process.js";
export {
  actWebApiModelsOpportunitiesProcessRequestSchema,
  type ActWebApiModelsOpportunitiesProcessRequest,
} from "./models/act-web-api-models-opportunities-process-request.js";
export {
  actWebApiModelsOpportunitiesProcessVariantAziqqtSchema,
  type ActWebApiModelsOpportunitiesProcessVariantAziqqt,
} from "./models/act-web-api-models-opportunities-process-variant-aziqqt.js";
export {
  actWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApiSchema,
  type ActWebApiModelsOpportunitiesProcessActWebApiOpportunitiesApi,
} from "./models/act-web-api-models-opportunities-process-act-web-api-opportunities-api.js";
export {
  actWebApiModelsOpportunitiesProcessActWebApiModelsOpportunitiesStageSchema,
  type ActWebApiModelsOpportunitiesProcessActWebApiModelsOpportunitiesStage,
} from "./models/act-web-api-models-opportunities-process-act-web-api-models-opportunities-stage.js";
export {
  actWebApiModelsOpportunitiesStageSchema,
  type ActWebApiModelsOpportunitiesStage,
} from "./models/act-web-api-models-opportunities-stage.js";
export {
  actWebApiModelsOpportunitiesStageInfoSchema,
  type ActWebApiModelsOpportunitiesStageInfo,
} from "./models/act-web-api-models-opportunities-stage-info.js";
export {
  actWebApiModelsOpportunitiesStageVariantVthvwcSchema,
  type ActWebApiModelsOpportunitiesStageVariantVthvwc,
} from "./models/act-web-api-models-opportunities-stage-variant-vthvwc.js";
export {
  actWebApiModelsOpportunitiesStageActWebApiOpportunitiesApiSchema,
  type ActWebApiModelsOpportunitiesStageActWebApiOpportunitiesApi,
} from "./models/act-web-api-models-opportunities-stage-act-web-api-opportunities-api.js";
export {
  actWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunitySchema,
  type ActWebApiModelsOpportunitiesStageActWebApiModelsOpportunitiesOpportunity,
} from "./models/act-web-api-models-opportunities-stage-act-web-api-models-opportunities-opportunity.js";
export {
  actWebApiModelsPreferencesCalendarColorPaletteSchema,
  type ActWebApiModelsPreferencesCalendarColorPalette,
} from "./models/act-web-api-models-preferences-calendar-color-palette.js";
export {
  actWebApiModelsPreferencesDuplicatesFieldSchema,
  type ActWebApiModelsPreferencesDuplicatesField,
} from "./models/act-web-api-models-preferences-duplicates-field.js";
export {
  actWebApiModelsPreferencesDuplicatesPreferencesSchema,
  type ActWebApiModelsPreferencesDuplicatesPreferences,
} from "./models/act-web-api-models-preferences-duplicates-preferences.js";
export {
  actWebApiModelsPreferencesNameAffixSettingSchema,
  type ActWebApiModelsPreferencesNameAffixSetting,
} from "./models/act-web-api-models-preferences-name-affix-setting.js";
export {
  actWebApiModelsPreferencesSalutationNamePreferencesSchema,
  type ActWebApiModelsPreferencesSalutationNamePreferences,
} from "./models/act-web-api-models-preferences-salutation-name-preferences.js";
export {
  actWebApiModelsPreferencesSalutationSettingSchema,
  type ActWebApiModelsPreferencesSalutationSetting,
} from "./models/act-web-api-models-preferences-salutation-setting.js";
export {
  actWebApiModelsPreferencesTaskDefaultPreferencesSchema,
  type ActWebApiModelsPreferencesTaskDefaultPreferences,
} from "./models/act-web-api-models-preferences-task-default-preferences.js";
export {
  actWebApiModelsPreferencesTaskPreferencesSchema,
  type ActWebApiModelsPreferencesTaskPreferences,
} from "./models/act-web-api-models-preferences-task-preferences.js";
export {
  actWebApiModelsPreferencesTaskTypeDropDownFieldPreferencesSchema,
  type ActWebApiModelsPreferencesTaskTypeDropDownFieldPreferences,
} from "./models/act-web-api-models-preferences-task-type-drop-down-field-preferences.js";
export {
  actWebApiModelsProductsProductSchema,
  type ActWebApiModelsProductsProduct,
} from "./models/act-web-api-models-products-product.js";
export {
  actWebApiModelsSupplementalFilesLayoutSchema,
  type ActWebApiModelsSupplementalFilesLayout,
} from "./models/act-web-api-models-supplemental-files-layout.js";
export {
  actWebApiModelsSyncDataActivitySyncInfoSchema,
  type ActWebApiModelsSyncDataActivitySyncInfo,
} from "./models/act-web-api-models-sync-data-activity-sync-info.js";
export {
  actWebApiModelsTaskTypesTaskTypeSchema,
  type ActWebApiModelsTaskTypesTaskType,
} from "./models/act-web-api-models-task-types-task-type.js";
export {
  actWebApiModelsTaskTypesTaskTypesHistoryTypeSchema,
  type ActWebApiModelsTaskTypesTaskTypesHistoryType,
} from "./models/act-web-api-models-task-types-task-types-history-type.js";
export {
  actWebApiModelsTasksAlarmRequestSchema,
  type ActWebApiModelsTasksAlarmRequest,
} from "./models/act-web-api-models-tasks-alarm-request.js";
export {
  actWebApiModelsTasksClearAlarmsRequestSchema,
  type ActWebApiModelsTasksClearAlarmsRequest,
} from "./models/act-web-api-models-tasks-clear-alarms-request.js";
export {
  actWebApiModelsTasksClearResultTypeSchema,
  type ActWebApiModelsTasksClearResultType,
} from "./models/act-web-api-models-tasks-clear-result-type.js";
export {
  actWebApiModelsTasksClearTaskHistorySchema,
  type ActWebApiModelsTasksClearTaskHistory,
} from "./models/act-web-api-models-tasks-clear-task-history.js";
export {
  actWebApiModelsTasksSnoozeAlarmsRequestSchema,
  type ActWebApiModelsTasksSnoozeAlarmsRequest,
} from "./models/act-web-api-models-tasks-snooze-alarms-request.js";
export {
  actWebApiModelsTasksTaskClearRequestSchema,
  type ActWebApiModelsTasksTaskClearRequest,
} from "./models/act-web-api-models-tasks-task-clear-request.js";
export {
  actWebApiModelsTasksTaskListClearRequestSchema,
  type ActWebApiModelsTasksTaskListClearRequest,
} from "./models/act-web-api-models-tasks-task-list-clear-request.js";
export {
  actWebApiModelsTasksTaskListRequestSchema,
  type ActWebApiModelsTasksTaskListRequest,
} from "./models/act-web-api-models-tasks-task-list-request.js";
export {
  actWebApiModelsTeamsTeamSchema,
  type ActWebApiModelsTeamsTeam,
} from "./models/act-web-api-models-teams-team.js";
export {
  actWebApiModelsUsersAccessorSchema,
  type ActWebApiModelsUsersAccessor,
} from "./models/act-web-api-models-users-accessor.js";
export {
  actWebApiModelsUsersConvertContactSchema,
  type ActWebApiModelsUsersConvertContact,
} from "./models/act-web-api-models-users-convert-contact.js";
export {
  actWebApiModelsUsersCurrencySettingsSchema,
  type ActWebApiModelsUsersCurrencySettings,
} from "./models/act-web-api-models-users-currency-settings.js";
export {
  actWebApiModelsUsersFeatureSchema,
  type ActWebApiModelsUsersFeature,
} from "./models/act-web-api-models-users-feature.js";
export {
  actWebApiModelsUsersFeatureSetSchema,
  type ActWebApiModelsUsersFeatureSet,
} from "./models/act-web-api-models-users-feature-set.js";
export {
  actWebApiModelsUsersFeatureSetActWebApiModelsUsersFeatureSchema,
  type ActWebApiModelsUsersFeatureSetActWebApiModelsUsersFeature,
} from "./models/act-web-api-models-users-feature-set-act-web-api-models-users-feature.js";
export {
  actWebApiModelsUsersHyperLinksSchema,
  type ActWebApiModelsUsersHyperLinks,
} from "./models/act-web-api-models-users-hyper-links.js";
export {
  actWebApiModelsUsersNewUserSchema,
  type ActWebApiModelsUsersNewUser,
} from "./models/act-web-api-models-users-new-user.js";
export {
  actWebApiModelsUsersOpportunityPipelineViewSettingsSchema,
  type ActWebApiModelsUsersOpportunityPipelineViewSettings,
} from "./models/act-web-api-models-users-opportunity-pipeline-view-settings.js";
export {
  actWebApiModelsUsersPermissionSchema,
  type ActWebApiModelsUsersPermission,
} from "./models/act-web-api-models-users-permission.js";
export {
  actWebApiModelsUsersPreferenceSchema,
  type ActWebApiModelsUsersPreference,
} from "./models/act-web-api-models-users-preference.js";
export {
  actWebApiModelsUsersUserInfoSchema,
  type ActWebApiModelsUsersUserInfo,
} from "./models/act-web-api-models-users-user-info.js";
export {
  actWebApiModelsUsersWebInfoSchema,
  type ActWebApiModelsUsersWebInfo,
} from "./models/act-web-api-models-users-web-info.js";
export {
  actWebApiModelsUtilitiesCultureSchema,
  type ActWebApiModelsUtilitiesCulture,
} from "./models/act-web-api-models-utilities-culture.js";
export {
  actWebApiModelsUtilitiesDateFormatSchema,
  type ActWebApiModelsUtilitiesDateFormat,
} from "./models/act-web-api-models-utilities-date-format.js";
export {
  actWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCultureSchema,
  type ActWebApiModelsUtilitiesDateFormatActWebApiModelsUtilitiesCulture,
} from "./models/act-web-api-models-utilities-date-format-act-web-api-models-utilities-culture.js";
export {
  actWebApiModelsUtilitiesLicenseInfoSchema,
  type ActWebApiModelsUtilitiesLicenseInfo,
} from "./models/act-web-api-models-utilities-license-info.js";
export {
  actWebApiModelsUtilitiesSystemInfoSchema,
  type ActWebApiModelsUtilitiesSystemInfo,
} from "./models/act-web-api-models-utilities-system-info.js";
export {
  actWebApiModelsWebHooksRegistrationViewModelSchema,
  type ActWebApiModelsWebHooksRegistrationViewModel,
} from "./models/act-web-api-models-web-hooks-registration-view-model.js";
export {
  actWebApiModelsWebHooksWebhookRequestSchema,
  type ActWebApiModelsWebHooksWebhookRequest,
} from "./models/act-web-api-models-web-hooks-webhook-request.js";
export { ArgsInterval, argsIntervalSchema } from "./models/args-interval.js";
export { FilterBy, filterBySchema } from "./models/filter-by.js";
export { Format, formatSchema } from "./models/format.js";
export { PhoneFormat, phoneFormatSchema } from "./models/phone-format.js";
export {
  RecordTypeActWebApiPreferencesApi,
  recordTypeActWebApiPreferencesApiSchema,
} from "./models/record-type-act-web-api-preferences-api.js";
export { Restriction, restrictionSchema } from "./models/restriction.js";
export { ShowFor, showForSchema } from "./models/show-for.js";
export {
  ShowForDocumentsGetByGroupEe07Fd6E,
  showForDocumentsGetByGroupEe07Fd6ESchema,
} from "./models/show-for-documents-get-by-group-ee07-fd6-e.js";
export {
  ShowForHistoryGetByGroupB093613F,
  showForHistoryGetByGroupB093613FSchema,
} from "./models/show-for-history-get-by-group-b093613-f.js";
export {
  ShowForNotesGetByGroup032215Ff,
  showForNotesGetByGroup032215FfSchema,
} from "./models/show-for-notes-get-by-group032215-ff.js";
export { Status, statusSchema } from "./models/status.js";

export {
  CoreError as ActError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
