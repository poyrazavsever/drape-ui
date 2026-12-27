# Changelog

## [4.0.0] - Unreleased

### Changed

Form and Mermaid have their own import paths, so apps that don't use them no longer install or bundle their packages.

- Import `Form`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`, `FormField` and `useFormField` from `@drapeui/core/form`, and install `react-hook-form`.
- Import `Mermaid` from `@drapeui/core/mermaid`, and install `mermaid`.
- `@drapeui/core` and `@drapeui/core/molecules` no longer export them.
- `zod` and `@hookform/resolvers` are no longer peers. The package never imported them.

## [3.0.3] - 2026-12-27

- Require the React Hook Form peer imported by the root entry point so clean npm installs can load the package.

## [3.0.2] - 2026-12-27

- Rename the package to `@drapeui/core` and CLI to `drape-ui` and embed the Drape UI mark in the packaged Logo component.
- Add the `drapeThemes` configuration for `@drapeui/switcher` while retaining the existing theme exports.

## [3.0.0-rc.1] - Unreleased

### Added

- Added the release-candidate npm tarball artifact and clean consumer smoke gate for V3.
- Added protected `next` dist-tag publish automation for `poyraz-ui@3.0.0-rc.1`.

### Validation

- RC artifacts must pass package export smoke, clean Next/Vite tarball install, CLI binary smoke and production builds before npm `next` publish approval.

## [3.0.0] - 2026-07-13

### Added

- Added `poyraz-ui@3.0.0` as the primary npm runtime package alongside the `@poyraz` source registry.
- Added the production `@poyraz` source registry with theme, utility, recipe, hook, UI and block items.
- Added semantic light, dark and glass foundations with reduced-motion and transparency fallbacks.
- Added responsive component documentation, playgrounds and install metadata generated from registry sources.
- Added static, DOM, accessibility, browser, visual, performance and clean-consumer quality gates.
- Added incremental V2 migration mappings, audits, a safe import codemod and Next/Vite migration fixtures.
- Added guarded release preflight, checksum artifacts, production endpoint smoke tests and a protected manual release workflow.

### Changed

- V3 uses a dual distribution contract: npm package imports and consumer-owned registry source are both supported from one canonical component implementation.
- Stable `3.0.0` moves npm `latest` to V3; the final `2.1.x` release remains available through `legacy-v2`.
- Major scope was frozen on 2026-07-13; new visual variants, animations and cosmetic refinements are deferred until after stable.

### Migration

- Follow `docs/v3/migration-v2-to-v3.md` before removing V2 package imports or theme integration.
- V2 blocker fixes are planned through 2027-03-31; end of maintenance is 2027-06-30.

## 2.1.0 - 2026-06-03

### Added

- Added a centralized motion system in `poyraz-ui/preset.css`.
- Added shared motion tokens, keyframes, utilities and reduced motion support.
- Added compatibility aliases for existing animation utility names used by molecule components.

### Improved

- Improved motion for Accordion, Dropdown Menu, Select, Popover, Tooltip, Hover Card, Dialog, Modal, Sheet, Command Palette, Date Picker, Autocomplete, Tabs, Calendar, Pagination, Breadcrumb, Alert, Form and Card Templates.
- Standardized overlay, floating panel, trigger icon and item hover/focus transitions.
- Documented that `@import "poyraz-ui/preset.css";` is required for molecule animations.

### Compatibility

- No component API changes are required.
- Existing component imports, props and JSX usage continue to work after updating the package.
