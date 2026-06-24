import * as pulumi from "@pulumi/pulumi";
import * as outputs from "./types/output";
export declare function getDestination(args: GetDestinationArgs, opts?: pulumi.InvokeOptions): Promise<GetDestinationResult>;
/**
 * A collection of arguments for invoking getDestination.
 */
export interface GetDestinationArgs {
    destinationId: string;
    includeSecretCoordinates?: boolean;
}
/**
 * A collection of values returned by getDestination.
 */
export interface GetDestinationResult {
    readonly configuration: string;
    readonly createdAt: number;
    readonly definitionId: string;
    readonly destinationId: string;
    readonly destinationType: string;
    /**
     * The provider-assigned unique ID for this managed resource.
     */
    readonly id: string;
    readonly includeSecretCoordinates?: boolean;
    readonly name: string;
    readonly resourceAllocation: outputs.GetDestinationResourceAllocation;
    readonly workspaceId: string;
}
export declare function getDestinationOutput(args: GetDestinationOutputArgs, opts?: pulumi.InvokeOutputOptions): pulumi.Output<GetDestinationResult>;
/**
 * A collection of arguments for invoking getDestination.
 */
export interface GetDestinationOutputArgs {
    destinationId: pulumi.Input<string>;
    includeSecretCoordinates?: pulumi.Input<boolean | undefined>;
}
//# sourceMappingURL=getDestination.d.ts.map