import * as outputs from "../types/output";
export interface ConnectionConfigurations {
    streams: outputs.ConnectionConfigurationsStream[];
}
export interface ConnectionConfigurationsStream {
    /**
     * Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if <span pulumi-lang-nodejs="`syncMode`" pulumi-lang-dotnet="`SyncMode`" pulumi-lang-go="`syncMode`" pulumi-lang-python="`sync_mode`" pulumi-lang-yaml="`syncMode`" pulumi-lang-java="`syncMode`" pulumi-lang-hcl="`sync_mode`">`syncMode`</span> is <span pulumi-lang-nodejs="`incremental`" pulumi-lang-dotnet="`Incremental`" pulumi-lang-go="`incremental`" pulumi-lang-python="`incremental`" pulumi-lang-yaml="`incremental`" pulumi-lang-java="`incremental`" pulumi-lang-hcl="`incremental`">`incremental`</span> unless there is a default.
     */
    cursorFields: string[];
    /**
     * The name of the destination object that this stream will be written to, used for data activation destinations.
     */
    destinationObjectName: string;
    /**
     * Whether to move raw files from the source to the destination during the sync.
     */
    includeFiles: boolean;
    /**
     * Mappers that should be applied to the stream before writing to the destination.
     */
    mappers: outputs.ConnectionConfigurationsStreamMapper[];
    /**
     * Not Null
     */
    name: string;
    /**
     * Namespace of the stream.
     */
    namespace: string;
    /**
     * Paths to the fields that will be used as primary key. This field is REQUIRED if <span pulumi-lang-nodejs="`destinationSyncMode`" pulumi-lang-dotnet="`DestinationSyncMode`" pulumi-lang-go="`destinationSyncMode`" pulumi-lang-python="`destination_sync_mode`" pulumi-lang-yaml="`destinationSyncMode`" pulumi-lang-java="`destinationSyncMode`" pulumi-lang-hcl="`destination_sync_mode`">`destinationSyncMode`</span> is `*_dedup` unless it is already supplied by the source schema.
     */
    primaryKeys: string[][];
    /**
     * Paths to the fields that will be included in the configured catalog.
     */
    selectedFields: outputs.ConnectionConfigurationsStreamSelectedField[];
    /**
     * must be one of [<span pulumi-lang-nodejs=""fullRefreshOverwrite"" pulumi-lang-dotnet=""FullRefreshOverwrite"" pulumi-lang-go=""fullRefreshOverwrite"" pulumi-lang-python=""full_refresh_overwrite"" pulumi-lang-yaml=""fullRefreshOverwrite"" pulumi-lang-java=""fullRefreshOverwrite"" pulumi-lang-hcl=""full_refresh_overwrite"">"fullRefreshOverwrite"</span>, <span pulumi-lang-nodejs=""fullRefreshOverwriteDeduped"" pulumi-lang-dotnet=""FullRefreshOverwriteDeduped"" pulumi-lang-go=""fullRefreshOverwriteDeduped"" pulumi-lang-python=""full_refresh_overwrite_deduped"" pulumi-lang-yaml=""fullRefreshOverwriteDeduped"" pulumi-lang-java=""fullRefreshOverwriteDeduped"" pulumi-lang-hcl=""full_refresh_overwrite_deduped"">"fullRefreshOverwriteDeduped"</span>, <span pulumi-lang-nodejs=""fullRefreshAppend"" pulumi-lang-dotnet=""FullRefreshAppend"" pulumi-lang-go=""fullRefreshAppend"" pulumi-lang-python=""full_refresh_append"" pulumi-lang-yaml=""fullRefreshAppend"" pulumi-lang-java=""fullRefreshAppend"" pulumi-lang-hcl=""full_refresh_append"">"fullRefreshAppend"</span>, <span pulumi-lang-nodejs=""fullRefreshUpdate"" pulumi-lang-dotnet=""FullRefreshUpdate"" pulumi-lang-go=""fullRefreshUpdate"" pulumi-lang-python=""full_refresh_update"" pulumi-lang-yaml=""fullRefreshUpdate"" pulumi-lang-java=""fullRefreshUpdate"" pulumi-lang-hcl=""full_refresh_update"">"fullRefreshUpdate"</span>, <span pulumi-lang-nodejs=""fullRefreshSoftDelete"" pulumi-lang-dotnet=""FullRefreshSoftDelete"" pulumi-lang-go=""fullRefreshSoftDelete"" pulumi-lang-python=""full_refresh_soft_delete"" pulumi-lang-yaml=""fullRefreshSoftDelete"" pulumi-lang-java=""fullRefreshSoftDelete"" pulumi-lang-hcl=""full_refresh_soft_delete"">"fullRefreshSoftDelete"</span>, <span pulumi-lang-nodejs=""incrementalAppend"" pulumi-lang-dotnet=""IncrementalAppend"" pulumi-lang-go=""incrementalAppend"" pulumi-lang-python=""incremental_append"" pulumi-lang-yaml=""incrementalAppend"" pulumi-lang-java=""incrementalAppend"" pulumi-lang-hcl=""incremental_append"">"incrementalAppend"</span>, <span pulumi-lang-nodejs=""incrementalDedupedHistory"" pulumi-lang-dotnet=""IncrementalDedupedHistory"" pulumi-lang-go=""incrementalDedupedHistory"" pulumi-lang-python=""incremental_deduped_history"" pulumi-lang-yaml=""incrementalDedupedHistory"" pulumi-lang-java=""incrementalDedupedHistory"" pulumi-lang-hcl=""incremental_deduped_history"">"incrementalDedupedHistory"</span>, <span pulumi-lang-nodejs=""incrementalUpdate"" pulumi-lang-dotnet=""IncrementalUpdate"" pulumi-lang-go=""incrementalUpdate"" pulumi-lang-python=""incremental_update"" pulumi-lang-yaml=""incrementalUpdate"" pulumi-lang-java=""incrementalUpdate"" pulumi-lang-hcl=""incremental_update"">"incrementalUpdate"</span>, <span pulumi-lang-nodejs=""incrementalSoftDelete"" pulumi-lang-dotnet=""IncrementalSoftDelete"" pulumi-lang-go=""incrementalSoftDelete"" pulumi-lang-python=""incremental_soft_delete"" pulumi-lang-yaml=""incrementalSoftDelete"" pulumi-lang-java=""incrementalSoftDelete"" pulumi-lang-hcl=""incremental_soft_delete"">"incrementalSoftDelete"</span>]
     */
    syncMode: string;
}
export interface ConnectionConfigurationsStreamMapper {
    id: string;
    /**
     * The values required to configure the mapper. Not Null
     */
    mapperConfiguration: outputs.ConnectionConfigurationsStreamMapperMapperConfiguration;
    /**
     * Not Null; must be one of ["hashing", "field-renaming", "row-filtering", "encryption", "field-filtering"]
     */
    type: string;
}
export interface ConnectionConfigurationsStreamMapperMapperConfiguration {
    encryption?: outputs.ConnectionConfigurationsStreamMapperMapperConfigurationEncryption;
    fieldFiltering?: outputs.ConnectionConfigurationsStreamMapperMapperConfigurationFieldFiltering;
    fieldRenaming?: outputs.ConnectionConfigurationsStreamMapperMapperConfigurationFieldRenaming;
    hashing?: outputs.ConnectionConfigurationsStreamMapperMapperConfigurationHashing;
    rowFiltering?: outputs.ConnectionConfigurationsStreamMapperMapperConfigurationRowFiltering;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationEncryption {
    aes?: outputs.ConnectionConfigurationsStreamMapperMapperConfigurationEncryptionAes;
    rsa?: outputs.ConnectionConfigurationsStreamMapperMapperConfigurationEncryptionRsa;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationEncryptionAes {
    /**
     * Not Null; must be one of ["RSA", "AES"]
     */
    algorithm: string;
    /**
     * Not Null
     */
    fieldNameSuffix: string;
    /**
     * Not Null
     */
    key: string;
    /**
     * Not Null; must be one of ["CBC", "CFB", "OFB", "CTR", "GCM", "ECB"]
     */
    mode: string;
    /**
     * Not Null; must be one of ["NoPadding", "PKCS5Padding"]
     */
    padding: string;
    /**
     * Not Null
     */
    targetField: string;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationEncryptionRsa {
    /**
     * Not Null; must be one of ["RSA", "AES"]
     */
    algorithm: string;
    /**
     * Not Null
     */
    fieldNameSuffix: string;
    /**
     * Not Null
     */
    publicKey: string;
    /**
     * Not Null
     */
    targetField: string;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationFieldFiltering {
    /**
     * The name of the field to filter. Not Null
     */
    targetField: string;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationFieldRenaming {
    /**
     * The new name for the field after renaming. Not Null
     */
    newFieldName: string;
    /**
     * The current name of the field to rename. Not Null
     */
    originalFieldName: string;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationHashing {
    /**
     * The suffix to append to the field name after hashing. Not Null
     */
    fieldNameSuffix: string;
    /**
     * The hashing algorithm to use. Not Null; must be one of ["MD2", "MD5", "SHA-1", "SHA-224", "SHA-256", "SHA-384", "SHA-512"]
     */
    method: string;
    /**
     * The name of the field to be hashed. Not Null
     */
    targetField: string;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationRowFiltering {
    /**
     * Not Null; Parsed as JSON.
     */
    conditions: string;
}
export interface ConnectionConfigurationsStreamSelectedField {
    fieldPaths: string[];
}
export interface ConnectionSchedule {
    basicTiming: string;
    cronExpression: string;
    /**
     * Not Null; must be one of ["manual", "cron"]
     */
    scheduleType: string;
}
export interface ConnectionTag {
    /**
     * Not Null
     */
    color: string;
    /**
     * Not Null
     */
    name: string;
    /**
     * Not Null
     */
    tagId: string;
    /**
     * Not Null
     */
    workspaceId: string;
}
export interface DestinationResourceAllocation {
    /**
     * optional resource requirements to run workers (blank for unbounded allocations)
     */
    default: outputs.DestinationResourceAllocationDefault;
    jobSpecifics: outputs.DestinationResourceAllocationJobSpecific[];
}
export interface DestinationResourceAllocationDefault {
    cpuLimit: string;
    cpuRequest: string;
    ephemeralStorageLimit: string;
    ephemeralStorageRequest: string;
    memoryLimit: string;
    memoryRequest: string;
}
export interface DestinationResourceAllocationJobSpecific {
    /**
     * enum that describes the different types of jobs that the platform runs. Not Null; must be one of [<span pulumi-lang-nodejs=""getSpec"" pulumi-lang-dotnet=""GetSpec"" pulumi-lang-go=""getSpec"" pulumi-lang-python=""get_spec"" pulumi-lang-yaml=""getSpec"" pulumi-lang-java=""getSpec"" pulumi-lang-hcl=""get_spec"">"getSpec"</span>, <span pulumi-lang-nodejs=""checkConnection"" pulumi-lang-dotnet=""CheckConnection"" pulumi-lang-go=""checkConnection"" pulumi-lang-python=""check_connection"" pulumi-lang-yaml=""checkConnection"" pulumi-lang-java=""checkConnection"" pulumi-lang-hcl=""check_connection"">"checkConnection"</span>, <span pulumi-lang-nodejs=""discoverSchema"" pulumi-lang-dotnet=""DiscoverSchema"" pulumi-lang-go=""discoverSchema"" pulumi-lang-python=""discover_schema"" pulumi-lang-yaml=""discoverSchema"" pulumi-lang-java=""discoverSchema"" pulumi-lang-hcl=""discover_schema"">"discoverSchema"</span>, "sync", <span pulumi-lang-nodejs=""resetConnection"" pulumi-lang-dotnet=""ResetConnection"" pulumi-lang-go=""resetConnection"" pulumi-lang-python=""reset_connection"" pulumi-lang-yaml=""resetConnection"" pulumi-lang-java=""resetConnection"" pulumi-lang-hcl=""reset_connection"">"resetConnection"</span>, <span pulumi-lang-nodejs=""connectionUpdater"" pulumi-lang-dotnet=""ConnectionUpdater"" pulumi-lang-go=""connectionUpdater"" pulumi-lang-python=""connection_updater"" pulumi-lang-yaml=""connectionUpdater"" pulumi-lang-java=""connectionUpdater"" pulumi-lang-hcl=""connection_updater"">"connectionUpdater"</span>, "replicate"]
     */
    jobType: string;
    /**
     * optional resource requirements to run workers (blank for unbounded allocations). Not Null
     */
    resourceRequirements: outputs.DestinationResourceAllocationJobSpecificResourceRequirements;
}
export interface DestinationResourceAllocationJobSpecificResourceRequirements {
    cpuLimit: string;
    cpuRequest: string;
    ephemeralStorageLimit: string;
    ephemeralStorageRequest: string;
    memoryLimit: string;
    memoryRequest: string;
}
export interface GetConnectionConfigurations {
    streams: outputs.GetConnectionConfigurationsStream[];
}
export interface GetConnectionConfigurationsStream {
    /**
     * Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if <span pulumi-lang-nodejs="`syncMode`" pulumi-lang-dotnet="`SyncMode`" pulumi-lang-go="`syncMode`" pulumi-lang-python="`sync_mode`" pulumi-lang-yaml="`syncMode`" pulumi-lang-java="`syncMode`" pulumi-lang-hcl="`sync_mode`">`syncMode`</span> is <span pulumi-lang-nodejs="`incremental`" pulumi-lang-dotnet="`Incremental`" pulumi-lang-go="`incremental`" pulumi-lang-python="`incremental`" pulumi-lang-yaml="`incremental`" pulumi-lang-java="`incremental`" pulumi-lang-hcl="`incremental`">`incremental`</span> unless there is a default.
     */
    cursorFields: string[];
    /**
     * The name of the destination object that this stream will be written to, used for data activation destinations.
     */
    destinationObjectName: string;
    /**
     * Whether to move raw files from the source to the destination during the sync.
     */
    includeFiles: boolean;
    /**
     * Mappers that should be applied to the stream before writing to the destination.
     */
    mappers: outputs.GetConnectionConfigurationsStreamMapper[];
    name: string;
    /**
     * Namespace of the stream.
     */
    namespace: string;
    /**
     * Paths to the fields that will be used as primary key. This field is REQUIRED if <span pulumi-lang-nodejs="`destinationSyncMode`" pulumi-lang-dotnet="`DestinationSyncMode`" pulumi-lang-go="`destinationSyncMode`" pulumi-lang-python="`destination_sync_mode`" pulumi-lang-yaml="`destinationSyncMode`" pulumi-lang-java="`destinationSyncMode`" pulumi-lang-hcl="`destination_sync_mode`">`destinationSyncMode`</span> is `*_dedup` unless it is already supplied by the source schema.
     */
    primaryKeys: string[][];
    /**
     * Paths to the fields that will be included in the configured catalog.
     */
    selectedFields: outputs.GetConnectionConfigurationsStreamSelectedField[];
    syncMode: string;
}
export interface GetConnectionConfigurationsStreamMapper {
    id: string;
    /**
     * The values required to configure the mapper.
     */
    mapperConfiguration: outputs.GetConnectionConfigurationsStreamMapperMapperConfiguration;
    type: string;
}
export interface GetConnectionConfigurationsStreamMapperMapperConfiguration {
    encryption: outputs.GetConnectionConfigurationsStreamMapperMapperConfigurationEncryption;
    fieldFiltering: outputs.GetConnectionConfigurationsStreamMapperMapperConfigurationFieldFiltering;
    fieldRenaming: outputs.GetConnectionConfigurationsStreamMapperMapperConfigurationFieldRenaming;
    hashing: outputs.GetConnectionConfigurationsStreamMapperMapperConfigurationHashing;
    rowFiltering: outputs.GetConnectionConfigurationsStreamMapperMapperConfigurationRowFiltering;
}
export interface GetConnectionConfigurationsStreamMapperMapperConfigurationEncryption {
    aes: outputs.GetConnectionConfigurationsStreamMapperMapperConfigurationEncryptionAes;
    rsa: outputs.GetConnectionConfigurationsStreamMapperMapperConfigurationEncryptionRsa;
}
export interface GetConnectionConfigurationsStreamMapperMapperConfigurationEncryptionAes {
    algorithm: string;
    fieldNameSuffix: string;
    key: string;
    mode: string;
    padding: string;
    targetField: string;
}
export interface GetConnectionConfigurationsStreamMapperMapperConfigurationEncryptionRsa {
    algorithm: string;
    fieldNameSuffix: string;
    publicKey: string;
    targetField: string;
}
export interface GetConnectionConfigurationsStreamMapperMapperConfigurationFieldFiltering {
    /**
     * The name of the field to filter.
     */
    targetField: string;
}
export interface GetConnectionConfigurationsStreamMapperMapperConfigurationFieldRenaming {
    /**
     * The new name for the field after renaming.
     */
    newFieldName: string;
    /**
     * The current name of the field to rename.
     */
    originalFieldName: string;
}
export interface GetConnectionConfigurationsStreamMapperMapperConfigurationHashing {
    /**
     * The suffix to append to the field name after hashing.
     */
    fieldNameSuffix: string;
    /**
     * The hashing algorithm to use.
     */
    method: string;
    /**
     * The name of the field to be hashed.
     */
    targetField: string;
}
export interface GetConnectionConfigurationsStreamMapperMapperConfigurationRowFiltering {
    /**
     * Parsed as JSON.
     */
    conditions: string;
}
export interface GetConnectionConfigurationsStreamSelectedField {
    fieldPaths: string[];
}
export interface GetConnectionSchedule {
    basicTiming: string;
    cronExpression: string;
    scheduleType: string;
}
export interface GetConnectionTag {
    color: string;
    name: string;
    tagId: string;
    workspaceId: string;
}
export interface GetConnectionsData {
    /**
     * A list of configured stream options for a connection.
     */
    configurations: outputs.GetConnectionsDataConfigurations;
    connectionId: string;
    createdAt: number;
    destinationId: string;
    name: string;
    /**
     * Define the location where the data will be stored in the destination
     */
    namespaceDefinition: string;
    namespaceFormat: string;
    /**
     * Set how Airbyte handles syncs when it detects a non-breaking schema change in the source
     */
    nonBreakingSchemaUpdatesBehavior: string;
    prefix: string;
    /**
     * schedule for when the the connection should run, per the schedule type
     */
    schedule: outputs.GetConnectionsDataSchedule;
    sourceId: string;
    status: string;
    statusReason: string;
    tags: outputs.GetConnectionsDataTag[];
    workspaceId: string;
}
export interface GetConnectionsDataConfigurations {
    streams: outputs.GetConnectionsDataConfigurationsStream[];
}
export interface GetConnectionsDataConfigurationsStream {
    /**
     * Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if <span pulumi-lang-nodejs="`syncMode`" pulumi-lang-dotnet="`SyncMode`" pulumi-lang-go="`syncMode`" pulumi-lang-python="`sync_mode`" pulumi-lang-yaml="`syncMode`" pulumi-lang-java="`syncMode`" pulumi-lang-hcl="`sync_mode`">`syncMode`</span> is <span pulumi-lang-nodejs="`incremental`" pulumi-lang-dotnet="`Incremental`" pulumi-lang-go="`incremental`" pulumi-lang-python="`incremental`" pulumi-lang-yaml="`incremental`" pulumi-lang-java="`incremental`" pulumi-lang-hcl="`incremental`">`incremental`</span> unless there is a default.
     */
    cursorFields: string[];
    /**
     * The name of the destination object that this stream will be written to, used for data activation destinations.
     */
    destinationObjectName: string;
    /**
     * Whether to move raw files from the source to the destination during the sync.
     */
    includeFiles: boolean;
    /**
     * Mappers that should be applied to the stream before writing to the destination.
     */
    mappers: outputs.GetConnectionsDataConfigurationsStreamMapper[];
    name: string;
    /**
     * Namespace of the stream.
     */
    namespace: string;
    /**
     * Paths to the fields that will be used as primary key. This field is REQUIRED if <span pulumi-lang-nodejs="`destinationSyncMode`" pulumi-lang-dotnet="`DestinationSyncMode`" pulumi-lang-go="`destinationSyncMode`" pulumi-lang-python="`destination_sync_mode`" pulumi-lang-yaml="`destinationSyncMode`" pulumi-lang-java="`destinationSyncMode`" pulumi-lang-hcl="`destination_sync_mode`">`destinationSyncMode`</span> is `*_dedup` unless it is already supplied by the source schema.
     */
    primaryKeys: string[][];
    /**
     * Paths to the fields that will be included in the configured catalog.
     */
    selectedFields: outputs.GetConnectionsDataConfigurationsStreamSelectedField[];
    syncMode: string;
}
export interface GetConnectionsDataConfigurationsStreamMapper {
    id: string;
    /**
     * The values required to configure the mapper.
     */
    mapperConfiguration: outputs.GetConnectionsDataConfigurationsStreamMapperMapperConfiguration;
    type: string;
}
export interface GetConnectionsDataConfigurationsStreamMapperMapperConfiguration {
    encryption: outputs.GetConnectionsDataConfigurationsStreamMapperMapperConfigurationEncryption;
    fieldFiltering: outputs.GetConnectionsDataConfigurationsStreamMapperMapperConfigurationFieldFiltering;
    fieldRenaming: outputs.GetConnectionsDataConfigurationsStreamMapperMapperConfigurationFieldRenaming;
    hashing: outputs.GetConnectionsDataConfigurationsStreamMapperMapperConfigurationHashing;
    rowFiltering: outputs.GetConnectionsDataConfigurationsStreamMapperMapperConfigurationRowFiltering;
}
export interface GetConnectionsDataConfigurationsStreamMapperMapperConfigurationEncryption {
    aes: outputs.GetConnectionsDataConfigurationsStreamMapperMapperConfigurationEncryptionAes;
    rsa: outputs.GetConnectionsDataConfigurationsStreamMapperMapperConfigurationEncryptionRsa;
}
export interface GetConnectionsDataConfigurationsStreamMapperMapperConfigurationEncryptionAes {
    algorithm: string;
    fieldNameSuffix: string;
    key: string;
    mode: string;
    padding: string;
    targetField: string;
}
export interface GetConnectionsDataConfigurationsStreamMapperMapperConfigurationEncryptionRsa {
    algorithm: string;
    fieldNameSuffix: string;
    publicKey: string;
    targetField: string;
}
export interface GetConnectionsDataConfigurationsStreamMapperMapperConfigurationFieldFiltering {
    /**
     * The name of the field to filter.
     */
    targetField: string;
}
export interface GetConnectionsDataConfigurationsStreamMapperMapperConfigurationFieldRenaming {
    /**
     * The new name for the field after renaming.
     */
    newFieldName: string;
    /**
     * The current name of the field to rename.
     */
    originalFieldName: string;
}
export interface GetConnectionsDataConfigurationsStreamMapperMapperConfigurationHashing {
    /**
     * The suffix to append to the field name after hashing.
     */
    fieldNameSuffix: string;
    /**
     * The hashing algorithm to use.
     */
    method: string;
    /**
     * The name of the field to be hashed.
     */
    targetField: string;
}
export interface GetConnectionsDataConfigurationsStreamMapperMapperConfigurationRowFiltering {
    /**
     * Parsed as JSON.
     */
    conditions: string;
}
export interface GetConnectionsDataConfigurationsStreamSelectedField {
    fieldPaths: string[];
}
export interface GetConnectionsDataSchedule {
    basicTiming: string;
    cronExpression: string;
    scheduleType: string;
}
export interface GetConnectionsDataTag {
    color: string;
    name: string;
    tagId: string;
    workspaceId: string;
}
export interface GetDestinationResourceAllocation {
    /**
     * optional resource requirements to run workers (blank for unbounded allocations)
     */
    default: outputs.GetDestinationResourceAllocationDefault;
    jobSpecifics: outputs.GetDestinationResourceAllocationJobSpecific[];
}
export interface GetDestinationResourceAllocationDefault {
    cpuLimit: string;
    cpuRequest: string;
    ephemeralStorageLimit: string;
    ephemeralStorageRequest: string;
    memoryLimit: string;
    memoryRequest: string;
}
export interface GetDestinationResourceAllocationJobSpecific {
    /**
     * enum that describes the different types of jobs that the platform runs.
     */
    jobType: string;
    /**
     * optional resource requirements to run workers (blank for unbounded allocations)
     */
    resourceRequirements: outputs.GetDestinationResourceAllocationJobSpecificResourceRequirements;
}
export interface GetDestinationResourceAllocationJobSpecificResourceRequirements {
    cpuLimit: string;
    cpuRequest: string;
    ephemeralStorageLimit: string;
    ephemeralStorageRequest: string;
    memoryLimit: string;
    memoryRequest: string;
}
export interface GetSourceResourceAllocation {
    /**
     * optional resource requirements to run workers (blank for unbounded allocations)
     */
    default: outputs.GetSourceResourceAllocationDefault;
    jobSpecifics: outputs.GetSourceResourceAllocationJobSpecific[];
}
export interface GetSourceResourceAllocationDefault {
    cpuLimit: string;
    cpuRequest: string;
    ephemeralStorageLimit: string;
    ephemeralStorageRequest: string;
    memoryLimit: string;
    memoryRequest: string;
}
export interface GetSourceResourceAllocationJobSpecific {
    /**
     * enum that describes the different types of jobs that the platform runs.
     */
    jobType: string;
    /**
     * optional resource requirements to run workers (blank for unbounded allocations)
     */
    resourceRequirements: outputs.GetSourceResourceAllocationJobSpecificResourceRequirements;
}
export interface GetSourceResourceAllocationJobSpecificResourceRequirements {
    cpuLimit: string;
    cpuRequest: string;
    ephemeralStorageLimit: string;
    ephemeralStorageRequest: string;
    memoryLimit: string;
    memoryRequest: string;
}
export interface GetWorkspaceNotifications {
    /**
     * Configures a notification.
     */
    connectionUpdate: outputs.GetWorkspaceNotificationsConnectionUpdate;
    /**
     * Configures a notification.
     */
    connectionUpdateActionRequired: outputs.GetWorkspaceNotificationsConnectionUpdateActionRequired;
    /**
     * Configures a notification.
     */
    failure: outputs.GetWorkspaceNotificationsFailure;
    /**
     * Configures a notification.
     */
    success: outputs.GetWorkspaceNotificationsSuccess;
    /**
     * Configures a notification.
     */
    syncDisabled: outputs.GetWorkspaceNotificationsSyncDisabled;
    /**
     * Configures a notification.
     */
    syncDisabledWarning: outputs.GetWorkspaceNotificationsSyncDisabledWarning;
}
export interface GetWorkspaceNotificationsConnectionUpdate {
    /**
     * Configures an email notification.
     */
    email: outputs.GetWorkspaceNotificationsConnectionUpdateEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.GetWorkspaceNotificationsConnectionUpdateWebhook;
}
export interface GetWorkspaceNotificationsConnectionUpdateActionRequired {
    /**
     * Configures an email notification.
     */
    email: outputs.GetWorkspaceNotificationsConnectionUpdateActionRequiredEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.GetWorkspaceNotificationsConnectionUpdateActionRequiredWebhook;
}
export interface GetWorkspaceNotificationsConnectionUpdateActionRequiredEmail {
    enabled: boolean;
}
export interface GetWorkspaceNotificationsConnectionUpdateActionRequiredWebhook {
    enabled: boolean;
    url: string;
}
export interface GetWorkspaceNotificationsConnectionUpdateEmail {
    enabled: boolean;
}
export interface GetWorkspaceNotificationsConnectionUpdateWebhook {
    enabled: boolean;
    url: string;
}
export interface GetWorkspaceNotificationsFailure {
    /**
     * Configures an email notification.
     */
    email: outputs.GetWorkspaceNotificationsFailureEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.GetWorkspaceNotificationsFailureWebhook;
}
export interface GetWorkspaceNotificationsFailureEmail {
    enabled: boolean;
}
export interface GetWorkspaceNotificationsFailureWebhook {
    enabled: boolean;
    url: string;
}
export interface GetWorkspaceNotificationsSuccess {
    /**
     * Configures an email notification.
     */
    email: outputs.GetWorkspaceNotificationsSuccessEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.GetWorkspaceNotificationsSuccessWebhook;
}
export interface GetWorkspaceNotificationsSuccessEmail {
    enabled: boolean;
}
export interface GetWorkspaceNotificationsSuccessWebhook {
    enabled: boolean;
    url: string;
}
export interface GetWorkspaceNotificationsSyncDisabled {
    /**
     * Configures an email notification.
     */
    email: outputs.GetWorkspaceNotificationsSyncDisabledEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.GetWorkspaceNotificationsSyncDisabledWebhook;
}
export interface GetWorkspaceNotificationsSyncDisabledEmail {
    enabled: boolean;
}
export interface GetWorkspaceNotificationsSyncDisabledWarning {
    /**
     * Configures an email notification.
     */
    email: outputs.GetWorkspaceNotificationsSyncDisabledWarningEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.GetWorkspaceNotificationsSyncDisabledWarningWebhook;
}
export interface GetWorkspaceNotificationsSyncDisabledWarningEmail {
    enabled: boolean;
}
export interface GetWorkspaceNotificationsSyncDisabledWarningWebhook {
    enabled: boolean;
    url: string;
}
export interface GetWorkspaceNotificationsSyncDisabledWebhook {
    enabled: boolean;
    url: string;
}
export interface SourceResourceAllocation {
    /**
     * optional resource requirements to run workers (blank for unbounded allocations)
     */
    default: outputs.SourceResourceAllocationDefault;
    jobSpecifics: outputs.SourceResourceAllocationJobSpecific[];
}
export interface SourceResourceAllocationDefault {
    cpuLimit: string;
    cpuRequest: string;
    ephemeralStorageLimit: string;
    ephemeralStorageRequest: string;
    memoryLimit: string;
    memoryRequest: string;
}
export interface SourceResourceAllocationJobSpecific {
    /**
     * enum that describes the different types of jobs that the platform runs. Not Null; must be one of [<span pulumi-lang-nodejs=""getSpec"" pulumi-lang-dotnet=""GetSpec"" pulumi-lang-go=""getSpec"" pulumi-lang-python=""get_spec"" pulumi-lang-yaml=""getSpec"" pulumi-lang-java=""getSpec"" pulumi-lang-hcl=""get_spec"">"getSpec"</span>, <span pulumi-lang-nodejs=""checkConnection"" pulumi-lang-dotnet=""CheckConnection"" pulumi-lang-go=""checkConnection"" pulumi-lang-python=""check_connection"" pulumi-lang-yaml=""checkConnection"" pulumi-lang-java=""checkConnection"" pulumi-lang-hcl=""check_connection"">"checkConnection"</span>, <span pulumi-lang-nodejs=""discoverSchema"" pulumi-lang-dotnet=""DiscoverSchema"" pulumi-lang-go=""discoverSchema"" pulumi-lang-python=""discover_schema"" pulumi-lang-yaml=""discoverSchema"" pulumi-lang-java=""discoverSchema"" pulumi-lang-hcl=""discover_schema"">"discoverSchema"</span>, "sync", <span pulumi-lang-nodejs=""resetConnection"" pulumi-lang-dotnet=""ResetConnection"" pulumi-lang-go=""resetConnection"" pulumi-lang-python=""reset_connection"" pulumi-lang-yaml=""resetConnection"" pulumi-lang-java=""resetConnection"" pulumi-lang-hcl=""reset_connection"">"resetConnection"</span>, <span pulumi-lang-nodejs=""connectionUpdater"" pulumi-lang-dotnet=""ConnectionUpdater"" pulumi-lang-go=""connectionUpdater"" pulumi-lang-python=""connection_updater"" pulumi-lang-yaml=""connectionUpdater"" pulumi-lang-java=""connectionUpdater"" pulumi-lang-hcl=""connection_updater"">"connectionUpdater"</span>, "replicate"]
     */
    jobType: string;
    /**
     * optional resource requirements to run workers (blank for unbounded allocations). Not Null
     */
    resourceRequirements: outputs.SourceResourceAllocationJobSpecificResourceRequirements;
}
export interface SourceResourceAllocationJobSpecificResourceRequirements {
    cpuLimit: string;
    cpuRequest: string;
    ephemeralStorageLimit: string;
    ephemeralStorageRequest: string;
    memoryLimit: string;
    memoryRequest: string;
}
export interface WorkspaceNotifications {
    /**
     * Configures a notification.
     */
    connectionUpdate: outputs.WorkspaceNotificationsConnectionUpdate;
    /**
     * Configures a notification.
     */
    connectionUpdateActionRequired: outputs.WorkspaceNotificationsConnectionUpdateActionRequired;
    /**
     * Configures a notification.
     */
    failure: outputs.WorkspaceNotificationsFailure;
    /**
     * Configures a notification.
     */
    success: outputs.WorkspaceNotificationsSuccess;
    /**
     * Configures a notification.
     */
    syncDisabled: outputs.WorkspaceNotificationsSyncDisabled;
    /**
     * Configures a notification.
     */
    syncDisabledWarning: outputs.WorkspaceNotificationsSyncDisabledWarning;
}
export interface WorkspaceNotificationsConnectionUpdate {
    /**
     * Configures an email notification.
     */
    email: outputs.WorkspaceNotificationsConnectionUpdateEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.WorkspaceNotificationsConnectionUpdateWebhook;
}
export interface WorkspaceNotificationsConnectionUpdateActionRequired {
    /**
     * Configures an email notification.
     */
    email: outputs.WorkspaceNotificationsConnectionUpdateActionRequiredEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.WorkspaceNotificationsConnectionUpdateActionRequiredWebhook;
}
export interface WorkspaceNotificationsConnectionUpdateActionRequiredEmail {
    enabled: boolean;
}
export interface WorkspaceNotificationsConnectionUpdateActionRequiredWebhook {
    enabled: boolean;
    url: string;
}
export interface WorkspaceNotificationsConnectionUpdateEmail {
    enabled: boolean;
}
export interface WorkspaceNotificationsConnectionUpdateWebhook {
    enabled: boolean;
    url: string;
}
export interface WorkspaceNotificationsFailure {
    /**
     * Configures an email notification.
     */
    email: outputs.WorkspaceNotificationsFailureEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.WorkspaceNotificationsFailureWebhook;
}
export interface WorkspaceNotificationsFailureEmail {
    enabled: boolean;
}
export interface WorkspaceNotificationsFailureWebhook {
    enabled: boolean;
    url: string;
}
export interface WorkspaceNotificationsSuccess {
    /**
     * Configures an email notification.
     */
    email: outputs.WorkspaceNotificationsSuccessEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.WorkspaceNotificationsSuccessWebhook;
}
export interface WorkspaceNotificationsSuccessEmail {
    enabled: boolean;
}
export interface WorkspaceNotificationsSuccessWebhook {
    enabled: boolean;
    url: string;
}
export interface WorkspaceNotificationsSyncDisabled {
    /**
     * Configures an email notification.
     */
    email: outputs.WorkspaceNotificationsSyncDisabledEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.WorkspaceNotificationsSyncDisabledWebhook;
}
export interface WorkspaceNotificationsSyncDisabledEmail {
    enabled: boolean;
}
export interface WorkspaceNotificationsSyncDisabledWarning {
    /**
     * Configures an email notification.
     */
    email: outputs.WorkspaceNotificationsSyncDisabledWarningEmail;
    /**
     * Configures a webhook notification.
     */
    webhook: outputs.WorkspaceNotificationsSyncDisabledWarningWebhook;
}
export interface WorkspaceNotificationsSyncDisabledWarningEmail {
    enabled: boolean;
}
export interface WorkspaceNotificationsSyncDisabledWarningWebhook {
    enabled: boolean;
    url: string;
}
export interface WorkspaceNotificationsSyncDisabledWebhook {
    enabled: boolean;
    url: string;
}
export declare namespace config {
    interface GoogleIap {
        /**
         * OAuth2 Client ID configured for Google IAP.
         */
        clientId: string;
        /**
         * Google Service Account JSON key for IAP authentication (content or file path).
         */
        serviceAccountKey: string;
    }
}
//# sourceMappingURL=output.d.ts.map