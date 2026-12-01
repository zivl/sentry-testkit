---
title: Version 8 Migration Guide
description: Migrating sentry-testkit from version 7 to version 8, which ships separate ESM and CommonJS builds.
sidebar_position: 1
---

# Version 8 Migration Guide

`sentry-testkit` version 8 is a major release. The package now ships separate ESM and CommonJS builds, and a default import of `sentry-testkit` or `sentry-testkit/browser` from an ES module returns the factory.

## What changed

- The package is built with `tsup` into ESM (`.mjs`) and CommonJS (`.js`), with matching declarations (`.d.mts` and `.d.ts`). The `exports` map has separate `import` and `require` conditions.
- The factory is no longer also exposed as its own `default` property.
- The bundles target ES2017 instead of ES5.

## Fixed

Before version 8, a default import from an ES module (native Node ESM, Vite, Rolldown) of `sentry-testkit/browser` returned the whole `exports` object, so calling it threw `sentryTestkit is not a function`. It now returns the factory:

```javascript
import sentryTestkit from 'sentry-testkit/browser'

const { testkit, sentryTransport } = sentryTestkit()
```

## Breaking changes

### `require('sentry-testkit').default` is gone

```javascript
// Before (version 7)
const sentryTestkit = require('sentry-testkit').default

// After (version 8)
const sentryTestkit = require('sentry-testkit')
```

Replace `require('sentry-testkit').default` with `require('sentry-testkit')`, and the same for `sentry-testkit/browser`. The `import sentryTestkit from 'sentry-testkit'` form is unchanged.

### TypeScript without `esModuleInterop`

With `esModuleInterop` disabled, TypeScript compiles `import sentryTestkit from 'sentry-testkit'` to `require('sentry-testkit').default`, which is now `undefined`. Either enable `esModuleInterop` (or `allowSyntheticDefaultImports` with a bundler), or use the CommonJS import form:

```typescript
import sentryTestkit = require('sentry-testkit')
```

### ES2017 output

The bundles are no longer transpiled to ES5. Environments that cannot run ES2017 syntax need to transpile `sentry-testkit` as part of their build.

## No other API changes

The testkit API is unchanged: `reports()`, `transactions()`, `logs()`, `findReport()`, `isExist()`, `getExceptionAt()`, `reset()`, and all integration modes work exactly as they did in version 7.
