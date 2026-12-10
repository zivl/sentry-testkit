# Changelog

## [7.6.2](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.6.1...sentry-testkit-v7.6.2) (2026-12-10)


### Bug Fixes

* **browser:** export the factory as module.exports so default imports work ([#391](https://github.com/zivl/sentry-testkit/issues/391)) ([a039586](https://github.com/zivl/sentry-testkit/commit/a03958644144ce69cbc775570c77ba1c5511f7a6))

## [7.6.1](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.6.0...sentry-testkit-v7.6.1) (2026-11-08)


### Documentation

* remove legacy raven-testkit references ([#387](https://github.com/zivl/sentry-testkit/issues/387)) ([5f7945a](https://github.com/zivl/sentry-testkit/commit/5f7945a2560d5624baff87772e245df0dc74ddbc)), closes [#357](https://github.com/zivl/sentry-testkit/issues/357)

## [7.6.0](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.5.0...sentry-testkit-v7.6.0) (2026-09-06)


### Features

* capture client reports via testkit.clientReports() ([#363](https://github.com/zivl/sentry-testkit/issues/363)) ([20d3acd](https://github.com/zivl/sentry-testkit/commit/20d3acdb0a8fced192184f488c6ecc0ccc0643f0)), closes [#308](https://github.com/zivl/sentry-testkit/issues/308)

## [7.5.0](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.4.0...sentry-testkit-v7.5.0) (2026-08-23)


### Features

* capture session replays via testkit.replays() ([#354](https://github.com/zivl/sentry-testkit/issues/354)) ([2f38f7a](https://github.com/zivl/sentry-testkit/commit/2f38f7a42a41a6ed15b2c3e38d3fc7d1a6b6ccdc)), closes [#304](https://github.com/zivl/sentry-testkit/issues/304)
* capture spans via testkit.spans() and findSpansByOp() ([#356](https://github.com/zivl/sentry-testkit/issues/356)) ([54a4039](https://github.com/zivl/sentry-testkit/commit/54a4039e4f0f368563a0e981891e4e56ab1a09e1)), closes [#305](https://github.com/zivl/sentry-testkit/issues/305)

## [7.4.0](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.3.0...sentry-testkit-v7.4.0) (2026-08-06)


### Features

* capture release health sessions via testkit.sessions() ([#349](https://github.com/zivl/sentry-testkit/issues/349)) ([f5aeeae](https://github.com/zivl/sentry-testkit/commit/f5aeeaec430785a49f365e8c5d1f9d5edac967ed)), closes [#303](https://github.com/zivl/sentry-testkit/issues/303)

## [7.3.0](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.2.1...sentry-testkit-v7.3.0) (2026-08-05)


### Features

* capture application metrics via testkit.metrics() ([#346](https://github.com/zivl/sentry-testkit/issues/346)) ([bafdd59](https://github.com/zivl/sentry-testkit/commit/bafdd59fd9cbb46b12d430d0d3e7de0fb3c8701f)), closes [#306](https://github.com/zivl/sentry-testkit/issues/306)
* capture attachments and expose them on the report they were sent with ([#347](https://github.com/zivl/sentry-testkit/issues/347)) ([19b8f0e](https://github.com/zivl/sentry-testkit/commit/19b8f0e85c8be22de9cd3319e516d3d6ffb44dd2)), closes [#307](https://github.com/zivl/sentry-testkit/issues/307)


### Documentation

* add contributor skills for the code change lifecycle ([#341](https://github.com/zivl/sentry-testkit/issues/341)) ([69d2698](https://github.com/zivl/sentry-testkit/commit/69d2698f95e346fe3717f27012ebcd78f84a3fb4))

## [7.2.1](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.2.0...sentry-testkit-v7.2.1) (2026-07-26)


### Documentation

* **changelog:** consolidate into one file and publish it on the docs site ([#336](https://github.com/zivl/sentry-testkit/issues/336)) ([d4e357f](https://github.com/zivl/sentry-testkit/commit/d4e357fd3c1e7035b895561d21f7f4e0336233fa))

## [7.2.0](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.1.0...sentry-testkit-v7.2.0) (2026-07-24)


### Features

* capture user feedback and cron check-ins ([#334](https://github.com/zivl/sentry-testkit/issues/334)) ([9e944cc](https://github.com/zivl/sentry-testkit/commit/9e944cccb571e6fe21a3b39ca65650061b0277e4))

## [7.1.0](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.0.2...sentry-testkit-v7.1.0) (2026-07-19)


### Features

* **playwright:** add Playwright integration via testkit.playwright ([#325](https://github.com/zivl/sentry-testkit/issues/325)) ([ac1cbb1](https://github.com/zivl/sentry-testkit/commit/ac1cbb14530efa26adb4b9973f83dc22afb623c7)), closes [#312](https://github.com/zivl/sentry-testkit/issues/312)

## [7.0.2](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.0.1...sentry-testkit-v7.0.2) (2026-07-16)


### Miscellaneous Chores

* trigger 7.0.2 release ([e39b4ba](https://github.com/zivl/sentry-testkit/commit/e39b4ba3b4ee0cff1eea7872a85477441d88ce9c))

## [7.0.1](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v7.0.0...sentry-testkit-v7.0.1) (2026-07-16)


### Miscellaneous Chores

* trigger 7.0.1 release ([4fb23a5](https://github.com/zivl/sentry-testkit/commit/4fb23a53e0187d9b5cf700fca94c6749ed5bd6c8))

## [7.0.0](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v6.4.1...sentry-testkit-v7.0.0) (2026-07-15)


### ⚠ BREAKING CHANGES

* **logs:** drop support for sentry@8. The Sentry.logger API and the LogSeverityLevel type used by testkit.logs() only exist in @sentry/* v9+. The CI test matrix now covers sentry ^9 and ^10 only.

### Features

* **logs:** capture structured logs via testkit.logs() ([392f4e4](https://github.com/zivl/sentry-testkit/commit/392f4e4de071a5295482a304e8c1a0f81f18e0b6)), closes [#300](https://github.com/zivl/sentry-testkit/issues/300)
* **testkit:** add waitFor assertions, query helpers, and report.flags ([ace7ad2](https://github.com/zivl/sentry-testkit/commit/ace7ad25713499ac64b30e6e5a6e2097d8364e7c)), closes [#309](https://github.com/zivl/sentry-testkit/issues/309) [#310](https://github.com/zivl/sentry-testkit/issues/310) [#311](https://github.com/zivl/sentry-testkit/issues/311)


### Bug Fixes

* **parser:** support multi-item envelopes ([554b43d](https://github.com/zivl/sentry-testkit/commit/554b43d47fdc3c393afa1dd99f44a95202071590)), closes [#299](https://github.com/zivl/sentry-testkit/issues/299)

## [6.4.1](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v6.4.0...sentry-testkit-v6.4.1) (2026-04-16)


### Bug Fixes

* expose import/default conditions in package exports ([#278](https://github.com/zivl/sentry-testkit/issues/278)) ([26f7a0e](https://github.com/zivl/sentry-testkit/commit/26f7a0efa28577ef5c0e8b8cdbac337a41e5e7ef))

## [6.4.0](https://github.com/zivl/sentry-testkit/compare/sentry-testkit-v6.3.1...sentry-testkit-v6.4.0) (2026-03-30)


### Features

* expose user field on transactions ([6360a46](https://github.com/zivl/sentry-testkit/commit/6360a46926dd0f72648ca463b246d2258a04f2be)), closes [#265](https://github.com/zivl/sentry-testkit/issues/265)

### [6.3.0](https://github.com/zivl/sentry-testkit/compare/v6.2.2...v6.3.0) (2025-03-09)

### Features

* add support for Sentry JavaScript SDK v10 ([migration guide](https://docs.sentry.io/platforms/javascript/migration/v9-to-v10/)) ([#240](https://github.com/zivl/sentry-testkit/issues/240))
* CI: add Sentry ^10.0.0 to test matrix and add Expo React Native test app job

### Documentation

* add [Sentry v10 compatibility](/docs/migration/sentry-v10) guide in Docusaurus website

### [6.2.2](https://github.com/zivl/sentry-testkit/compare/v6.2.1...v6.2.2) (2025-05-06)

### [6.2.1](https://github.com/zivl/sentry-testkit/compare/v6.2.0...v6.2.1) (2025-05-06)


### Bug Fixes

* handle event type in createTestkit to push reports correctly to address Puppeteer events ([a550064](https://github.com/zivl/sentry-testkit/commit/a55006423b3f106670f757bc532944a407e30574)), closes [#193](https://github.com/zivl/sentry-testkit/issues/193)

## [6.2.0](https://github.com/zivl/sentry-testkit/compare/v6.1.0...v6.2.0) (2025-04-27)


### Features

* initialize expo-react-native-test-app with essential configurations ([#234](https://github.com/zivl/sentry-testkit/issues/234)) ([40c0b07](https://github.com/zivl/sentry-testkit/commit/40c0b0788086e1087905389b1e0fe015bf090579))

## [6.1.0](https://github.com/zivl/sentry-testkit/compare/v5.0.10...v6.1.0) (2025-03-06)
Please take a look at the [migration guide for version 6](https://zivl.github.io/sentry-testkit/docs/migration/version-6) to check out latest additions and breaking changes.

### BREAKING CHANGES: 
* change support for nodejs versions [#222](https://github.com/zivl/sentry-testkit/pull/222)
### Features

* adding support for sentry@8 and sentry@9 packages for node, react and browser [#224](https://github.com/zivl/sentry-testkit/pull/224), closes [#200](https://github.com/zivl/sentry-testkit/issues/200)
* ci: add multiple sentry versions and testing environments [#221](https://github.com/zivl/sentry-testkit/pull/221)
* chore: add spanId and parentSpanId [#223](https://github.com/zivl/sentry-testkit/pull/223) closes [#216](https://github.com/zivl/sentry-testkit/issues/216)
* bump major version to 6.0.0 ([a2e62f2](https://github.com/zivl/sentry-testkit/commit/a2e62f2f5edc481d9edcfedb95aecd0b20883086))

### Docs
* docs: upgrade docs engine and add migration guide from 5-to-6 [#225](https://github.com/zivl/sentry-testkit/pull/225)


## [5.1.0](https://github.com/zivl/sentry-testkit/compare/v5.0.10...v5.1.0) (2025-03-06)

### Features

* adding support for sentry@8 and sentry@9 packages for node, react and browser ([65a9191](https://github.com/zivl/sentry-testkit/commit/65a91912d1ec6fcb9da08aae59f01800eaa47d3c)), closes [#200](https://github.com/zivl/sentry-testkit/issues/200)

### [5.0.10](https://github.com/zivl/sentry-testkit/compare/v5.0.9...v5.0.10) (2025-02-26)

### [5.0.9](https://github.com/zivl/sentry-testkit/compare/v5.0.8...v5.0.9) (2024-03-01)

### [5.0.8](https://github.com/zivl/sentry-testkit/compare/v5.0.7...v5.0.8) (2023-11-21)


### Bug Fixes

* wrong stacktrace type ([3f27cb6](https://github.com/zivl/sentry-testkit/commit/3f27cb6d1cb4fb25584939533f45a277289f4dc6))

### [5.0.7](https://github.com/zivl/sentry-testkit/compare/v5.0.6...v5.0.7) (2023-11-13)

### [5.0.6](https://github.com/zivl/sentry-testkit/compare/v5.0.5...v5.0.6) (2023-09-23)

### [5.0.5](https://github.com/zivl/sentry-testkit/compare/v5.0.4...v5.0.5) (2023-01-04)


### Bug Fixes

* local server not capturing error events from the browser ([#152](https://github.com/zivl/sentry-testkit/issues/152)) ([6e43809](https://github.com/zivl/sentry-testkit/commit/6e438099872e0bd5402bb5235cea8969091bd857))
* support all content types in local server endpoints ([#153](https://github.com/zivl/sentry-testkit/issues/153)) ([063a538](https://github.com/zivl/sentry-testkit/commit/063a538ab657a9674ac42fa7588cf02564ea6cf8))
* support all content types in local server endpoints ([#161](https://github.com/zivl/sentry-testkit/issues/161)) ([d5d0685](https://github.com/zivl/sentry-testkit/commit/d5d0685e561f7bd3ed387c745365ef64593eb36b))

### [5.0.4](https://github.com/zivl/sentry-testkit/compare/v5.0.3...v5.0.4) (2022-12-04)


### Bug Fixes

* default export when importing in pure node ESM ([#145](https://github.com/zivl/sentry-testkit/issues/145)) ([42aa0cc](https://github.com/zivl/sentry-testkit/commit/42aa0cc49f85aca17708a9fc8e10cd590240b348))

### [5.0.3](https://github.com/zivl/sentry-testkit/compare/v5.0.2...v5.0.3) (2022-10-21)


### Bug Fixes

* SentryTransport factory function return "any" until TS issue will be fixed ([#141](https://github.com/zivl/sentry-testkit/issues/141)) ([a1d07ca](https://github.com/zivl/sentry-testkit/commit/a1d07ca56b3c672968c9a1e119d25137f6122194)), closes [#138](https://github.com/zivl/sentry-testkit/issues/138)

### [5.0.2](https://github.com/zivl/sentry-testkit/compare/v5.0.1...v5.0.2) (2022-10-21)


### Bug Fixes

* empty export of TS types ([#140](https://github.com/zivl/sentry-testkit/issues/140)) ([a4a621e](https://github.com/zivl/sentry-testkit/commit/a4a621e381bb0af830e29211d7cad2201f872d11)), closes [#138](https://github.com/zivl/sentry-testkit/issues/138)

### [5.0.1](https://github.com/zivl/sentry-testkit/compare/v5.0.0...v5.0.1) (2022-10-21)


### Bug Fixes

* point to correct TS types declaration file ([#139](https://github.com/zivl/sentry-testkit/issues/139)) ([8eb394f](https://github.com/zivl/sentry-testkit/commit/8eb394f7b2ee9de9569a3ec825398cde2cdb6b9d)), closes [#138](https://github.com/zivl/sentry-testkit/issues/138)

## [5.0.0](https://github.com/zivl/sentry-testkit/compare/v4.1.0...v5.0.0) (2022-10-20)


### ⚠ BREAKING CHANGES

* move case base to typescript (#137)

* move case base to typescript ([#137](https://github.com/zivl/sentry-testkit/issues/137)) ([0c45d14](https://github.com/zivl/sentry-testkit/commit/0c45d147f7f1720d0d4985c34f2ea2df3009f59b)), closes [#114](https://github.com/zivl/sentry-testkit/issues/114)

## [4.1.0](https://github.com/zivl/sentry-testkit/compare/v4.0.3...v4.1.0) (2022-09-30)


### Features

* allow CORS requests ([#121](https://github.com/zivl/sentry-testkit/issues/121)) ([29720b5](https://github.com/zivl/sentry-testkit/commit/29720b5632a60f56459fa39ed8d79b23f4012d5f))

### [4.0.3](https://github.com/zivl/sentry-testkit/compare/v4.0.2...v4.0.3) (2022-08-03)


### Bug Fixes

* accept text/plain data ([#119](https://github.com/zivl/sentry-testkit/issues/119)) ([b491bcb](https://github.com/zivl/sentry-testkit/commit/b491bcb03760dd3af1085736973a2bed97755b36)), closes [#104](https://github.com/zivl/sentry-testkit/issues/104)
* **types:** Add missing generic type arg to default export ([#118](https://github.com/zivl/sentry-testkit/issues/118)) ([08648ab](https://github.com/zivl/sentry-testkit/commit/08648ab87e4ebe15ef0bfb88536eed5585ccbc30))

### [4.0.2](https://github.com/zivl/sentry-testkit/compare/v4.0.1...v4.0.2) (2022-07-28)


### Bug Fixes

* **types:** Update to support new V7 transport style ([#116](https://github.com/zivl/sentry-testkit/issues/116)) ([ebdb751](https://github.com/zivl/sentry-testkit/commit/ebdb751e9fce446b46f8a55fc76e627df2834b8d))

### [4.0.1](https://github.com/zivl/sentry-testkit/compare/v4.0.0...v4.0.1) (2022-07-07)

## [4.0.0](https://github.com/zivl/sentry-testkit/compare/v3.3.8...v4.0.0) (2022-07-07)


### Features

* add support for API v7 ([#109](https://github.com/zivl/sentry-testkit/issues/109)) ([07e6d02](https://github.com/zivl/sentry-testkit/commit/07e6d02ac713bfc886623737791da129fc1ee18e))

### [3.3.8](https://github.com/zivl/sentry-testkit/compare/v3.3.7...v3.3.8) (2022-06-29)

### [3.3.7](https://github.com/zivl/sentry-testkit/compare/v3.3.6...v3.3.7) (2021-10-27)

### [3.3.6](https://github.com/zivl/sentry-testkit/compare/v3.3.5...v3.3.6) (2021-10-18)

### [3.3.5](https://github.com/zivl/sentry-testkit/compare/v3.3.4...v3.3.5) (2021-10-13)

### Bug Fixes
* items other than transform sent in an envelope request cause an error ([#89](https://github.com/zivl/sentry-testkit/issues/89))

### [3.3.4](https://github.com/zivl/sentry-testkit/compare/v3.3.2...v3.3.4) (2021-06-20)


### Bug Fixes

* typo in usage section of README ([#79](https://github.com/zivl/sentry-testkit/issues/79)) ([c756be7](https://github.com/zivl/sentry-testkit/commit/c756be7c7a2b93970709aa5d7e91cf30111ed78d))

### [3.3.3](https://github.com/zivl/sentry-testkit/compare/v3.3.2...v3.3.3) (2021-06-18)

### [3.3.2](https://github.com/zivl/sentry-testkit/compare/v3.3.0...v3.3.2) (2021-02-22)

## [3.3.0](https://github.com/zivl/sentry-testkit/compare/v3.2.4...v3.3.0) (2021-02-04)


### Features

* add ready-to-use jest mock with testkit builtin ([80e602c](https://github.com/zivl/sentry-testkit/commit/80e602c2597464c80721993e73c251d65b03ad22))

### [3.2.4](https://github.com/zivl/sentry-testkit/compare/v3.2.3...v3.2.4) (2021-01-29)

### 3.2.3 (2021-01-29)
