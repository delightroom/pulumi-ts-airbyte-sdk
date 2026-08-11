import * as pulumi from "@pulumi/pulumi";
import * as inputs from "../types/input";
export interface ConnectionConfigurations {
    streams?: pulumi.Input<pulumi.Input<inputs.ConnectionConfigurationsStream>[] | undefined>;
}
export interface ConnectionConfigurationsStream {
    /**
     * Path to the field that will be used to determine if a record is new or modified since the last sync. This field is REQUIRED if <span pulumi-lang-nodejs="`syncMode`" pulumi-lang-dotnet="`SyncMode`" pulumi-lang-go="`syncMode`" pulumi-lang-python="`sync_mode`" pulumi-lang-yaml="`syncMode`" pulumi-lang-java="`syncMode`" pulumi-lang-hcl="`sync_mode`">`syncMode`</span> is <span pulumi-lang-nodejs="`incremental`" pulumi-lang-dotnet="`Incremental`" pulumi-lang-go="`incremental`" pulumi-lang-python="`incremental`" pulumi-lang-yaml="`incremental`" pulumi-lang-java="`incremental`" pulumi-lang-hcl="`incremental`">`incremental`</span> unless there is a default.
     */
    cursorFields?: pulumi.Input<pulumi.Input<string>[] | undefined>;
    /**
     * The name of the destination object that this stream will be written to, used for data activation destinations.
     */
    destinationObjectName?: pulumi.Input<string | undefined>;
    /**
     * Whether to move raw files from the source to the destination during the sync.
     */
    includeFiles?: pulumi.Input<boolean | undefined>;
    /**
     * Mappers that should be applied to the stream before writing to the destination.
     */
    mappers?: pulumi.Input<pulumi.Input<inputs.ConnectionConfigurationsStreamMapper>[] | undefined>;
    /**
     * Not Null
     */
    name?: pulumi.Input<string | undefined>;
    /**
     * Namespace of the stream.
     */
    namespace?: pulumi.Input<string | undefined>;
    /**
     * Paths to the fields that will be used as primary key. This field is REQUIRED if <span pulumi-lang-nodejs="`destinationSyncMode`" pulumi-lang-dotnet="`DestinationSyncMode`" pulumi-lang-go="`destinationSyncMode`" pulumi-lang-python="`destination_sync_mode`" pulumi-lang-yaml="`destinationSyncMode`" pulumi-lang-java="`destinationSyncMode`" pulumi-lang-hcl="`destination_sync_mode`">`destinationSyncMode`</span> is `*_dedup` unless it is already supplied by the source schema.
     */
    primaryKeys?: pulumi.Input<pulumi.Input<pulumi.Input<string>[]>[] | undefined>;
    /**
     * Paths to the fields that will be included in the configured catalog.
     */
    selectedFields?: pulumi.Input<pulumi.Input<inputs.ConnectionConfigurationsStreamSelectedField>[] | undefined>;
    /**
     * must be one of [<span pulumi-lang-nodejs=""fullRefreshOverwrite"" pulumi-lang-dotnet=""FullRefreshOverwrite"" pulumi-lang-go=""fullRefreshOverwrite"" pulumi-lang-python=""full_refresh_overwrite"" pulumi-lang-yaml=""fullRefreshOverwrite"" pulumi-lang-java=""fullRefreshOverwrite"" pulumi-lang-hcl=""full_refresh_overwrite"">"fullRefreshOverwrite"</span>, <span pulumi-lang-nodejs=""fullRefreshOverwriteDeduped"" pulumi-lang-dotnet=""FullRefreshOverwriteDeduped"" pulumi-lang-go=""fullRefreshOverwriteDeduped"" pulumi-lang-python=""full_refresh_overwrite_deduped"" pulumi-lang-yaml=""fullRefreshOverwriteDeduped"" pulumi-lang-java=""fullRefreshOverwriteDeduped"" pulumi-lang-hcl=""full_refresh_overwrite_deduped"">"fullRefreshOverwriteDeduped"</span>, <span pulumi-lang-nodejs=""fullRefreshAppend"" pulumi-lang-dotnet=""FullRefreshAppend"" pulumi-lang-go=""fullRefreshAppend"" pulumi-lang-python=""full_refresh_append"" pulumi-lang-yaml=""fullRefreshAppend"" pulumi-lang-java=""fullRefreshAppend"" pulumi-lang-hcl=""full_refresh_append"">"fullRefreshAppend"</span>, <span pulumi-lang-nodejs=""fullRefreshUpdate"" pulumi-lang-dotnet=""FullRefreshUpdate"" pulumi-lang-go=""fullRefreshUpdate"" pulumi-lang-python=""full_refresh_update"" pulumi-lang-yaml=""fullRefreshUpdate"" pulumi-lang-java=""fullRefreshUpdate"" pulumi-lang-hcl=""full_refresh_update"">"fullRefreshUpdate"</span>, <span pulumi-lang-nodejs=""fullRefreshSoftDelete"" pulumi-lang-dotnet=""FullRefreshSoftDelete"" pulumi-lang-go=""fullRefreshSoftDelete"" pulumi-lang-python=""full_refresh_soft_delete"" pulumi-lang-yaml=""fullRefreshSoftDelete"" pulumi-lang-java=""fullRefreshSoftDelete"" pulumi-lang-hcl=""full_refresh_soft_delete"">"fullRefreshSoftDelete"</span>, <span pulumi-lang-nodejs=""incrementalAppend"" pulumi-lang-dotnet=""IncrementalAppend"" pulumi-lang-go=""incrementalAppend"" pulumi-lang-python=""incremental_append"" pulumi-lang-yaml=""incrementalAppend"" pulumi-lang-java=""incrementalAppend"" pulumi-lang-hcl=""incremental_append"">"incrementalAppend"</span>, <span pulumi-lang-nodejs=""incrementalDedupedHistory"" pulumi-lang-dotnet=""IncrementalDedupedHistory"" pulumi-lang-go=""incrementalDedupedHistory"" pulumi-lang-python=""incremental_deduped_history"" pulumi-lang-yaml=""incrementalDedupedHistory"" pulumi-lang-java=""incrementalDedupedHistory"" pulumi-lang-hcl=""incremental_deduped_history"">"incrementalDedupedHistory"</span>, <span pulumi-lang-nodejs=""incrementalUpdate"" pulumi-lang-dotnet=""IncrementalUpdate"" pulumi-lang-go=""incrementalUpdate"" pulumi-lang-python=""incremental_update"" pulumi-lang-yaml=""incrementalUpdate"" pulumi-lang-java=""incrementalUpdate"" pulumi-lang-hcl=""incremental_update"">"incrementalUpdate"</span>, <span pulumi-lang-nodejs=""incrementalSoftDelete"" pulumi-lang-dotnet=""IncrementalSoftDelete"" pulumi-lang-go=""incrementalSoftDelete"" pulumi-lang-python=""incremental_soft_delete"" pulumi-lang-yaml=""incrementalSoftDelete"" pulumi-lang-java=""incrementalSoftDelete"" pulumi-lang-hcl=""incremental_soft_delete"">"incrementalSoftDelete"</span>]
     */
    syncMode?: pulumi.Input<string | undefined>;
}
export interface ConnectionConfigurationsStreamMapper {
    id?: pulumi.Input<string | undefined>;
    /**
     * The values required to configure the mapper. Not Null
     */
    mapperConfiguration?: pulumi.Input<inputs.ConnectionConfigurationsStreamMapperMapperConfiguration | undefined>;
    /**
     * Not Null; must be one of ["hashing", "field-renaming", "row-filtering", "encryption", "field-filtering"]
     */
    type?: pulumi.Input<string | undefined>;
}
export interface ConnectionConfigurationsStreamMapperMapperConfiguration {
    encryption?: pulumi.Input<inputs.ConnectionConfigurationsStreamMapperMapperConfigurationEncryption | undefined>;
    fieldFiltering?: pulumi.Input<inputs.ConnectionConfigurationsStreamMapperMapperConfigurationFieldFiltering | undefined>;
    fieldRenaming?: pulumi.Input<inputs.ConnectionConfigurationsStreamMapperMapperConfigurationFieldRenaming | undefined>;
    hashing?: pulumi.Input<inputs.ConnectionConfigurationsStreamMapperMapperConfigurationHashing | undefined>;
    rowFiltering?: pulumi.Input<inputs.ConnectionConfigurationsStreamMapperMapperConfigurationRowFiltering | undefined>;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationEncryption {
    aes?: pulumi.Input<inputs.ConnectionConfigurationsStreamMapperMapperConfigurationEncryptionAes | undefined>;
    rsa?: pulumi.Input<inputs.ConnectionConfigurationsStreamMapperMapperConfigurationEncryptionRsa | undefined>;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationEncryptionAes {
    /**
     * Not Null; must be one of ["RSA", "AES"]
     */
    algorithm?: pulumi.Input<string | undefined>;
    /**
     * Not Null
     */
    fieldNameSuffix?: pulumi.Input<string | undefined>;
    /**
     * Not Null
     */
    key?: pulumi.Input<string | undefined>;
    /**
     * Not Null; must be one of ["CBC", "CFB", "OFB", "CTR", "GCM", "ECB"]
     */
    mode?: pulumi.Input<string | undefined>;
    /**
     * Not Null; must be one of ["NoPadding", "PKCS5Padding"]
     */
    padding?: pulumi.Input<string | undefined>;
    /**
     * Not Null
     */
    targetField?: pulumi.Input<string | undefined>;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationEncryptionRsa {
    /**
     * Not Null; must be one of ["RSA", "AES"]
     */
    algorithm?: pulumi.Input<string | undefined>;
    /**
     * Not Null
     */
    fieldNameSuffix?: pulumi.Input<string | undefined>;
    /**
     * Not Null
     */
    publicKey?: pulumi.Input<string | undefined>;
    /**
     * Not Null
     */
    targetField?: pulumi.Input<string | undefined>;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationFieldFiltering {
    /**
     * The name of the field to filter. Not Null
     */
    targetField?: pulumi.Input<string | undefined>;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationFieldRenaming {
    /**
     * The new name for the field after renaming. Not Null
     */
    newFieldName?: pulumi.Input<string | undefined>;
    /**
     * The current name of the field to rename. Not Null
     */
    originalFieldName?: pulumi.Input<string | undefined>;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationHashing {
    /**
     * The suffix to append to the field name after hashing. Not Null
     */
    fieldNameSuffix?: pulumi.Input<string | undefined>;
    /**
     * The hashing algorithm to use. Not Null; must be one of ["MD2", "MD5", "SHA-1", "SHA-224", "SHA-256", "SHA-384", "SHA-512"]
     */
    method?: pulumi.Input<string | undefined>;
    /**
     * The name of the field to be hashed. Not Null
     */
    targetField?: pulumi.Input<string | undefined>;
}
export interface ConnectionConfigurationsStreamMapperMapperConfigurationRowFiltering {
    /**
     * Not Null; Parsed as JSON.
     */
    conditions?: pulumi.Input<string | undefined>;
}
export interface ConnectionConfigurationsStreamSelectedField {
    fieldPaths?: pulumi.Input<pulumi.Input<string>[] | undefined>;
}
export interface ConnectionSchedule {
    basicTiming?: pulumi.Input<string | undefined>;
    cronExpression?: pulumi.Input<string | undefined>;
    /**
     * Not Null; must be one of ["manual", "cron"]
     */
    scheduleType?: pulumi.Input<string | undefined>;
}
export interface ConnectionTag {
    /**
     * Not Null
     */
    color?: pulumi.Input<string | undefined>;
    /**
     * Not Null
     */
    name?: pulumi.Input<string | undefined>;
    /**
     * Not Null
     */
    tagId?: pulumi.Input<string | undefined>;
    /**
     * Not Null
     */
    workspaceId?: pulumi.Input<string | undefined>;
}
export interface DestinationResourceAllocation {
    /**
     * optional resource requirements to run workers (blank for unbounded allocations)
     */
    default?: pulumi.Input<inputs.DestinationResourceAllocationDefault | undefined>;
    jobSpecifics?: pulumi.Input<pulumi.Input<inputs.DestinationResourceAllocationJobSpecific>[] | undefined>;
}
export interface DestinationResourceAllocationDefault {
    cpuLimit?: pulumi.Input<string | undefined>;
    cpuRequest?: pulumi.Input<string | undefined>;
    ephemeralStorageLimit?: pulumi.Input<string | undefined>;
    ephemeralStorageRequest?: pulumi.Input<string | undefined>;
    memoryLimit?: pulumi.Input<string | undefined>;
    memoryRequest?: pulumi.Input<string | undefined>;
}
export interface DestinationResourceAllocationJobSpecific {
    /**
     * enum that describes the different types of jobs that the platform runs. Not Null; must be one of [<span pulumi-lang-nodejs=""getSpec"" pulumi-lang-dotnet=""GetSpec"" pulumi-lang-go=""getSpec"" pulumi-lang-python=""get_spec"" pulumi-lang-yaml=""getSpec"" pulumi-lang-java=""getSpec"" pulumi-lang-hcl=""get_spec"">"getSpec"</span>, <span pulumi-lang-nodejs=""checkConnection"" pulumi-lang-dotnet=""CheckConnection"" pulumi-lang-go=""checkConnection"" pulumi-lang-python=""check_connection"" pulumi-lang-yaml=""checkConnection"" pulumi-lang-java=""checkConnection"" pulumi-lang-hcl=""check_connection"">"checkConnection"</span>, <span pulumi-lang-nodejs=""discoverSchema"" pulumi-lang-dotnet=""DiscoverSchema"" pulumi-lang-go=""discoverSchema"" pulumi-lang-python=""discover_schema"" pulumi-lang-yaml=""discoverSchema"" pulumi-lang-java=""discoverSchema"" pulumi-lang-hcl=""discover_schema"">"discoverSchema"</span>, "sync", <span pulumi-lang-nodejs=""resetConnection"" pulumi-lang-dotnet=""ResetConnection"" pulumi-lang-go=""resetConnection"" pulumi-lang-python=""reset_connection"" pulumi-lang-yaml=""resetConnection"" pulumi-lang-java=""resetConnection"" pulumi-lang-hcl=""reset_connection"">"resetConnection"</span>, <span pulumi-lang-nodejs=""connectionUpdater"" pulumi-lang-dotnet=""ConnectionUpdater"" pulumi-lang-go=""connectionUpdater"" pulumi-lang-python=""connection_updater"" pulumi-lang-yaml=""connectionUpdater"" pulumi-lang-java=""connectionUpdater"" pulumi-lang-hcl=""connection_updater"">"connectionUpdater"</span>, "replicate"]
     */
    jobType?: pulumi.Input<string | undefined>;
    /**
     * optional resource requirements to run workers (blank for unbounded allocations). Not Null
     */
    resourceRequirements?: pulumi.Input<inputs.DestinationResourceAllocationJobSpecificResourceRequirements | undefined>;
}
export interface DestinationResourceAllocationJobSpecificResourceRequirements {
    cpuLimit?: pulumi.Input<string | undefined>;
    cpuRequest?: pulumi.Input<string | undefined>;
    ephemeralStorageLimit?: pulumi.Input<string | undefined>;
    ephemeralStorageRequest?: pulumi.Input<string | undefined>;
    memoryLimit?: pulumi.Input<string | undefined>;
    memoryRequest?: pulumi.Input<string | undefined>;
}
export interface ProviderGoogleIap {
    /**
     * OAuth2 Client ID configured for Google IAP.
     */
    clientId: pulumi.Input<string>;
    /**
     * Google Service Account JSON key for IAP authentication (content or file path).
     */
    serviceAccountKey: pulumi.Input<string>;
}
export interface SourceResourceAllocation {
    /**
     * optional resource requirements to run workers (blank for unbounded allocations)
     */
    default?: pulumi.Input<inputs.SourceResourceAllocationDefault | undefined>;
    jobSpecifics?: pulumi.Input<pulumi.Input<inputs.SourceResourceAllocationJobSpecific>[] | undefined>;
}
export interface SourceResourceAllocationDefault {
    cpuLimit?: pulumi.Input<string | undefined>;
    cpuRequest?: pulumi.Input<string | undefined>;
    ephemeralStorageLimit?: pulumi.Input<string | undefined>;
    ephemeralStorageRequest?: pulumi.Input<string | undefined>;
    memoryLimit?: pulumi.Input<string | undefined>;
    memoryRequest?: pulumi.Input<string | undefined>;
}
export interface SourceResourceAllocationJobSpecific {
    /**
     * enum that describes the different types of jobs that the platform runs. Not Null; must be one of [<span pulumi-lang-nodejs=""getSpec"" pulumi-lang-dotnet=""GetSpec"" pulumi-lang-go=""getSpec"" pulumi-lang-python=""get_spec"" pulumi-lang-yaml=""getSpec"" pulumi-lang-java=""getSpec"" pulumi-lang-hcl=""get_spec"">"getSpec"</span>, <span pulumi-lang-nodejs=""checkConnection"" pulumi-lang-dotnet=""CheckConnection"" pulumi-lang-go=""checkConnection"" pulumi-lang-python=""check_connection"" pulumi-lang-yaml=""checkConnection"" pulumi-lang-java=""checkConnection"" pulumi-lang-hcl=""check_connection"">"checkConnection"</span>, <span pulumi-lang-nodejs=""discoverSchema"" pulumi-lang-dotnet=""DiscoverSchema"" pulumi-lang-go=""discoverSchema"" pulumi-lang-python=""discover_schema"" pulumi-lang-yaml=""discoverSchema"" pulumi-lang-java=""discoverSchema"" pulumi-lang-hcl=""discover_schema"">"discoverSchema"</span>, "sync", <span pulumi-lang-nodejs=""resetConnection"" pulumi-lang-dotnet=""ResetConnection"" pulumi-lang-go=""resetConnection"" pulumi-lang-python=""reset_connection"" pulumi-lang-yaml=""resetConnection"" pulumi-lang-java=""resetConnection"" pulumi-lang-hcl=""reset_connection"">"resetConnection"</span>, <span pulumi-lang-nodejs=""connectionUpdater"" pulumi-lang-dotnet=""ConnectionUpdater"" pulumi-lang-go=""connectionUpdater"" pulumi-lang-python=""connection_updater"" pulumi-lang-yaml=""connectionUpdater"" pulumi-lang-java=""connectionUpdater"" pulumi-lang-hcl=""connection_updater"">"connectionUpdater"</span>, "replicate"]
     */
    jobType?: pulumi.Input<string | undefined>;
    /**
     * optional resource requirements to run workers (blank for unbounded allocations). Not Null
     */
    resourceRequirements?: pulumi.Input<inputs.SourceResourceAllocationJobSpecificResourceRequirements | undefined>;
}
export interface SourceResourceAllocationJobSpecificResourceRequirements {
    cpuLimit?: pulumi.Input<string | undefined>;
    cpuRequest?: pulumi.Input<string | undefined>;
    ephemeralStorageLimit?: pulumi.Input<string | undefined>;
    ephemeralStorageRequest?: pulumi.Input<string | undefined>;
    memoryLimit?: pulumi.Input<string | undefined>;
    memoryRequest?: pulumi.Input<string | undefined>;
}
export interface WorkspaceNotifications {
    /**
     * Configures a notification.
     */
    connectionUpdate?: pulumi.Input<inputs.WorkspaceNotificationsConnectionUpdate | undefined>;
    /**
     * Configures a notification.
     */
    connectionUpdateActionRequired?: pulumi.Input<inputs.WorkspaceNotificationsConnectionUpdateActionRequired | undefined>;
    /**
     * Configures a notification.
     */
    failure?: pulumi.Input<inputs.WorkspaceNotificationsFailure | undefined>;
    /**
     * Configures a notification.
     */
    success?: pulumi.Input<inputs.WorkspaceNotificationsSuccess | undefined>;
    /**
     * Configures a notification.
     */
    syncDisabled?: pulumi.Input<inputs.WorkspaceNotificationsSyncDisabled | undefined>;
    /**
     * Configures a notification.
     */
    syncDisabledWarning?: pulumi.Input<inputs.WorkspaceNotificationsSyncDisabledWarning | undefined>;
}
export interface WorkspaceNotificationsConnectionUpdate {
    /**
     * Configures an email notification.
     */
    email?: pulumi.Input<inputs.WorkspaceNotificationsConnectionUpdateEmail | undefined>;
    /**
     * Configures a webhook notification.
     */
    webhook?: pulumi.Input<inputs.WorkspaceNotificationsConnectionUpdateWebhook | undefined>;
}
export interface WorkspaceNotificationsConnectionUpdateActionRequired {
    /**
     * Configures an email notification.
     */
    email?: pulumi.Input<inputs.WorkspaceNotificationsConnectionUpdateActionRequiredEmail | undefined>;
    /**
     * Configures a webhook notification.
     */
    webhook?: pulumi.Input<inputs.WorkspaceNotificationsConnectionUpdateActionRequiredWebhook | undefined>;
}
export interface WorkspaceNotificationsConnectionUpdateActionRequiredEmail {
    enabled?: pulumi.Input<boolean | undefined>;
}
export interface WorkspaceNotificationsConnectionUpdateActionRequiredWebhook {
    enabled?: pulumi.Input<boolean | undefined>;
    url?: pulumi.Input<string | undefined>;
}
export interface WorkspaceNotificationsConnectionUpdateEmail {
    enabled?: pulumi.Input<boolean | undefined>;
}
export interface WorkspaceNotificationsConnectionUpdateWebhook {
    enabled?: pulumi.Input<boolean | undefined>;
    url?: pulumi.Input<string | undefined>;
}
export interface WorkspaceNotificationsFailure {
    /**
     * Configures an email notification.
     */
    email?: pulumi.Input<inputs.WorkspaceNotificationsFailureEmail | undefined>;
    /**
     * Configures a webhook notification.
     */
    webhook?: pulumi.Input<inputs.WorkspaceNotificationsFailureWebhook | undefined>;
}
export interface WorkspaceNotificationsFailureEmail {
    enabled?: pulumi.Input<boolean | undefined>;
}
export interface WorkspaceNotificationsFailureWebhook {
    enabled?: pulumi.Input<boolean | undefined>;
    url?: pulumi.Input<string | undefined>;
}
export interface WorkspaceNotificationsSuccess {
    /**
     * Configures an email notification.
     */
    email?: pulumi.Input<inputs.WorkspaceNotificationsSuccessEmail | undefined>;
    /**
     * Configures a webhook notification.
     */
    webhook?: pulumi.Input<inputs.WorkspaceNotificationsSuccessWebhook | undefined>;
}
export interface WorkspaceNotificationsSuccessEmail {
    enabled?: pulumi.Input<boolean | undefined>;
}
export interface WorkspaceNotificationsSuccessWebhook {
    enabled?: pulumi.Input<boolean | undefined>;
    url?: pulumi.Input<string | undefined>;
}
export interface WorkspaceNotificationsSyncDisabled {
    /**
     * Configures an email notification.
     */
    email?: pulumi.Input<inputs.WorkspaceNotificationsSyncDisabledEmail | undefined>;
    /**
     * Configures a webhook notification.
     */
    webhook?: pulumi.Input<inputs.WorkspaceNotificationsSyncDisabledWebhook | undefined>;
}
export interface WorkspaceNotificationsSyncDisabledEmail {
    enabled?: pulumi.Input<boolean | undefined>;
}
export interface WorkspaceNotificationsSyncDisabledWarning {
    /**
     * Configures an email notification.
     */
    email?: pulumi.Input<inputs.WorkspaceNotificationsSyncDisabledWarningEmail | undefined>;
    /**
     * Configures a webhook notification.
     */
    webhook?: pulumi.Input<inputs.WorkspaceNotificationsSyncDisabledWarningWebhook | undefined>;
}
export interface WorkspaceNotificationsSyncDisabledWarningEmail {
    enabled?: pulumi.Input<boolean | undefined>;
}
export interface WorkspaceNotificationsSyncDisabledWarningWebhook {
    enabled?: pulumi.Input<boolean | undefined>;
    url?: pulumi.Input<string | undefined>;
}
export interface WorkspaceNotificationsSyncDisabledWebhook {
    enabled?: pulumi.Input<boolean | undefined>;
    url?: pulumi.Input<string | undefined>;
}
export declare namespace config {
}
//# sourceMappingURL=input.d.ts.map