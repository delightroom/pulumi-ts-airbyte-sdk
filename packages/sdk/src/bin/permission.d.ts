import * as pulumi from "@pulumi/pulumi";
export declare class Permission extends pulumi.CustomResource {
    /**
     * Get an existing Permission resource's state with the given name, ID, and optional extra
     * properties used to qualify the lookup.
     *
     * @param name The _unique_ name of the resulting resource.
     * @param id The _unique_ provider ID of the resource to lookup.
     * @param state Any extra arguments used during the lookup.
     * @param opts Optional settings to control the behavior of the CustomResource.
     */
    static get(name: string, id: pulumi.Input<pulumi.ID>, state?: PermissionState, opts?: pulumi.CustomResourceOptions): Permission;
    /**
     * Returns true if the given object is an instance of Permission.  This is designed to work even
     * when multiple copies of the Pulumi SDK have been loaded into the same process.
     */
    static isInstance(obj: any): obj is Permission;
    /**
     * Requires replacement if changed.
     */
    readonly organizationId: pulumi.Output<string>;
    readonly permissionId: pulumi.Output<string>;
    /**
     * Subset of `PermissionType` (removing <span pulumi-lang-nodejs="`instanceAdmin`" pulumi-lang-dotnet="`InstanceAdmin`" pulumi-lang-go="`instanceAdmin`" pulumi-lang-python="`instance_admin`" pulumi-lang-yaml="`instanceAdmin`" pulumi-lang-java="`instanceAdmin`" pulumi-lang-hcl="`instance_admin`">`instanceAdmin`</span>), could be used in public-api. must be one of [<span pulumi-lang-nodejs=""organizationAdmin"" pulumi-lang-dotnet=""OrganizationAdmin"" pulumi-lang-go=""organizationAdmin"" pulumi-lang-python=""organization_admin"" pulumi-lang-yaml=""organizationAdmin"" pulumi-lang-java=""organizationAdmin"" pulumi-lang-hcl=""organization_admin"">"organizationAdmin"</span>, <span pulumi-lang-nodejs=""organizationEditor"" pulumi-lang-dotnet=""OrganizationEditor"" pulumi-lang-go=""organizationEditor"" pulumi-lang-python=""organization_editor"" pulumi-lang-yaml=""organizationEditor"" pulumi-lang-java=""organizationEditor"" pulumi-lang-hcl=""organization_editor"">"organizationEditor"</span>, <span pulumi-lang-nodejs=""organizationRunner"" pulumi-lang-dotnet=""OrganizationRunner"" pulumi-lang-go=""organizationRunner"" pulumi-lang-python=""organization_runner"" pulumi-lang-yaml=""organizationRunner"" pulumi-lang-java=""organizationRunner"" pulumi-lang-hcl=""organization_runner"">"organizationRunner"</span>, <span pulumi-lang-nodejs=""organizationReader"" pulumi-lang-dotnet=""OrganizationReader"" pulumi-lang-go=""organizationReader"" pulumi-lang-python=""organization_reader"" pulumi-lang-yaml=""organizationReader"" pulumi-lang-java=""organizationReader"" pulumi-lang-hcl=""organization_reader"">"organizationReader"</span>, <span pulumi-lang-nodejs=""organizationMember"" pulumi-lang-dotnet=""OrganizationMember"" pulumi-lang-go=""organizationMember"" pulumi-lang-python=""organization_member"" pulumi-lang-yaml=""organizationMember"" pulumi-lang-java=""organizationMember"" pulumi-lang-hcl=""organization_member"">"organizationMember"</span>, <span pulumi-lang-nodejs=""workspaceAdmin"" pulumi-lang-dotnet=""WorkspaceAdmin"" pulumi-lang-go=""workspaceAdmin"" pulumi-lang-python=""workspace_admin"" pulumi-lang-yaml=""workspaceAdmin"" pulumi-lang-java=""workspaceAdmin"" pulumi-lang-hcl=""workspace_admin"">"workspaceAdmin"</span>, <span pulumi-lang-nodejs=""workspaceEditor"" pulumi-lang-dotnet=""WorkspaceEditor"" pulumi-lang-go=""workspaceEditor"" pulumi-lang-python=""workspace_editor"" pulumi-lang-yaml=""workspaceEditor"" pulumi-lang-java=""workspaceEditor"" pulumi-lang-hcl=""workspace_editor"">"workspaceEditor"</span>, <span pulumi-lang-nodejs=""workspaceRunner"" pulumi-lang-dotnet=""WorkspaceRunner"" pulumi-lang-go=""workspaceRunner"" pulumi-lang-python=""workspace_runner"" pulumi-lang-yaml=""workspaceRunner"" pulumi-lang-java=""workspaceRunner"" pulumi-lang-hcl=""workspace_runner"">"workspaceRunner"</span>, <span pulumi-lang-nodejs=""workspaceReader"" pulumi-lang-dotnet=""WorkspaceReader"" pulumi-lang-go=""workspaceReader"" pulumi-lang-python=""workspace_reader"" pulumi-lang-yaml=""workspaceReader"" pulumi-lang-java=""workspaceReader"" pulumi-lang-hcl=""workspace_reader"">"workspaceReader"</span>]
     */
    readonly permissionType: pulumi.Output<string>;
    /**
     * Internal Airbyte user ID. Requires replacement if changed.
     */
    readonly userId: pulumi.Output<string>;
    /**
     * Requires replacement if changed.
     */
    readonly workspaceId: pulumi.Output<string>;
    /**
     * Create a Permission resource with the given unique name, arguments, and options.
     *
     * @param name The _unique_ name of the resource.
     * @param args The arguments to use to populate this resource's properties.
     * @param opts A bag of options that control this resource's behavior.
     */
    constructor(name: string, args: PermissionArgs, opts?: pulumi.CustomResourceOptions);
}
/**
 * Input properties used for looking up and filtering Permission resources.
 */
export interface PermissionState {
    /**
     * Requires replacement if changed.
     */
    organizationId?: pulumi.Input<string | undefined>;
    permissionId?: pulumi.Input<string | undefined>;
    /**
     * Subset of `PermissionType` (removing <span pulumi-lang-nodejs="`instanceAdmin`" pulumi-lang-dotnet="`InstanceAdmin`" pulumi-lang-go="`instanceAdmin`" pulumi-lang-python="`instance_admin`" pulumi-lang-yaml="`instanceAdmin`" pulumi-lang-java="`instanceAdmin`" pulumi-lang-hcl="`instance_admin`">`instanceAdmin`</span>), could be used in public-api. must be one of [<span pulumi-lang-nodejs=""organizationAdmin"" pulumi-lang-dotnet=""OrganizationAdmin"" pulumi-lang-go=""organizationAdmin"" pulumi-lang-python=""organization_admin"" pulumi-lang-yaml=""organizationAdmin"" pulumi-lang-java=""organizationAdmin"" pulumi-lang-hcl=""organization_admin"">"organizationAdmin"</span>, <span pulumi-lang-nodejs=""organizationEditor"" pulumi-lang-dotnet=""OrganizationEditor"" pulumi-lang-go=""organizationEditor"" pulumi-lang-python=""organization_editor"" pulumi-lang-yaml=""organizationEditor"" pulumi-lang-java=""organizationEditor"" pulumi-lang-hcl=""organization_editor"">"organizationEditor"</span>, <span pulumi-lang-nodejs=""organizationRunner"" pulumi-lang-dotnet=""OrganizationRunner"" pulumi-lang-go=""organizationRunner"" pulumi-lang-python=""organization_runner"" pulumi-lang-yaml=""organizationRunner"" pulumi-lang-java=""organizationRunner"" pulumi-lang-hcl=""organization_runner"">"organizationRunner"</span>, <span pulumi-lang-nodejs=""organizationReader"" pulumi-lang-dotnet=""OrganizationReader"" pulumi-lang-go=""organizationReader"" pulumi-lang-python=""organization_reader"" pulumi-lang-yaml=""organizationReader"" pulumi-lang-java=""organizationReader"" pulumi-lang-hcl=""organization_reader"">"organizationReader"</span>, <span pulumi-lang-nodejs=""organizationMember"" pulumi-lang-dotnet=""OrganizationMember"" pulumi-lang-go=""organizationMember"" pulumi-lang-python=""organization_member"" pulumi-lang-yaml=""organizationMember"" pulumi-lang-java=""organizationMember"" pulumi-lang-hcl=""organization_member"">"organizationMember"</span>, <span pulumi-lang-nodejs=""workspaceAdmin"" pulumi-lang-dotnet=""WorkspaceAdmin"" pulumi-lang-go=""workspaceAdmin"" pulumi-lang-python=""workspace_admin"" pulumi-lang-yaml=""workspaceAdmin"" pulumi-lang-java=""workspaceAdmin"" pulumi-lang-hcl=""workspace_admin"">"workspaceAdmin"</span>, <span pulumi-lang-nodejs=""workspaceEditor"" pulumi-lang-dotnet=""WorkspaceEditor"" pulumi-lang-go=""workspaceEditor"" pulumi-lang-python=""workspace_editor"" pulumi-lang-yaml=""workspaceEditor"" pulumi-lang-java=""workspaceEditor"" pulumi-lang-hcl=""workspace_editor"">"workspaceEditor"</span>, <span pulumi-lang-nodejs=""workspaceRunner"" pulumi-lang-dotnet=""WorkspaceRunner"" pulumi-lang-go=""workspaceRunner"" pulumi-lang-python=""workspace_runner"" pulumi-lang-yaml=""workspaceRunner"" pulumi-lang-java=""workspaceRunner"" pulumi-lang-hcl=""workspace_runner"">"workspaceRunner"</span>, <span pulumi-lang-nodejs=""workspaceReader"" pulumi-lang-dotnet=""WorkspaceReader"" pulumi-lang-go=""workspaceReader"" pulumi-lang-python=""workspace_reader"" pulumi-lang-yaml=""workspaceReader"" pulumi-lang-java=""workspaceReader"" pulumi-lang-hcl=""workspace_reader"">"workspaceReader"</span>]
     */
    permissionType?: pulumi.Input<string | undefined>;
    /**
     * Internal Airbyte user ID. Requires replacement if changed.
     */
    userId?: pulumi.Input<string | undefined>;
    /**
     * Requires replacement if changed.
     */
    workspaceId?: pulumi.Input<string | undefined>;
}
/**
 * The set of arguments for constructing a Permission resource.
 */
export interface PermissionArgs {
    /**
     * Requires replacement if changed.
     */
    organizationId?: pulumi.Input<string | undefined>;
    /**
     * Subset of `PermissionType` (removing <span pulumi-lang-nodejs="`instanceAdmin`" pulumi-lang-dotnet="`InstanceAdmin`" pulumi-lang-go="`instanceAdmin`" pulumi-lang-python="`instance_admin`" pulumi-lang-yaml="`instanceAdmin`" pulumi-lang-java="`instanceAdmin`" pulumi-lang-hcl="`instance_admin`">`instanceAdmin`</span>), could be used in public-api. must be one of [<span pulumi-lang-nodejs=""organizationAdmin"" pulumi-lang-dotnet=""OrganizationAdmin"" pulumi-lang-go=""organizationAdmin"" pulumi-lang-python=""organization_admin"" pulumi-lang-yaml=""organizationAdmin"" pulumi-lang-java=""organizationAdmin"" pulumi-lang-hcl=""organization_admin"">"organizationAdmin"</span>, <span pulumi-lang-nodejs=""organizationEditor"" pulumi-lang-dotnet=""OrganizationEditor"" pulumi-lang-go=""organizationEditor"" pulumi-lang-python=""organization_editor"" pulumi-lang-yaml=""organizationEditor"" pulumi-lang-java=""organizationEditor"" pulumi-lang-hcl=""organization_editor"">"organizationEditor"</span>, <span pulumi-lang-nodejs=""organizationRunner"" pulumi-lang-dotnet=""OrganizationRunner"" pulumi-lang-go=""organizationRunner"" pulumi-lang-python=""organization_runner"" pulumi-lang-yaml=""organizationRunner"" pulumi-lang-java=""organizationRunner"" pulumi-lang-hcl=""organization_runner"">"organizationRunner"</span>, <span pulumi-lang-nodejs=""organizationReader"" pulumi-lang-dotnet=""OrganizationReader"" pulumi-lang-go=""organizationReader"" pulumi-lang-python=""organization_reader"" pulumi-lang-yaml=""organizationReader"" pulumi-lang-java=""organizationReader"" pulumi-lang-hcl=""organization_reader"">"organizationReader"</span>, <span pulumi-lang-nodejs=""organizationMember"" pulumi-lang-dotnet=""OrganizationMember"" pulumi-lang-go=""organizationMember"" pulumi-lang-python=""organization_member"" pulumi-lang-yaml=""organizationMember"" pulumi-lang-java=""organizationMember"" pulumi-lang-hcl=""organization_member"">"organizationMember"</span>, <span pulumi-lang-nodejs=""workspaceAdmin"" pulumi-lang-dotnet=""WorkspaceAdmin"" pulumi-lang-go=""workspaceAdmin"" pulumi-lang-python=""workspace_admin"" pulumi-lang-yaml=""workspaceAdmin"" pulumi-lang-java=""workspaceAdmin"" pulumi-lang-hcl=""workspace_admin"">"workspaceAdmin"</span>, <span pulumi-lang-nodejs=""workspaceEditor"" pulumi-lang-dotnet=""WorkspaceEditor"" pulumi-lang-go=""workspaceEditor"" pulumi-lang-python=""workspace_editor"" pulumi-lang-yaml=""workspaceEditor"" pulumi-lang-java=""workspaceEditor"" pulumi-lang-hcl=""workspace_editor"">"workspaceEditor"</span>, <span pulumi-lang-nodejs=""workspaceRunner"" pulumi-lang-dotnet=""WorkspaceRunner"" pulumi-lang-go=""workspaceRunner"" pulumi-lang-python=""workspace_runner"" pulumi-lang-yaml=""workspaceRunner"" pulumi-lang-java=""workspaceRunner"" pulumi-lang-hcl=""workspace_runner"">"workspaceRunner"</span>, <span pulumi-lang-nodejs=""workspaceReader"" pulumi-lang-dotnet=""WorkspaceReader"" pulumi-lang-go=""workspaceReader"" pulumi-lang-python=""workspace_reader"" pulumi-lang-yaml=""workspaceReader"" pulumi-lang-java=""workspaceReader"" pulumi-lang-hcl=""workspace_reader"">"workspaceReader"</span>]
     */
    permissionType: pulumi.Input<string>;
    /**
     * Internal Airbyte user ID. Requires replacement if changed.
     */
    userId: pulumi.Input<string>;
    /**
     * Requires replacement if changed.
     */
    workspaceId?: pulumi.Input<string | undefined>;
}
//# sourceMappingURL=permission.d.ts.map