---
"@delightroom/pulumi-airbyte-sdk": patch
---

Migrate publish pipeline from public npm to GitHub Packages (Changesets-driven).

- Package now publishes to `https://npm.pkg.github.com` under the `@delightroom` scope (`publishConfig` in `packages/sdk/package.json`).
- Consumers need `.npmrc` pointing the `@delightroom` scope at GitHub Packages with `NODE_AUTH_TOKEN` for auth.
- No runtime behaviour change in this version — same compiled `bin/`, same deps. Bumped purely to mark the registry transition.
