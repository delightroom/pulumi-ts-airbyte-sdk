import * as pulumi from "@pulumi/pulumi";
import * as inputs from "./types/input";
/**
 * The provider type for the airbyte package. By default, resources use package-wide configuration
 * settings, however an explicit `Provider` instance may be created and passed during resource
 * construction to achieve fine-grained programmatic control over provider settings. See the
 * [documentation](https://www.pulumi.com/docs/reference/programming-model/#providers) for more information.
 */
export declare class Provider extends pulumi.ProviderResource {
    /**
     * Returns true if the given object is an instance of Provider.  This is designed to work even
     * when multiple copies of the Pulumi SDK have been loaded into the same process.
     */
    static isInstance(obj: any): obj is Provider;
    /**
     * HTTP Bearer.
     */
    readonly bearerAuth: pulumi.Output<string | undefined>;
    /**
     * OAuth2 Client Credentials Flow client identifier.
     */
    readonly clientId: pulumi.Output<string | undefined>;
    /**
     * OAuth2 Client Credentials Flow client secret.
     */
    readonly clientSecret: pulumi.Output<string | undefined>;
    /**
     * HTTP Basic password.
     */
    readonly password: pulumi.Output<string | undefined>;
    /**
     * Server URL (defaults to https://api.airbyte.com/v1)
     */
    readonly serverUrl: pulumi.Output<string | undefined>;
    /**
     * OAuth2 Client Credentials Flow token URL.
     */
    readonly tokenUrl: pulumi.Output<string | undefined>;
    /**
     * HTTP Basic username.
     */
    readonly username: pulumi.Output<string | undefined>;
    /**
     * Create a Provider resource with the given unique name, arguments, and options.
     *
     * @param name The _unique_ name of the resource.
     * @param args The arguments to use to populate this resource's properties.
     * @param opts A bag of options that control this resource's behavior.
     */
    constructor(name: string, args?: ProviderArgs, opts?: pulumi.ResourceOptions);
    /**
     * This function returns a Terraform config object with terraform-namecased keys,to be used with the Terraform Module Provider.
     */
    terraformConfig(): pulumi.Output<{
        [key: string]: any;
    }>;
}
/**
 * The set of arguments for constructing a Provider resource.
 */
export interface ProviderArgs {
    /**
     * HTTP Bearer.
     */
    bearerAuth?: pulumi.Input<string | undefined>;
    /**
     * OAuth2 Client Credentials Flow client identifier.
     */
    clientId?: pulumi.Input<string | undefined>;
    /**
     * OAuth2 Client Credentials Flow client secret.
     */
    clientSecret?: pulumi.Input<string | undefined>;
    /**
     * Google Identity-Aware Proxy (IAP) authentication. When set, the provider automatically obtains and refreshes IAP tokens for all API requests.
     */
    googleIap?: pulumi.Input<inputs.ProviderGoogleIap | undefined>;
    /**
     * HTTP Basic password.
     */
    password?: pulumi.Input<string | undefined>;
    /**
     * Server URL (defaults to https://api.airbyte.com/v1)
     */
    serverUrl?: pulumi.Input<string | undefined>;
    /**
     * OAuth2 Client Credentials Flow token URL.
     */
    tokenUrl?: pulumi.Input<string | undefined>;
    /**
     * HTTP Basic username.
     */
    username?: pulumi.Input<string | undefined>;
}
export declare namespace Provider {
    /**
     * The results of the Provider.terraformConfig method.
     */
    interface TerraformConfigResult {
        readonly result: {
            [key: string]: any;
        };
    }
}
//# sourceMappingURL=provider.d.ts.map