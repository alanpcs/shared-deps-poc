# TypeScript Package POC

## Requirements

- Node.js 26
- pnpm 12

## Installing the package

This package is published to GitHub Packages under the `@alanpcs` scope. Add a
`.npmrc` file next to your `package.json`:

```
@alanpcs:registry=https://npm.pkg.github.com/
```

For private packages, also add an authentication token:

```
//npm.pkg.github.com/:_authToken=${MY_GITHUB_TOKEN}
@alanpcs:registry=https://npm.pkg.github.com/
```

The `MY_GITHUB_TOKEN` environment variable must contain a GitHub personal access
token with permission to read packages.

Then install it with pnpm:

```sh
pnpm add @alanpcs/shared-deps-poc
```

or add it manually to `package.json`:

```json
"dependencies": {
  "@alanpcs/shared-deps-poc": "^1.0.4"
}
```

## Contributing

Install dependencies:

```sh
pnpm install
```

Build the project:

```sh
pnpm build
```

Run the tests:

```sh
pnpm test
```

Run every check (format, lint, typecheck, tests, knip, build, audit):

```sh
pnpm bless
```

## Releasing

Releases are published from CI. Push a tag in the form `vX.Y.Z`; the publish
workflow runs the tests and then publishes the package to GitHub Packages using
the `GITHUB_TOKEN`.
