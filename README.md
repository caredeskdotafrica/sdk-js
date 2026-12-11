# @caredesk/sdk

JavaScript and TypeScript client for the Caredesk API.

## Status

Pre-release. The package is not usable yet. The version on npm is a name reservation only, and the API client will be generated from the Caredesk OpenAPI contract in a later release. Do not depend on it.

## Install

```sh
npm install @caredesk/sdk
```

## Requirements

Node.js 22.14 or later, or any runtime with the standard `fetch` API.

## Development

```sh
npm ci
npm run format:check
npm run typecheck
npm test
npm run build
```

Add a Changeset (`npm run changeset`) to pull requests that change public behavior. The release procedure is in [`docs/RELEASING.md`](docs/RELEASING.md).

## Security

See [`SECURITY.md`](SECURITY.md).
