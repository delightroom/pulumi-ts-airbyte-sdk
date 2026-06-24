import * as pulumi from "@pulumi/pulumi";
import * as outputs from "./types/output";
export declare function getSource(args: GetSourceArgs, opts?: pulumi.InvokeOptions): Promise<GetSourceResult>;
/**
 * A collection of arguments for invoking getSource.
 */
export interface GetSourceArgs {
    includeSecretCoordinates?: boolean;
    sourceId: string;
}
/**
 * A collection of values returned by getSource.
 */
export interface GetSourceResult {
    readonly configuration: string;
    readonly createdAt: number;
    readonly definitionId: string;
    /**
     * The provider-assigned unique ID for this managed resource.
     */
    readonly id: string;
    readonly includeSecretCoordinates?: boolean;
    readonly name: string;
    readonly resourceAllocation: outputs.GetSourceResourceAllocation;
    readonly sourceId: string;
    readonly sourceType: string;
    readonly workspaceId: string;
}
export declare function getSourceOutput(args: GetSourceOutputArgs, opts?: pulumi.InvokeOutputOptions): pulumi.Output<GetSourceResult>;
/**
 * A collection of arguments for invoking getSource.
 */
export interface GetSourceOutputArgs {
    includeSecretCoordinates?: pulumi.Input<boolean | undefined>;
    sourceId: pulumi.Input<string>;
}
//# sourceMappingURL=getSource.d.ts.map