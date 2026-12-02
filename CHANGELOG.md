# @s-group/react-usercentrics

## 3.2.0

### Minor Changes

- [#53](https://github.com/s-group-dev/react-usercentrics/pull/53) [`e333ccb`](https://github.com/s-group-dev/react-usercentrics/commit/e333ccb3ebddeb5155f436dc0182375e06beebb3) - Load service consents before marking Usercentrics initialized to avoid premature strict-mode errors, and add a public `getConsentDetails` utility.

## 3.1.1

### Patch Changes

- [#51](https://github.com/s-group-dev/react-usercentrics/pull/51) [`20fba18`](https://github.com/s-group-dev/react-usercentrics/commit/20fba18e6a15a7afca3fb2b7180cc85790e0da35) - Add `@s-group/react-usercentrics/augmented` to `package.json` `exports` field.

- [#51](https://github.com/s-group-dev/react-usercentrics/pull/51) [`8942511`](https://github.com/s-group-dev/react-usercentrics/commit/8942511927fc0db2c83898f5e08c577b2dff6a09) - Update (dev) dependencies to address vulnerability reports.

## 3.1.0

### Minor Changes

- [#49](https://github.com/s-group-dev/react-usercentrics/pull/49) [`3ee2329`](https://github.com/s-group-dev/react-usercentrics/commit/3ee23292e57808212d39990d59e9eb46244ef428) - Use `react/jsx-runtime` for JSX. The React runtime requirement is slightly bumped from `>=16.8` to `>=16.14`, but this is not considered a breaking change since the major version remains the same.

### Patch Changes

- [#49](https://github.com/s-group-dev/react-usercentrics/pull/49) [`3ee2329`](https://github.com/s-group-dev/react-usercentrics/commit/3ee23292e57808212d39990d59e9eb46244ef428) - Update all dependencies to resolve security issues reported by `npm audit`

## 3.0.6

### Bug Fixes

- update `<UsercentricsScript />` JSDoc to show `draft` prop ([f77508f](https://github.com/s-group-dev/react-usercentrics/commit/f77508f24ba097bed56489b7c07bcfa55ac0ffb0))

## [3.0.5](https://github.com/s-group-dev/react-usercentrics/compare/v3.0.4...v3.0.5) (2026-05-25)

### Bug Fixes

- update dependencies ([db5cd6c](https://github.com/s-group-dev/react-usercentrics/commit/db5cd6cb4c090103554ec8dfcb4a9b4861391618))

### Performance Improvements

- do not spread accumulators in `Array.prototype.reduce()` ([afeae1f](https://github.com/s-group-dev/react-usercentrics/commit/afeae1f24d57d35a64dfead6a14a034c52896818))

## [3.0.4](https://github.com/s-group-dev/react-usercentrics/compare/v3.0.3...v3.0.4) (2025-10-21)

### Bug Fixes

- set `data-draft="true"` instead of `data-version="preview"` for CMPv3 compatibility ([b17f95f](https://github.com/s-group-dev/react-usercentrics/commit/b17f95f0b875f19758125264f89206cdfbbd24c8))

## [3.0.3](https://github.com/s-group-dev/react-usercentrics/compare/v3.0.2...v3.0.3) (2025-10-15)

### Bug Fixes

- use Trusted Publishing for publishing npm package ([a1e9408](https://github.com/s-group-dev/react-usercentrics/commit/a1e94080afad025100de7ca4950cc925c32f1dc6))

## [3.0.2](https://github.com/s-group-dev/react-usercentrics/compare/v3.0.1...v3.0.2) (2025-10-02)

### Bug Fixes

- export `useAreAllConsentsAccepted()` hook ([6d6671f](https://github.com/s-group-dev/react-usercentrics/commit/6d6671fa9637036f98da9af0adcd003465623ed6))

## [3.0.1](https://github.com/s-group-dev/react-usercentrics/compare/v3.0.0...v3.0.1) (2025-07-29)

### Bug Fixes

- **deps:** update dependencies ([3c59535](https://github.com/s-group-dev/react-usercentrics/commit/3c595355598ff0779dd0a3ca0e277d3eb47d43d8))

## [3.0.0](https://github.com/s-group-dev/react-usercentrics/compare/v2.0.0...v3.0.0) (2025-04-10)

### ⚠ BREAKING CHANGES

- This package has migrated to Usercentrics Web CMP v3.
  Please read the provided migration guide in `MIGRATION.md`.

### Features

- add `getServiceInfo()` method ([df5383f](https://github.com/s-group-dev/react-usercentrics/commit/df5383fcaddef92b1ebd2dfe3e42608810e1672b))
- add missing method `saveConsents()` to use with `updateServicesConsents()` ([20347c7](https://github.com/s-group-dev/react-usercentrics/commit/20347c7f325548b745651fe743e4500910652c24))
- export USERCENTRICS_WEB_CMP_LOADER_SCRIPT_URL constant ([0ce4253](https://github.com/s-group-dev/react-usercentrics/commit/0ce42538470e120c5cda4eab7a7e8566d251aac8))
- migrate to Usercentrics Web CMP v3 ([e352e21](https://github.com/s-group-dev/react-usercentrics/commit/e352e212b824f2b2bddc229467a6f1fafcfef313))

### Bug Fixes

- allow npm publish of beta tags ([9fba6ce](https://github.com/s-group-dev/react-usercentrics/commit/9fba6cecf8f7b8efa853838e8d37e7b4c409cbbb))
- only throw in strict mode when service id missing ([8f03b2b](https://github.com/s-group-dev/react-usercentrics/commit/8f03b2b22c28d863ae8fc80481424b71af8c3e9a))

## [3.0.0-beta.4](https://github.com/s-group-dev/react-usercentrics/compare/v3.0.0-beta.3...v3.0.0-beta.4) (2025-04-03)

### Features

- export USERCENTRICS_WEB_CMP_LOADER_SCRIPT_URL constant ([0ce4253](https://github.com/s-group-dev/react-usercentrics/commit/0ce42538470e120c5cda4eab7a7e8566d251aac8))

## [3.0.0-beta.3](https://github.com/s-group-dev/react-usercentrics/compare/v3.0.0-beta.2...v3.0.0-beta.3) (2025-03-31)

### Features

- add `getServiceInfo()` method ([df5383f](https://github.com/s-group-dev/react-usercentrics/commit/df5383fcaddef92b1ebd2dfe3e42608810e1672b))
- add missing method `saveConsents()` to use with `updateServicesConsents()` ([20347c7](https://github.com/s-group-dev/react-usercentrics/commit/20347c7f325548b745651fe743e4500910652c24))

### Bug Fixes

- only throw in strict mode when service id missing ([8f03b2b](https://github.com/s-group-dev/react-usercentrics/commit/8f03b2b22c28d863ae8fc80481424b71af8c3e9a))

## [3.0.0-beta.2](https://github.com/s-group-dev/react-usercentrics/compare/v3.0.0-beta.1...v3.0.0-beta.2) (2025-03-31)

### Bug Fixes

- allow npm publish of beta tags ([9fba6ce](https://github.com/s-group-dev/react-usercentrics/commit/9fba6cecf8f7b8efa853838e8d37e7b4c409cbbb))

## [3.0.0-beta.1](https://github.com/s-group-dev/react-usercentrics/compare/v2.0.0...v3.0.0-beta.1) (2025-03-31)

### ⚠ BREAKING CHANGES

- This package has migrated to Usercentrics Web CMP v3.
  Please read the provided migration guide in `MIGRATION.md`.

### Features

- migrate to Usercentrics Web CMP v3 ([e352e21](https://github.com/s-group-dev/react-usercentrics/commit/e352e212b824f2b2bddc229467a6f1fafcfef313))

## [2.0.0](https://github.com/s-group-dev/react-usercentrics/compare/v1.7.4...v2.0.0) (2025-03-28)

### ⚠ BREAKING CHANGES

- There are no functional changes. This version is
  only released to sync the package version with the supported
  Usercentrics Web CMP v2 version.

### Documentation

- bump major version to sync with Usercentrics Web CMP v2 version ([a4341d4](https://github.com/s-group-dev/react-usercentrics/commit/a4341d4ffb24c95d8acf1a5d54651ba47c3403ad))

## [1.7.4](https://github.com/s-group-dev/react-usercentrics/compare/v1.7.3...v1.7.4) (2025-01-15)

### Bug Fixes

- **dependencies:** update dev dependencies ([cfe991a](https://github.com/s-group-dev/react-usercentrics/commit/cfe991a745f8f0801fe9d308a5434304ac9f8e87))

## [1.7.3](https://github.com/s-group-dev/react-usercentrics/compare/v1.7.2...v1.7.3) (2024-11-21)

### Bug Fixes

- **dependencies:** migrate to ESLint v9, update all other dependencies ([72dcdd7](https://github.com/s-group-dev/react-usercentrics/commit/72dcdd73c51e63df26a1765ef35c1053ff0254d5))

## [1.7.2](https://github.com/s-group-dev/react-usercentrics/compare/v1.7.1...v1.7.2) (2024-05-06)

### Bug Fixes

- detect UC dialog open state during initialization ([40451b6](https://github.com/s-group-dev/react-usercentrics/commit/40451b67867a13c5384e4d50ab3418d9aa2f0610))

## [1.7.1](https://github.com/s-group-dev/react-usercentrics/compare/v1.7.0...v1.7.1) (2024-02-15)

### Bug Fixes

- **deps:** update dependencies ([67757ab](https://github.com/s-group-dev/react-usercentrics/commit/67757ab28656ca78366e21f876acdcd5e49b240b))

## [1.7.0](https://github.com/s-group-dev/react-usercentrics/compare/v1.6.1...v1.7.0) (2024-01-04)

### Features

- allow specifying initial language of `<UsercentricsScript />` via `language` prop ([1be9ba0](https://github.com/s-group-dev/react-usercentrics/commit/1be9ba0662a2ea52cfdcc7781bc54906b8d0e9b7))
- expose `updateLanguage()` util for setting the language for the CMP ([2602f02](https://github.com/s-group-dev/react-usercentrics/commit/2602f0242c7479ff5abc51531217a383d8f519cf))

## [1.6.1](https://github.com/s-group-dev/react-usercentrics/compare/v1.6.0...v1.6.1) (2023-11-06)

### Bug Fixes

- do not fail if localStorage access is denied ([#23](https://github.com/s-group-dev/react-usercentrics/issues/23)) ([86359c9](https://github.com/s-group-dev/react-usercentrics/commit/86359c9597b1c33c3173fe97c4287b74f5c8e7f1))

## [1.6.0](https://github.com/s-group-dev/react-usercentrics/compare/v1.5.1...v1.6.0) (2023-08-21)

### Features

- add useAreAllConsentsAccepted() hook ([#22](https://github.com/s-group-dev/react-usercentrics/issues/22)) ([c50588b](https://github.com/s-group-dev/react-usercentrics/commit/c50588b846204e43f9a69323bac42bcb91833415))

## [1.5.1](https://github.com/s-group-dev/react-usercentrics/compare/v1.5.0...v1.5.1) (2023-07-24)

### Bug Fixes

- version bump only ([3eaa6ef](https://github.com/s-group-dev/react-usercentrics/commit/3eaa6efa699b0b3c8701d70974ac41d3bbd54a79))

## [1.5.0](https://github.com/s-group-dev/react-usercentrics/compare/v1.4.2...v1.5.0) (2023-05-12)

### Features

- add `uiVersion?: string` prop to `UsercentricsScript` component ([ea076a6](https://github.com/s-group-dev/react-usercentrics/commit/ea076a61a7a3992cb602a31235d57cc6c900fa65))

### Bug Fixes

- make sure `UsercentricsScript` component doesn't allow `src` prop ([7521275](https://github.com/s-group-dev/react-usercentrics/commit/7521275cb48a1d0574493e7363f7848f7fbc08c9))
- pass script tag props through `UsercentricsScript` component ([09ed846](https://github.com/s-group-dev/react-usercentrics/commit/09ed8468df67709401e1808088ced4a7278df9d8))

## [1.4.2](https://github.com/s-group-dev/react-usercentrics/compare/v1.4.1...v1.4.2) (2023-04-05)

### Bug Fixes

- check if Usercentrics is initialized before loading self ([3f143bd](https://github.com/s-group-dev/react-usercentrics/commit/3f143bd12baee98d66e7ff7c2807f6cf0ccf85e3))
- detect change of "has user interacted" status during runtime ([78a1f69](https://github.com/s-group-dev/react-usercentrics/commit/78a1f692b766f9f47fd0968ccaf5f658a7d88c37))

## [1.4.1](https://github.com/s-group-dev/react-usercentrics/compare/v1.4.0...v1.4.1) (2023-03-03)

### Bug Fixes

- add missing import extensions, add ESLint rule for detection ([#14](https://github.com/s-group-dev/react-usercentrics/issues/14)) ([c512451](https://github.com/s-group-dev/react-usercentrics/commit/c5124512525b131c2fb4cc191b4c39fca08143e2))

## [1.4.0](https://github.com/s-group-dev/react-usercentrics/compare/v1.3.1...v1.4.0) (2023-03-02)

### Features

- detect Usercentrics events earlier by extracting singleton service ([#13](https://github.com/s-group-dev/react-usercentrics/issues/13)) ([74cffd6](https://github.com/s-group-dev/react-usercentrics/commit/74cffd608a16a3f04c650a229bec588069ddc6be))

## [1.3.1](https://github.com/s-group-dev/react-usercentrics/compare/v1.3.0...v1.3.1) (2022-12-21)

### Bug Fixes

- the `useHasServiceConsent` hook works better with SSR hydration ([d6372bb](https://github.com/s-group-dev/react-usercentrics/commit/d6372bbc702aed98e0be4d120108d5bfb22f6feb))

## [1.3.0](https://github.com/s-group-dev/react-usercentrics/compare/v1.2.0...v1.3.0) (2022-11-28)

### Features

- add hook to check if user has interacted with the CMP ([ea889eb](https://github.com/s-group-dev/react-usercentrics/commit/ea889ebca4dc69beba38c5b97ef3f543cb7be610))

## [1.2.0](https://github.com/s-group-dev/react-usercentrics/compare/v1.1.7...v1.2.0) (2022-11-25)

### Features

- the `useHasServiceConsent` hook returns `null` if consent status is unknown (not yet loaded) ([69d0917](https://github.com/s-group-dev/react-usercentrics/commit/69d0917cd43109cf3859eb2fcbce4b230c8f3ef0))

## [1.1.7](https://github.com/s-group-dev/react-usercentrics/compare/v1.1.6...v1.1.7) (2022-11-25)

### Bug Fixes

- **ci:** update GitHub Actions ([f3ad936](https://github.com/s-group-dev/react-usercentrics/commit/f3ad93639a8b3cb0808605e5a99de558a84275cb))

## [1.1.6](https://github.com/s-group-dev/react-usercentrics/compare/v1.1.5...v1.1.6) (2022-11-25)

### Bug Fixes

- only read from localStorage when CMP has not loaded ([fbc5151](https://github.com/s-group-dev/react-usercentrics/commit/fbc51511768a1bba803af886ee63d056ffd3233e))

### Performance Improvements

- read consents from localStorage only once in the Provider ([acf1a2c](https://github.com/s-group-dev/react-usercentrics/commit/acf1a2ca2a2c7871ab36544555db8468dc2a4d9f))

## [1.1.5](https://github.com/s-group-dev/react-usercentrics/compare/v1.1.4...v1.1.5) (2022-11-24)

### Performance Improvements

- try to read consent from localStorage before window.UC_UI ([ce012d0](https://github.com/s-group-dev/react-usercentrics/commit/ce012d0673b2cfbe8d0cfd07721d7cfd17055931))

## [1.1.4](https://github.com/s-group-dev/react-usercentrics/compare/v1.1.3...v1.1.4) (2022-08-11)

### Bug Fixes

- **deps:** update dependencies ([d0c1fae](https://github.com/s-group-dev/react-usercentrics/commit/d0c1fae95f5414bf56057a2e1bd47146a567e209))

## [1.1.3](https://github.com/s-group-dev/react-usercentrics/compare/v1.1.2...v1.1.3) (2022-08-04)

### Bug Fixes

- **deps:** update dependencies ([b830bad](https://github.com/s-group-dev/react-usercentrics/commit/b830badba769ddfc20e173888218f69a8d7d073d))

## [1.1.2](https://github.com/s-group-dev/react-usercentrics/compare/v1.1.1...v1.1.2) (2022-06-27)

### Bug Fixes

- read type from `augmented.d.ts` to enable augmentation ([8b41d79](https://github.com/s-group-dev/react-usercentrics/commit/8b41d79b3e62a37164db8aaebcfdf9ce591f9d55))

## [1.1.1](https://github.com/s-group-dev/react-usercentrics/compare/v1.1.0...v1.1.1) (2022-06-27)

### Bug Fixes

- move type augmentation to separate file to make it easier ([931673b](https://github.com/s-group-dev/react-usercentrics/commit/931673bc7cac2ae8db540da51999f54bb2c72dbe))

## [1.1.0](https://github.com/s-group-dev/react-usercentrics/compare/v1.0.1...v1.1.0) (2022-06-27)

### Features

- add option for augmenting ServiceId type ([64192b9](https://github.com/s-group-dev/react-usercentrics/commit/64192b9d2b9c0ccb3447a269cbfd891d6fbc7bc8))

## [1.0.1](https://github.com/s-group-dev/react-usercentrics/compare/v1.0.0...v1.0.1) (2022-06-23)

### Bug Fixes

- add `*.js` file extensions to ESM imports ([f476727](https://github.com/s-group-dev/react-usercentrics/commit/f4767274ddcbfe7a1639914109205eccae3412ff))

## 1.0.0 (2022-06-23)

### Features

- initial commit ([526bd97](https://github.com/s-group-dev/react-usercentrics/commit/526bd975dd894afba029ea5e1a567f4334909e8e))
