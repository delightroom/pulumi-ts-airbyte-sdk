import * as pulumi from "@pulumi/pulumi";
export declare function getConnectorConfiguration(args: GetConnectorConfigurationArgs, opts?: pulumi.InvokeOptions): Promise<GetConnectorConfigurationResult>;
/**
 * A collection of arguments for invoking getConnectorConfiguration.
 */
export interface GetConnectorConfigurationArgs {
    configuration: any;
    configurationSecrets?: any;
    connectorName: string;
    connectorRegistry?: string;
    connectorVersion?: string;
    ignoreErrors?: boolean;
}
/**
 * A collection of values returned by getConnectorConfiguration.
 */
export interface GetConnectorConfigurationResult {
    readonly configuration: any;
    readonly configurationJson: string;
    readonly configurationSecrets?: any;
    readonly connectorName: string;
    readonly connectorRegistry?: string;
    readonly connectorSpecJson: string;
    readonly connectorVersion?: string;
    readonly definitionId: string;
    readonly dockerImageTag: string;
    /**
     * The provider-assigned unique ID for this managed resource.
     */
    readonly id: string;
    readonly ignoreErrors?: boolean;
}
export declare function getConnectorConfigurationOutput(args: GetConnectorConfigurationOutputArgs, opts?: pulumi.InvokeOutputOptions): pulumi.Output<GetConnectorConfigurationResult>;
/**
 * A collection of arguments for invoking getConnectorConfiguration.
 */
export interface GetConnectorConfigurationOutputArgs {
    configuration: any;
    configurationSecrets?: any | undefined;
    connectorName: pulumi.Input<string>;
    connectorRegistry?: pulumi.Input<string | undefined>;
    connectorVersion?: pulumi.Input<string | undefined>;
    ignoreErrors?: pulumi.Input<boolean | undefined>;
}
//# sourceMappingURL=getConnectorConfiguration.d.ts.map