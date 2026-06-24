import * as pulumi from "@pulumi/pulumi";
import * as inputs from "./types/input";
import * as outputs from "./types/output";
export declare class Source extends pulumi.CustomResource {
    /**
     * Get an existing Source resource's state with the given name, ID, and optional extra
     * properties used to qualify the lookup.
     *
     * @param name The _unique_ name of the resulting resource.
     * @param id The _unique_ provider ID of the resource to lookup.
     * @param state Any extra arguments used during the lookup.
     * @param opts Optional settings to control the behavior of the CustomResource.
     */
    static get(name: string, id: pulumi.Input<pulumi.ID>, state?: SourceState, opts?: pulumi.CustomResourceOptions): Source;
    /**
     * Returns true if the given object is an instance of Source.  This is designed to work even
     * when multiple copies of the Pulumi SDK have been loaded into the same process.
     */
    static isInstance(obj: any): obj is Source;
    /**
     * The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source. Parsed as JSON.
     */
    readonly configuration: pulumi.Output<string>;
    readonly createdAt: pulumi.Output<number>;
    /**
     * The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided. Requires replacement if changed.
     */
    readonly definitionId: pulumi.Output<string>;
    /**
     * Name of the source e.g. dev-mysql-instance.
     */
    readonly name: pulumi.Output<string>;
    /**
     * actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.
     */
    readonly resourceAllocation: pulumi.Output<outputs.SourceResourceAllocation>;
    /**
     * Optional secretID obtained through the  OAuth redirect flow. Requires replacement if changed.
     */
    readonly secretId: pulumi.Output<string | undefined>;
    readonly sourceId: pulumi.Output<string>;
    readonly sourceType: pulumi.Output<string>;
    /**
     * Requires replacement if changed.
     */
    readonly workspaceId: pulumi.Output<string>;
    /**
     * Create a Source resource with the given unique name, arguments, and options.
     *
     * @param name The _unique_ name of the resource.
     * @param args The arguments to use to populate this resource's properties.
     * @param opts A bag of options that control this resource's behavior.
     */
    constructor(name: string, args: SourceArgs, opts?: pulumi.CustomResourceOptions);
}
/**
 * Input properties used for looking up and filtering Source resources.
 */
export interface SourceState {
    /**
     * The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source. Parsed as JSON.
     */
    configuration?: pulumi.Input<string | undefined>;
    createdAt?: pulumi.Input<number | undefined>;
    /**
     * The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided. Requires replacement if changed.
     */
    definitionId?: pulumi.Input<string | undefined>;
    /**
     * Name of the source e.g. dev-mysql-instance.
     */
    name?: pulumi.Input<string | undefined>;
    /**
     * actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.
     */
    resourceAllocation?: pulumi.Input<inputs.SourceResourceAllocation | undefined>;
    /**
     * Optional secretID obtained through the  OAuth redirect flow. Requires replacement if changed.
     */
    secretId?: pulumi.Input<string | undefined>;
    sourceId?: pulumi.Input<string | undefined>;
    sourceType?: pulumi.Input<string | undefined>;
    /**
     * Requires replacement if changed.
     */
    workspaceId?: pulumi.Input<string | undefined>;
}
/**
 * The set of arguments for constructing a Source resource.
 */
export interface SourceArgs {
    /**
     * The values required to configure the source. The schema for this must match the schema return by source_definition_specifications/get for the source. Parsed as JSON.
     */
    configuration: pulumi.Input<string>;
    /**
     * The UUID of the connector definition. One of configuration.sourceType or definitionId must be provided. Requires replacement if changed.
     */
    definitionId?: pulumi.Input<string | undefined>;
    /**
     * Name of the source e.g. dev-mysql-instance.
     */
    name?: pulumi.Input<string | undefined>;
    /**
     * actor or actor definition specific resource requirements. if default is set, these are the requirements that should be set for ALL jobs run for this actor definition. it is overriden by the job type specific configurations. if not set, the platform will use defaults. these values will be overriden by configuration at the connection level.
     */
    resourceAllocation?: pulumi.Input<inputs.SourceResourceAllocation | undefined>;
    /**
     * Optional secretID obtained through the  OAuth redirect flow. Requires replacement if changed.
     */
    secretId?: pulumi.Input<string | undefined>;
    /**
     * Requires replacement if changed.
     */
    workspaceId: pulumi.Input<string>;
}
//# sourceMappingURL=source.d.ts.map