# @strapi/design-system

## 2.8.0

### Minor Changes

- [#2142](https://github.com/strapi/design-system/pull/2142) [`0909db8`](https://github.com/strapi/design-system/commit/0909db8495cf7702c84cb73481798fbd6b383d80) Thanks [@mathildeleg](https://github.com/mathildeleg)! - Add the `ToggleGroup` and `Toggle` components to `/next`, built on the Base UI `ToggleGroup` and `Toggle`.

### Patch Changes

- [#2143](https://github.com/strapi/design-system/pull/2143) [`7f1c5ee`](https://github.com/strapi/design-system/commit/7f1c5eee8fe333fa9cda31751bd5de6aeaf64885) Thanks [@valfur03](https://github.com/valfur03)! - The `/next` `Drawer` no longer blurs the page behind it.

- Updated dependencies []:
  - @strapi/ui-primitives@2.8.0

## 2.7.0

### Minor Changes

- [#2138](https://github.com/strapi/design-system/pull/2138) [`091a5f0`](https://github.com/strapi/design-system/commit/091a5f0312505196c81d152820f9bcb0047f71ec) Thanks [@mathildeleg](https://github.com/mathildeleg)! - Add the `Tabs` component to `/next`, built on the Base UI `Tabs`. The `default` variant looks like the `regular` Tabs of the old system, and `line` like the `simple` one. Set `data-invalid` on a `TabsTrigger` to turn its label red, as `hasError` did in the old Tabs.

### Patch Changes

- [#2131](https://github.com/strapi/design-system/pull/2131) [`d9338da`](https://github.com/strapi/design-system/commit/d9338da58414f7826c55c6d8af642ebf645578b8) Thanks [@jhoward1994](https://github.com/jhoward1994)! - Fix `Combobox` arrow keys focusing the create item before the options. Options now come first, then the create item.

- [#2136](https://github.com/strapi/design-system/pull/2136) [`ad69a46`](https://github.com/strapi/design-system/commit/ad69a46042e7b83187c7934bab85176b57b211db) Thanks [@valfur03](https://github.com/valfur03)! - The `Tooltip` opens on focus only when the focus outline shows. A tooltip no longer stays open when a menu gives the focus back to its button after a click.

- Updated dependencies [[`d9338da`](https://github.com/strapi/design-system/commit/d9338da58414f7826c55c6d8af642ebf645578b8)]:
  - @strapi/ui-primitives@2.7.0

## 2.6.0

### Minor Changes

- [#2116](https://github.com/strapi/design-system/pull/2116) [`763c619`](https://github.com/strapi/design-system/commit/763c6193b5cd2782b3a75b37aacbc0e9dd392a83) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - Add the `Avatar` component to `/next`, built on the Base UI `Avatar`, with `AvatarGroup`, `AvatarGroupCount` and `AvatarBadge`.

- [#2115](https://github.com/strapi/design-system/pull/2115) [`cdff445`](https://github.com/strapi/design-system/commit/cdff4459e4338cc5da3af30847bdece283e2247d) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - Add the `Badge` component to `/next`, built on the Base UI `useRender` hook.

  Make the light `--warning` token of `/next` darker. It is now Strapi `warning700` (`#BE5D01`), so warning text has more contrast on a pale warning surface.

- [#2133](https://github.com/strapi/design-system/pull/2133) [`307a4e8`](https://github.com/strapi/design-system/commit/307a4e82afe06baa39439a8019231db32f5f3a2e) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - The `/next` `Button` looks and moves closer to the Button of the old system. It shows a pointer when it is not disabled, animates only its colours, does not move on press and has semibold text. The `default`, `sm` and `lg` sizes have the padding of the old Button. `default` uses the new component token `--button-primary`, #4945ff in both colour schemes. `destructive` has a solid red fill. A new `success` variant has a solid green fill, as the old success Button. `secondary` has a purple border. On hover, a fill mixes in 20% white and goes back halfway on press, `secondary`, `outline` and `ghost` move toward the text colour, and `ghost-destructive` gets a deeper red tint. The text keeps 4.5:1 or more at rest. On hover and press it can dip below 4.5:1, as in the old system. In the dark colour scheme, `--secondary` and `--secondary-foreground` now have the values of the old system, so the `secondary` Badge changes too.

- [#2114](https://github.com/strapi/design-system/pull/2114) [`8df6a52`](https://github.com/strapi/design-system/commit/8df6a52f25e231fd427f0a562367cd85c9a29062) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - Add the `Combobox` component to `/next`, built on the Base UI `Combobox`, with chips for `multiple`. It opens above a `/next` Drawer. `ComboboxInput` takes `triggerLabel` and `clearLabel` to name its buttons, `ComboboxChip` takes `showRemove`, and `ComboboxContent` takes a `container` for its portal.

- [#2130](https://github.com/strapi/design-system/pull/2130) [`8f3424a`](https://github.com/strapi/design-system/commit/8f3424a6b21c12e803a3deddc0fb569e87fe58f8) Thanks [@valfur03](https://github.com/valfur03)! - Add the `Dialog` component to `/next`, built on the Base UI `Dialog`. It opens on the overlay layer of the old DS, so a `/next` Popover, Combobox or Tooltip shows above it.

- [#2126](https://github.com/strapi/design-system/pull/2126) [`e0af5f8`](https://github.com/strapi/design-system/commit/e0af5f86a6c248e98e42b76dc934905caddd0bbc) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - Add the `Field` component to `/next`, with its `FieldContent`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLabel`, `FieldLegend`, `FieldSeparator`, `FieldSet` and `FieldTitle` parts. Add the `Label` and `Separator` components that `Field` uses.

- [#2123](https://github.com/strapi/design-system/pull/2123) [`e424df5`](https://github.com/strapi/design-system/commit/e424df5861f95599469e6662e9e5772eaf96b661) Thanks [@valfur03](https://github.com/valfur03)! - Add the `InputGroup` component to `/next`, with its `InputGroupAddon`, `InputGroupButton`, `InputGroupInput`, `InputGroupText` and `InputGroupTextarea` parts.

- [#2121](https://github.com/strapi/design-system/pull/2121) [`63499a3`](https://github.com/strapi/design-system/commit/63499a3061835f243838d2a8bb576e772d67c8ce) Thanks [@valfur03](https://github.com/valfur03)! - Add the `Input` component to `/next`, built on the Base UI `Input`.

- [#2113](https://github.com/strapi/design-system/pull/2113) [`4676bb1`](https://github.com/strapi/design-system/commit/4676bb114764954eaafbef227376b9c826188978) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - Add the `Popover` component to `/next`, built on the Base UI `Popover`. It opens above a `/next` Drawer.

- [#2126](https://github.com/strapi/design-system/pull/2126) [`e0af5f8`](https://github.com/strapi/design-system/commit/e0af5f86a6c248e98e42b76dc934905caddd0bbc) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - The `/next` `Combobox`, `Popover` and `Tooltip` popups now animate when they open and close, as in shadcn.

- [#2118](https://github.com/strapi/design-system/pull/2118) [`2ddcade`](https://github.com/strapi/design-system/commit/2ddcadea89058a389577a5d1fd28a6b2e5970838) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - Add the `RadioGroup` and `RadioGroupItem` components to `/next`, built on the Base UI `RadioGroup` and `Radio`.

- [#2122](https://github.com/strapi/design-system/pull/2122) [`06db406`](https://github.com/strapi/design-system/commit/06db406dd052efa0bf182a1cf4037a418b16dcb3) Thanks [@valfur03](https://github.com/valfur03)! - Add the `Textarea` component to `/next`.

- [#2117](https://github.com/strapi/design-system/pull/2117) [`f2e5b6d`](https://github.com/strapi/design-system/commit/f2e5b6daea50ed0697396abe47f0b08ae4b95c74) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - Add the `Tooltip` component to `/next`, built on the Base UI `Tooltip`. It opens above a `/next` Drawer and a `/next` Popover.

### Patch Changes

- [#2132](https://github.com/strapi/design-system/pull/2132) [`d6e73e6`](https://github.com/strapi/design-system/commit/d6e73e6273cf80e10f6dd6f7bb22749f8c0702c6) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - The `/next` `Button` `sm` size has the 12px text of the classic `S` Button.

- [#2112](https://github.com/strapi/design-system/pull/2112) [`0bafa07`](https://github.com/strapi/design-system/commit/0bafa07f5b0b564e72317da49fd407f9569caccf) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - `/next` merges its classes with the `cn` package. It replaces `clsx` and `tailwind-merge`, so a Strapi app installs about 620 KB less. The `cn` export of `@strapi/design-system/next` gives the same result as before.

- [#2128](https://github.com/strapi/design-system/pull/2128) [`97b48a5`](https://github.com/strapi/design-system/commit/97b48a559db0d13d946acf23bd7578a23a77f398) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - The `/next` `Combobox` popup has the width of its field, or of its trigger.

- [#2127](https://github.com/strapi/design-system/pull/2127) [`b52ea9d`](https://github.com/strapi/design-system/commit/b52ea9d3fb60c569bc7a5d817e8c2c83c5b3bbde) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - The global `:focus-visible` outline no longer applies to elements that have a `data-slot` attribute. Every `/next` part sets `data-slot`, so the old outline no longer shows on top of their own focus style. Your own elements with `data-slot` now show their own focus style, or the browser default outline.

- [#2126](https://github.com/strapi/design-system/pull/2126) [`e0af5f8`](https://github.com/strapi/design-system/commit/e0af5f86a6c248e98e42b76dc934905caddd0bbc) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - Classes that a consumer compiles through `@strapi/design-system/next/source.css` now get the shadcn variants, such as `data-horizontal:`, and the `tw-animate-css` utilities, such as `animate-in`.

- Updated dependencies []:
  - @strapi/ui-primitives@2.6.0

## 2.5.0

### Minor Changes

- [#2107](https://github.com/strapi/design-system/pull/2107) [`6a10281`](https://github.com/strapi/design-system/commit/6a102813348330e0d572ba907b9db3d836f02af2) Thanks [@abdallahmz](https://github.com/abdallahmz)! - **`Alert`**: the close button is only rendered when `onClose` is passed, so an `Alert` without `onClose` cannot be dismissed. Before, the close button was always rendered and did nothing without `onClose`. `closeLabel` is now optional and defaults to `'Close'`.

### Patch Changes

- Updated dependencies []:
  - @strapi/ui-primitives@2.5.0

## 2.4.0

### Minor Changes

- [#2079](https://github.com/strapi/design-system/pull/2079) [`56129fc`](https://github.com/strapi/design-system/commit/56129fc96116270a6d57104be34cb6314028d43d) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **`/next`**: add the Tailwind lint preset at `@strapi/design-system/next/lint`

  The new `@strapi/design-system/next/lint` export is an Oxlint config object. It turns on the `@shadcn/lint` rules `no-restyle`, `no-raw-colors` and `no-arbitrary-values`. `no-restyle` checks only components from `@strapi/design-system/next`. `no-raw-colors` and `no-arbitrary-values` check every element. `@shadcn/lint` is an optional peer dependency, so install it in your project.

  Add the preset with `extends` in `oxlint.config.ts`, and also set its `settings`, because `extends` does not merge `settings`. Do not spread the preset: your own `rules` replace all its rules, and your own `settings` turn off `no-restyle`. In both cases, Oxlint shows no error.

  ```ts
  import { defineConfig } from "oxlint";
  import strapiLint from "@strapi/design-system/next/lint";

  export default defineConfig({
    extends: [strapiLint],
    settings: strapiLint.settings,
  });
  ```

  To check your own components with `no-restyle` too, add their import paths to `componentImports`:

  ```ts
  settings: {
    shadcn: {
      ...strapiLint.settings.shadcn,
      componentImports: [...strapiLint.settings.shadcn.componentImports, '^@acme/ui(/|$)'],
    },
  },
  ```

### Patch Changes

- Updated dependencies []:
  - @strapi/ui-primitives@2.4.0

## 2.3.1

### Patch Changes

- [#2095](https://github.com/strapi/design-system/pull/2095) [`43163af`](https://github.com/strapi/design-system/commit/43163afee02dfb6cf8cf65f3c02d6e1ae0551617) Thanks [@valfur03](https://github.com/valfur03)! - **`next/source.css`**: declare `tailwindcss` as a dependency instead of an optional peer dependency, so a Tailwind v3 hoisted next to the design system (e.g. in a yarn workspace) no longer breaks the build with `Can't resolve 'tailwindcss/theme.css'`.

- Updated dependencies []:
  - @strapi/ui-primitives@2.3.1

## 2.3.0

### Minor Changes

- [#2092](https://github.com/strapi/design-system/pull/2092) [`07c3259`](https://github.com/strapi/design-system/commit/07c325933bee8a219cf0c85cb73a3a38f289e4b9) Thanks [@valfur03](https://github.com/valfur03)! - **`Button`** (`/next`): add a `ghost-destructive` variant — a ghost Button in the destructive colour, with a matching destructive focus ring.

- [#2092](https://github.com/strapi/design-system/pull/2092) [`07c3259`](https://github.com/strapi/design-system/commit/07c325933bee8a219cf0c85cb73a3a38f289e4b9) Thanks [@valfur03](https://github.com/valfur03)! - Add Tailwind CSS and shadcn at `@strapi/design-system/next`, with a Button as the
  first component. The old import path does not change.

  Import `@strapi/design-system/next/source.css` to get the stylesheet, the tokens and
  the `dark` variant. Then add an `@source` for your own files:

  ```css
  @import "@strapi/design-system/next/source.css";
  @source './src/**/*.{ts,tsx}';
  ```

  The entry keeps automatic scanning off, because the package cannot know the file paths of your project. Tailwind resolves the `@source` path from the stylesheet that holds it.

  The `@strapi/design-system/next/theme.css` export is removed. If you use it with `@reference`, import `source.css` instead.

  `DesignSystemProvider` writes the `dark` class on the document root, so both systems
  share one theme. A `useColorScheme` hook at `/next` does the same without the
  provider.

- [#2092](https://github.com/strapi/design-system/pull/2092) [`07c3259`](https://github.com/strapi/design-system/commit/07c325933bee8a219cf0c85cb73a3a38f289e4b9) Thanks [@valfur03](https://github.com/valfur03)! - Add a Drawer at `@strapi/design-system/next`: a panel that slides in from the edge that the `swipeDirection` prop sets.

### Patch Changes

- [#2090](https://github.com/strapi/design-system/pull/2090) [`28e6828`](https://github.com/strapi/design-system/commit/28e68280ad04c81fcc991009b0ce4c7aaf42ce8d) Thanks [@strapi-automation-platform](https://github.com/apps/strapi-automation-platform)! - **`Avatar`**: no longer show the `primary600` background behind a loaded image, so images with transparency (e.g. logos) are readable. The background is kept for the initials fallback.

- [#2064](https://github.com/strapi/design-system/pull/2064) [`06e7d76`](https://github.com/strapi/design-system/commit/06e7d7638bada961300c9924e49064b11aadde81) Thanks [@unrevised6419](https://github.com/unrevised6419)! - Replace the global `JSX` namespace with `React.JSX` in public type positions

  `@types/react@19` removes the global `JSX` namespace; it only exists as `React.JSX`. Bare `JSX.Element` and `JSX.IntrinsicElements` references were leaking into the published `.d.ts` files through the exported types of `Box`, `Grid`, `Typography`, `TextButton`, `SearchForm` and the internal `PropsOf` helper, which broke consumers that had already upgraded to the v19 types.

  These now use `React.JSX.*`. This is a type-only change with no runtime or API impact.

- [#2046](https://github.com/strapi/design-system/pull/2046) [`16b7c6a`](https://github.com/strapi/design-system/commit/16b7c6acc1179e3b1364cf6469c558dc6497cd62) Thanks [@unrevised6419](https://github.com/unrevised6419)! - fix: declare `@types/react` as an optional peer dependency

  The published type declarations import React types (`import * as React from 'react'`), but `@types/react` was not declared as a dependency of any kind. Consumers whose package manager does not place `@types/react` on the ambient resolution path of these packages (for example pnpm's global virtual store) silently resolved `react` to the untyped runtime entry, degrading `React.*` to `any` and distorting `Pick`/`Omit`-derived prop types — optional props became required.

- [#2061](https://github.com/strapi/design-system/pull/2061) [`616b1da`](https://github.com/strapi/design-system/commit/616b1dacb4f13ea6f1dc877c047f2e74a6bea056) Thanks [@unrevised6419](https://github.com/unrevised6419)! - fix: declare `@radix-ui/react-context` as a dependency

  `dist/components/Select/SelectParts.d.ts` references `import('@radix-ui/react-context').Scope` in the public type of `SingleSelect`/`MultiSelect`, but the package declared `@radix-ui/react-context` nowhere. It resolved only by accident, through the copy `@strapi/ui-primitives` hoists under npm/yarn. Consumers on a strict layout (pnpm's global virtual store, `node-linker=isolated`) got `TS2307: Cannot find module '@radix-ui/react-context'` from inside the published declarations.

- [#2076](https://github.com/strapi/design-system/pull/2076) [`bcbac23`](https://github.com/strapi/design-system/commit/bcbac23114eaef9a7e90c776f5faaaa91a54d033) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **Internal**: reformat the source with oxfmt 0.75. Nothing changes at runtime.

- [#2074](https://github.com/strapi/design-system/pull/2074) [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **`DatePicker`, `MultiSelect`, `RawTable`, `FocusTrap`**: fix lint errors

  This change fixes lint errors in `DatePicker`, `MultiSelect`, `RawTable` and `FocusTrap`. It does not change the behaviour of these components.

- [#2074](https://github.com/strapi/design-system/pull/2074) [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **Internal**: fix Oxlint warnings

  This change renames shadowed variables. It removes `any` where the published types stay compatible. It also removes dead `eslint-disable` comments. `extractStyleFromTheme` now types its fallback parameter as `unknown`. Callers can still pass any value. No component changes its behaviour.

- [#2048](https://github.com/strapi/design-system/pull/2048) [`575c257`](https://github.com/strapi/design-system/commit/575c2575fdf3025857df672bc403f4feaf8d6a69) Thanks [@unrevised6419](https://github.com/unrevised6419)! - chore: bump individual `@radix-ui/*` dependencies to the versions declared by `radix-ui@1.1.0`'s dependency manifest

  Each `@radix-ui/*` package used by `@strapi/design-system` and `@strapi/ui-primitives` was bumped to the version pinned in the first unified `radix-ui` release with concrete version pins (`radix-ui@1.1.0`; `1.0.0`/`1.0.1` only declared `"latest"` placeholders and were not usable as a reference). `@radix-ui/number`, `@radix-ui/primitive` and `@radix-ui/react-use-previous`, which are not direct dependencies of the unified package, were bumped to their era-matched releases (by publish date, just before `radix-ui@1.1.0`).

  `@radix-ui/react-primitive` crosses a major version (1.0.3 → 2.0.1) and dropped its `ComponentPropsWithoutRef` and `PropsWithoutRef` type exports; internal usages were switched to `React.ComponentPropsWithoutRef` instead. Separately, `Menu.tsx` referenced `DropdownMenu.MenuItemProps`, a type `@radix-ui/react-dropdown-menu` does not export (at 2.0.6 and 2.1.5 alike it is a local, non-exported alias); it now uses the exported `DropdownMenuItemProps`. Both references previously resolved to `any`, which is why neither surfaced as an error before.

- [#2092](https://github.com/strapi/design-system/pull/2092) [`07c3259`](https://github.com/strapi/design-system/commit/07c325933bee8a219cf0c85cb73a3a38f289e4b9) Thanks [@valfur03](https://github.com/valfur03)! - The package now has an `exports` map. These import paths resolve:

  - The root path `@strapi/design-system`.
  - `@strapi/design-system/next` and its CSS files.
  - `@strapi/design-system/package.json`.
  - Type imports from files and folders under `@strapi/design-system/dist/`, for example `import type { StrapiTheme } from '@strapi/design-system/dist/themes'`.

  Runtime imports under `dist/` need the file extension, for example `@strapi/design-system/dist/index.js`. Other paths do not resolve. For example, bare `@strapi/design-system/dist` does not resolve. If you import from it, import from `@strapi/design-system` instead.

- Updated dependencies [[`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035), [`116dc1f`](https://github.com/strapi/design-system/commit/116dc1fc2fa867af130c6ba6757b1572d1a41f3e), [`16b7c6a`](https://github.com/strapi/design-system/commit/16b7c6acc1179e3b1364cf6469c558dc6497cd62), [`bcbac23`](https://github.com/strapi/design-system/commit/bcbac23114eaef9a7e90c776f5faaaa91a54d033), [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035), [`575c257`](https://github.com/strapi/design-system/commit/575c2575fdf3025857df672bc403f4feaf8d6a69)]:
  - @strapi/ui-primitives@2.3.0

## 2.3.0-alpha.2

### Minor Changes

- [#2081](https://github.com/strapi/design-system/pull/2081) [`9a72cb4`](https://github.com/strapi/design-system/commit/9a72cb4fa94ced03784416f52b99b54eac2c26dd) Thanks [@annakudelska](https://github.com/annakudelska)! - **`Button`** (`/next`): add a `ghost-destructive` variant — a ghost Button in the destructive colour, with a matching destructive focus ring.

### Patch Changes

- Updated dependencies []:
  - @strapi/ui-primitives@2.3.0-alpha.2

## 2.3.0-alpha.1

### Minor Changes

- [#2068](https://github.com/strapi/design-system/pull/2068) [`e47a6c6`](https://github.com/strapi/design-system/commit/e47a6c6bbf65d51a23a9680a6d5d030afefca14f) Thanks [@valfur03](https://github.com/valfur03)! - Add a Drawer at `@strapi/design-system/next`: a panel that slides in from the edge that the `swipeDirection` prop sets.

### Patch Changes

- [#2064](https://github.com/strapi/design-system/pull/2064) [`06e7d76`](https://github.com/strapi/design-system/commit/06e7d7638bada961300c9924e49064b11aadde81) Thanks [@unrevised6419](https://github.com/unrevised6419)! - Replace the global `JSX` namespace with `React.JSX` in public type positions

  `@types/react@19` removes the global `JSX` namespace; it only exists as `React.JSX`. Bare `JSX.Element` and `JSX.IntrinsicElements` references were leaking into the published `.d.ts` files through the exported types of `Box`, `Grid`, `Typography`, `TextButton`, `SearchForm` and the internal `PropsOf` helper, which broke consumers that had already upgraded to the v19 types.

  These now use `React.JSX.*`. This is a type-only change with no runtime or API impact.

- [#2046](https://github.com/strapi/design-system/pull/2046) [`16b7c6a`](https://github.com/strapi/design-system/commit/16b7c6acc1179e3b1364cf6469c558dc6497cd62) Thanks [@unrevised6419](https://github.com/unrevised6419)! - fix: declare `@types/react` as an optional peer dependency

  The published type declarations import React types (`import * as React from 'react'`), but `@types/react` was not declared as a dependency of any kind. Consumers whose package manager does not place `@types/react` on the ambient resolution path of these packages (for example pnpm's global virtual store) silently resolved `react` to the untyped runtime entry, degrading `React.*` to `any` and distorting `Pick`/`Omit`-derived prop types — optional props became required.

- [#2061](https://github.com/strapi/design-system/pull/2061) [`616b1da`](https://github.com/strapi/design-system/commit/616b1dacb4f13ea6f1dc877c047f2e74a6bea056) Thanks [@unrevised6419](https://github.com/unrevised6419)! - fix: declare `@radix-ui/react-context` as a dependency

  `dist/components/Select/SelectParts.d.ts` references `import('@radix-ui/react-context').Scope` in the public type of `SingleSelect`/`MultiSelect`, but the package declared `@radix-ui/react-context` nowhere. It resolved only by accident, through the copy `@strapi/ui-primitives` hoists under npm/yarn. Consumers on a strict layout (pnpm's global virtual store, `node-linker=isolated`) got `TS2307: Cannot find module '@radix-ui/react-context'` from inside the published declarations.

- [#2076](https://github.com/strapi/design-system/pull/2076) [`bcbac23`](https://github.com/strapi/design-system/commit/bcbac23114eaef9a7e90c776f5faaaa91a54d033) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **Internal**: reformat the source with oxfmt 0.75. Nothing changes at runtime.

- [#2074](https://github.com/strapi/design-system/pull/2074) [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **`DatePicker`, `MultiSelect`, `RawTable`, `FocusTrap`**: fix lint errors

  This change fixes lint errors in `DatePicker`, `MultiSelect`, `RawTable` and `FocusTrap`. It does not change the behaviour of these components.

- [#2074](https://github.com/strapi/design-system/pull/2074) [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **Internal**: fix Oxlint warnings

  This change renames shadowed variables. It removes `any` where the published types stay compatible. It also removes dead `eslint-disable` comments. `extractStyleFromTheme` now types its fallback parameter as `unknown`. Callers can still pass any value. No component changes its behaviour.

- [#2048](https://github.com/strapi/design-system/pull/2048) [`575c257`](https://github.com/strapi/design-system/commit/575c2575fdf3025857df672bc403f4feaf8d6a69) Thanks [@unrevised6419](https://github.com/unrevised6419)! - chore: bump individual `@radix-ui/*` dependencies to the versions declared by `radix-ui@1.1.0`'s dependency manifest

  Each `@radix-ui/*` package used by `@strapi/design-system` and `@strapi/ui-primitives` was bumped to the version pinned in the first unified `radix-ui` release with concrete version pins (`radix-ui@1.1.0`; `1.0.0`/`1.0.1` only declared `"latest"` placeholders and were not usable as a reference). `@radix-ui/number`, `@radix-ui/primitive` and `@radix-ui/react-use-previous`, which are not direct dependencies of the unified package, were bumped to their era-matched releases (by publish date, just before `radix-ui@1.1.0`).

  `@radix-ui/react-primitive` crosses a major version (1.0.3 → 2.0.1) and dropped its `ComponentPropsWithoutRef` and `PropsWithoutRef` type exports; internal usages were switched to `React.ComponentPropsWithoutRef` instead. Separately, `Menu.tsx` referenced `DropdownMenu.MenuItemProps`, a type `@radix-ui/react-dropdown-menu` does not export (at 2.0.6 and 2.1.5 alike it is a local, non-exported alias); it now uses the exported `DropdownMenuItemProps`. Both references previously resolved to `any`, which is why neither surfaced as an error before.

- Updated dependencies [[`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035), [`116dc1f`](https://github.com/strapi/design-system/commit/116dc1fc2fa867af130c6ba6757b1572d1a41f3e), [`16b7c6a`](https://github.com/strapi/design-system/commit/16b7c6acc1179e3b1364cf6469c558dc6497cd62), [`bcbac23`](https://github.com/strapi/design-system/commit/bcbac23114eaef9a7e90c776f5faaaa91a54d033), [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035), [`575c257`](https://github.com/strapi/design-system/commit/575c2575fdf3025857df672bc403f4feaf8d6a69)]:
  - @strapi/ui-primitives@2.3.0-alpha.1

## 2.3.0-alpha.0

### Minor Changes

- [`6ed812b`](https://github.com/strapi/design-system/commit/6ed812b64f9463d4af71c4cdc710dfc50ef87619) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - Add Tailwind CSS and shadcn at `@strapi/design-system/next`, with a Button as the
  first component. The old import path does not change.

  Import `@strapi/design-system/next/source.css` to get the stylesheet, the tokens and
  the `dark` variant. Then add an `@source` for your own files:

  ```css
  @import "@strapi/design-system/next/source.css";
  @source './src/**/*.{ts,tsx}';
  ```

  The entry keeps automatic scanning off, because the package cannot know the file paths of your project. Tailwind resolves the `@source` path from the stylesheet that holds it.

  The `@strapi/design-system/next/theme.css` export is removed. If you use it with `@reference`, import `source.css` instead.

  `DesignSystemProvider` writes the `dark` class on the document root, so both systems
  share one theme. A `useColorScheme` hook at `/next` does the same without the
  provider.

### Patch Changes

- [#2058](https://github.com/strapi/design-system/pull/2058) [`d351abd`](https://github.com/strapi/design-system/commit/d351abd7cf9c0d67f757319ef373871b9f6e4a7b) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - The package now has an `exports` map. These import paths resolve:

  - The root path `@strapi/design-system`.
  - `@strapi/design-system/next` and its CSS files.
  - `@strapi/design-system/package.json`.
  - Type imports from files and folders under `@strapi/design-system/dist/`, for example `import type { StrapiTheme } from '@strapi/design-system/dist/themes'`.

  Runtime imports under `dist/` need the file extension, for example `@strapi/design-system/dist/index.js`. Other paths do not resolve. For example, bare `@strapi/design-system/dist` does not resolve. If you import from it, import from `@strapi/design-system` instead.

- Updated dependencies []:
  - @strapi/ui-primitives@2.3.0-alpha.0

## 2.2.4

### Patch Changes

- [#2042](https://github.com/strapi/design-system/pull/2042) [`f2fcdd9`](https://github.com/strapi/design-system/commit/f2fcdd9bde9ee968e40b18e90d48705491b43e86) Thanks [@Adzouz](https://github.com/Adzouz)! - **`Table`**: preserve the scroll position when selecting a row far down the list

  `RawTable` moved roving focus to the active cell on every index change, including pointer and programmatic ones. Clicking a control (e.g. a row checkbox) low in a scrolled table refocused the roving cell and scrolled it into view, snapping the list back to the top. Focus now follows the roving cell only during keyboard navigation; the element a pointer focuses keeps focus.

- Updated dependencies []:
  - @strapi/ui-primitives@2.2.4

## 2.2.3

### Patch Changes

- [#2034](https://github.com/strapi/design-system/pull/2034) [`8aa460e`](https://github.com/strapi/design-system/commit/8aa460ec83cbf8586b4d2f7a5b40127f707ebebe) Thanks [@innerdvations](https://github.com/innerdvations)! - fix: externalize singleton deps in published bundle

- Updated dependencies []:
  - @strapi/ui-primitives@2.2.3

## 2.2.2

### Patch Changes

- [#2024](https://github.com/strapi/design-system/pull/2024) [`46e85c2`](https://github.com/strapi/design-system/commit/46e85c2d9b60e09f04a2660809fbd6c9d274b204) Thanks [@unrevised6419](https://github.com/unrevised6419)! - chore: drop React 17 from supported peer dependency range

- [#2031](https://github.com/strapi/design-system/pull/2031) [`cf50aeb`](https://github.com/strapi/design-system/commit/cf50aeb5ae27bb2006b78c6c31759cd3ff1dd5f4) Thanks [@giu1io](https://github.com/giu1io)! - fix: added crossOrigin support to the Avatar.Item component

- Updated dependencies [[`46e85c2`](https://github.com/strapi/design-system/commit/46e85c2d9b60e09f04a2660809fbd6c9d274b204)]:
  - @strapi/ui-primitives@2.2.2

## 2.2.1

### Patch Changes

- [#2017](https://github.com/strapi/design-system/pull/2017) [`aebc23c`](https://github.com/strapi/design-system/commit/aebc23c2785a19af231a8aaa981a921583a2f0ae) Thanks [@mathildeleg](https://github.com/mathildeleg)! - Upgrade Storybook dependencies to the 9.1 line and refresh transitive lockfile resolutions.

  This includes updating Storybook family packages and deduplicating the lockfile without intended runtime API changes.

- [#2017](https://github.com/strapi/design-system/pull/2017) [`aebc23c`](https://github.com/strapi/design-system/commit/aebc23c2785a19af231a8aaa981a921583a2f0ae) Thanks [@mathildeleg](https://github.com/mathildeleg)! - increases the maximum height of the Combobox dropdown to show more options

- [#2025](https://github.com/strapi/design-system/pull/2025) [`b8fc848`](https://github.com/strapi/design-system/commit/b8fc848ef838e51f3c76cfaef15cf18e2be4ac3d) Thanks [@Adzouz](https://github.com/Adzouz)! - chore: add colorScheme to theme

- [#2017](https://github.com/strapi/design-system/pull/2017) [`aebc23c`](https://github.com/strapi/design-system/commit/aebc23c2785a19af231a8aaa981a921583a2f0ae) Thanks [@mathildeleg](https://github.com/mathildeleg)! - Upgrade `lodash` to include security fixes and keep dependencies up to date.

- Updated dependencies [[`aebc23c`](https://github.com/strapi/design-system/commit/aebc23c2785a19af231a8aaa981a921583a2f0ae)]:
  - @strapi/ui-primitives@2.2.1

## 2.2.0

### Minor Changes

- [#1989](https://github.com/strapi/design-system/pull/1989) [`20710f3`](https://github.com/strapi/design-system/commit/20710f3f2eb3da9d9551211debb7f248ff8910ab) Thanks [@ayhid](https://github.com/ayhid)! - feat: add consistent loading state for Select and Combobox components

  Added `loading` prop to `SingleSelect`, `MultiSelect`, and enhanced `Combobox` to display a loading spinner on the trigger, replacing the dropdown caret icon when loading. This provides a consistent loading state UX across all select-type components.

### Patch Changes

- [#2003](https://github.com/strapi/design-system/pull/2003) [`2e36c56`](https://github.com/strapi/design-system/commit/2e36c56f20e90026e5ca41bdff479fefac13fd6f) Thanks [@mathildeleg](https://github.com/mathildeleg)! - fix: onLoadMore not being called because of wrongly-placed ref

- Updated dependencies []:
  - @strapi/ui-primitives@2.2.0

## 2.1.2

### Patch Changes

- Updated dependencies [[`ccd571e`](https://github.com/strapi/design-system/commit/ccd571ee76da6c2193a7990e590c4f9ffbcd23a6)]:
  - @strapi/ui-primitives@2.1.2

## 2.1.1

### Patch Changes

- [#1986](https://github.com/strapi/design-system/pull/1986) [`a07b994`](https://github.com/strapi/design-system/commit/a07b994849306a82e5cfc030074326537122d826) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: select with tags height on mobile

- [#1988](https://github.com/strapi/design-system/pull/1988) [`7e19801`](https://github.com/strapi/design-system/commit/7e1980106a9b692be4e93b870d648dbe64fb59d7) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: json field responsiveness and multiple select display

- Updated dependencies [[`dc958d3`](https://github.com/strapi/design-system/commit/dc958d3b96f2b7f4c9b2bcf66869718d3c90dfb2)]:
  - @strapi/ui-primitives@2.1.1

## 2.1.0

### Minor Changes

- [#1983](https://github.com/strapi/design-system/pull/1983) [`a26e795`](https://github.com/strapi/design-system/commit/a26e7950af128171287570193a3f7d2758be5e5c) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: mobile sizes adjustments

### Patch Changes

- Updated dependencies []:
  - @strapi/ui-primitives@2.1.0

## 2.0.2

### Patch Changes

- [#1979](https://github.com/strapi/design-system/pull/1979) [`1cca500`](https://github.com/strapi/design-system/commit/1cca500267d678a4b24130e3fb096dde35a2587a) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - feature: add order css property to box

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.2

## 2.0.1

### Patch Changes

- [#1972](https://github.com/strapi/design-system/pull/1972) [`31f3c7e`](https://github.com/strapi/design-system/commit/31f3c7e56d8908d9109fb9be2ce6b925242d105f) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix: searchbar broken style

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.1

## 2.0.0

### Major Changes

- [#1744](https://github.com/strapi/design-system/pull/1744) [`a292dc3`](https://github.com/strapi/design-system/commit/a292dc33be01d4fc344bafa9542e5085841a546a) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: refactor Radio to use radix primitive

- [#1734](https://github.com/strapi/design-system/pull/1734) [`9ec3c38`](https://github.com/strapi/design-system/commit/9ec3c383819631a84d2d7c4b8e01429273da1f7c) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore: refactor Switch to use radix primitive

- [#1744](https://github.com/strapi/design-system/pull/1744) [`6040949`](https://github.com/strapi/design-system/commit/6040949240cd68368c39aa0469c047d03541d00b) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: refactor ModalLayout to Modal and use radix-ui primitives

- [#1744](https://github.com/strapi/design-system/pull/1744) [`833b58f`](https://github.com/strapi/design-system/commit/833b58fc8cd29ab279890e6eb50dea686ddf8289) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!(design-system): remove deprecated components. Most components have a V2 counterpart and those that do not e.g. Select have been split into separate components to handle Single & MultiSelect. Stack was just an alias of Flex so that should be used instead.

- [#1693](https://github.com/strapi/design-system/pull/1693) [`ec2fc0c`](https://github.com/strapi/design-system/commit/ec2fc0c6c92c8bd0d67026676390b4317f3f49d9) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - enhancement!: removed field wrapper components from inputs to streamline and inputs stories are moved under `stories/inputs` folder.

- [#1894](https://github.com/strapi/design-system/pull/1894) [`23b4a59`](https://github.com/strapi/design-system/commit/23b4a59bb993d2b8e7c37b118bd6daf57ddbd00c) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar clear button type

- [#1960](https://github.com/strapi/design-system/pull/1960) [`09ecec5`](https://github.com/strapi/design-system/commit/09ecec537fc95d5d374d09cb51053b80d576f4eb) Thanks [@butcherZ](https://github.com/butcherZ)! - fix clear button for DateTimePicker

- [#1693](https://github.com/strapi/design-system/pull/1693) [`ec2fc0c`](https://github.com/strapi/design-system/commit/ec2fc0c6c92c8bd0d67026676390b4317f3f49d9) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - chore!: remove CreatableCombobox

- [#1722](https://github.com/strapi/design-system/pull/1722) [`f28dda1`](https://github.com/strapi/design-system/commit/f28dda1517acfa57edc1a2bb47aabf2061b516e3) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: streamline IconButton API

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore!: default color for Typography is currentColor

- [#1964](https://github.com/strapi/design-system/pull/1964) [`1b1c5d5`](https://github.com/strapi/design-system/commit/1b1c5d57c3253d734408fec60a4ed65161fca7ec) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Add virtualization as an option to combobox list

- [#1693](https://github.com/strapi/design-system/pull/1693) [`ec2fc0c`](https://github.com/strapi/design-system/commit/ec2fc0c6c92c8bd0d67026676390b4317f3f49d9) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - enhancement!: ToggleInput renamed to just Toggle

- [#1727](https://github.com/strapi/design-system/pull/1727) [`490835e`](https://github.com/strapi/design-system/commit/490835ecd3b4a93ffbe4b6b4b8ea712e0635ff4f) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: refactor Dialog component to use radix primitive

- [#1898](https://github.com/strapi/design-system/pull/1898) [`8d8ccba`](https://github.com/strapi/design-system/commit/8d8ccba4ab4313201b6f9b62bd72fd0bf8f84a9f) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - TimePicker input pattern

- [#1892](https://github.com/strapi/design-system/pull/1892) [`7767141`](https://github.com/strapi/design-system/commit/7767141e2a7e16480c114147b161d060bd3fb7de) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar component

- [#1737](https://github.com/strapi/design-system/pull/1737) [`daae1f0`](https://github.com/strapi/design-system/commit/daae1f0b4da19febf0804783195c9e1c6245b82c) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - feat: responsive props are now supported in base Box component and removed existing media queries from theme

- [#1744](https://github.com/strapi/design-system/pull/1744) [`5ff487b`](https://github.com/strapi/design-system/commit/5ff487b341896e146d550738fcdfc11aaff8694c) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: refactor Avatar component to use radix primitive

- [#1744](https://github.com/strapi/design-system/pull/1744) [`569133b`](https://github.com/strapi/design-system/commit/569133ba623ae1a96981e4e246c23fb88ccc79a1) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: refactor Checkbox to use radix primitive

- [#1958](https://github.com/strapi/design-system/pull/1958) [`8018392`](https://github.com/strapi/design-system/commit/801839286f323c52d9551c66f0b8ef6781240754) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Fix grid item column fallback value

- [#1896](https://github.com/strapi/design-system/pull/1896) [`fd58c67`](https://github.com/strapi/design-system/commit/fd58c67c53dd718bb85cddf643093cc4d16a96cb) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - modal animation fix

- [#1718](https://github.com/strapi/design-system/pull/1718) [`981d6d0`](https://github.com/strapi/design-system/commit/981d6d0e8a9d19491c425d7b0f22c7eece479279) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: remove size from inputs

  `size` was used to give our inputs a fixed size, this would not have worked with different writing directions or be very responsive. Instead, we use logical padding values.

- [#1710](https://github.com/strapi/design-system/pull/1710) [`adbe237`](https://github.com/strapi/design-system/commit/adbe237f6735c1efada97e96b8afb99cb7fb6427) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: CardAction is now a react component

- [#1744](https://github.com/strapi/design-system/pull/1744) [`6040949`](https://github.com/strapi/design-system/commit/6040949240cd68368c39aa0469c047d03541d00b) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: refactor Grid to be composite component

- [#1744](https://github.com/strapi/design-system/pull/1744) [`43d440e`](https://github.com/strapi/design-system/commit/43d440ebce50600ec21f2c3a897e4a440735c11a) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: refactor Tabs component to use radix primitive

- [#1718](https://github.com/strapi/design-system/pull/1718) [`981d6d0`](https://github.com/strapi/design-system/commit/981d6d0e8a9d19491c425d7b0f22c7eece479279) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: all XXSize & XXVariant types are now singular

  This is consistent across the codebase.

- [#1744](https://github.com/strapi/design-system/pull/1744) [`7c81e86`](https://github.com/strapi/design-system/commit/7c81e867117f5f3383f447ea477f70d10d3f6e89) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: remove ThemeProvider

  `ThemeProvider` has been removed and replaced with `DesignSystemProvider`.

- [#1744](https://github.com/strapi/design-system/pull/1744) [`a843b4c`](https://github.com/strapi/design-system/commit/a843b4cdbf7ed4537650b569524a27e64720c4a7) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: refactor Popover to use radix-ui primitive

- [#1696](https://github.com/strapi/design-system/pull/1696) [`1622c2b`](https://github.com/strapi/design-system/commit/1622c2be3fd2379cbbc15e6a408ccb6bedc6ea61) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: remove the Icon component

  Users should instead apply `fill` and `stroke` directly to the icon component as theme colors are now possible.

- [#1744](https://github.com/strapi/design-system/pull/1744) [`9e68153`](https://github.com/strapi/design-system/commit/9e6815369f0b467ae37cf807ce19781319134cfe) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: remove direct imports. Users should import everything from the root of the project instead.

- [#1713](https://github.com/strapi/design-system/pull/1713) [`1613d94`](https://github.com/strapi/design-system/commit/1613d94e6ad9ee06ba0da6e290181a8cf708b8b0) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat!: refactor Field api

- [#1744](https://github.com/strapi/design-system/pull/1744) [`8b7afb1`](https://github.com/strapi/design-system/commit/8b7afb14a06d552e9d414b4e5609dd466f14b3f8) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: change z-indexes on theme from array to dictionary

  `z-indices` on the theme object were an array of length 4. We've since changed this to a dictionary to help engineers understand how to correctly apply these values. See the `Elevation` documentation for more information.

- [#1732](https://github.com/strapi/design-system/pull/1732) [`4972ad1`](https://github.com/strapi/design-system/commit/4972ad1d00b8090043e355010966ae555816e0a8) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore: refactor ProgressBar to use radix primitive

- [#1855](https://github.com/strapi/design-system/pull/1855) [`ac908a2`](https://github.com/strapi/design-system/commit/ac908a2437760c0a79a55b558ac5835b02cf7078) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Migration guide update

- [#1703](https://github.com/strapi/design-system/pull/1703) [`54ebfad`](https://github.com/strapi/design-system/commit/54ebfadc4c59d1f2c7b6923493916a7dc91025a3) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - chore!: removed CMS specific components.The following components have been removed from DS and moved to CMS where it belongs.

- [#1719](https://github.com/strapi/design-system/pull/1719) [`dd79369`](https://github.com/strapi/design-system/commit/dd7936901f6f8a16658bd70c415bd0cd0cb4d3b4) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: remove deprecated options & change selectedDate prop to be value on DatePicker

- [#1744](https://github.com/strapi/design-system/pull/1744) [`00e131b`](https://github.com/strapi/design-system/commit/00e131b09eb0dbe760ac4fa45bda432f25856b8a) Thanks [@joshuaellis](https://github.com/joshuaellis)! - refactor!(design-system): set base font-size to 62.5% to be 10px, users should stop dividing their px values by 16 and instead divide by 10. This will make it easier to convert px to rem.

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore: Box/Flex/Grid & Typography are now all react components, they are no longer styled-components.

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore: update to use styled-components@6

- [#1721](https://github.com/strapi/design-system/pull/1721) [`940110c`](https://github.com/strapi/design-system/commit/940110cdb918d420e322a784fa31cf5700d8c47d) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat!: refactor Accordion to use radix primitive

  The Accordion API has changed significently whilst retaining it's functionality, we recommend your review the documentation to understand the changes and how to migrate your code.

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore: disallow use of as and instead use tag prop instead

- [#1897](https://github.com/strapi/design-system/pull/1897) [`e73b1d5`](https://github.com/strapi/design-system/commit/e73b1d56900f42ea4572fd2d9fc85fdb856e63c7) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - update cursor on disabled inputs

- [#1835](https://github.com/strapi/design-system/pull/1835) [`fd5e74b`](https://github.com/strapi/design-system/commit/fd5e74b5f449975833e2eb3271fd271b1cddee88) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Bump ViteJS

- [#1722](https://github.com/strapi/design-system/pull/1722) [`f28dda1`](https://github.com/strapi/design-system/commit/f28dda1517acfa57edc1a2bb47aabf2061b516e3) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat!: refactor Tooltip to use radix-ui

  The Tooltip API has changed significently whilst retaining it's functionality, we recommend your review the documentation to understand the changes and how to migrate your code.

### Minor Changes

- [#1966](https://github.com/strapi/design-system/pull/1966) [`5c5512c`](https://github.com/strapi/design-system/commit/5c5512c22fc36e4e615224e864bf7a6459e94cc2) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix: move searchbar to real search input type

- [#1967](https://github.com/strapi/design-system/pull/1967) [`b99d984`](https://github.com/strapi/design-system/commit/b99d984d91deb8e9576030701ee816ad4bcdba55) Thanks [@HoldenFolk](https://github.com/HoldenFolk)! - Add variants to Badge component

- [#1697](https://github.com/strapi/design-system/pull/1697) [`6f59131`](https://github.com/strapi/design-system/commit/6f59131b54035299a27d6e068cce1df0d566f58c) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat: typography now extends Box

- [#1727](https://github.com/strapi/design-system/pull/1727) [`490835e`](https://github.com/strapi/design-system/commit/490835ecd3b4a93ffbe4b6b4b8ea712e0635ff4f) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat: export useMeasure, useControllableState, useId & useIsomorphicLayoutEffect

- [#1939](https://github.com/strapi/design-system/pull/1939) [`ff20b38`](https://github.com/strapi/design-system/commit/ff20b389134976140b404d1266d474d0d523d283) Thanks [@markkaylor](https://github.com/markkaylor)! - export Popover.Anchor

- [#1910](https://github.com/strapi/design-system/pull/1910) [`2ad3e90`](https://github.com/strapi/design-system/commit/2ad3e90510e1335f011f59e0a6aeda4f4757ef00) Thanks [@simotae14](https://github.com/simotae14)! - fix: combobox creatable button background on hover

- [#1744](https://github.com/strapi/design-system/pull/1744) [`732330a`](https://github.com/strapi/design-system/commit/732330af34a9e60f21fd2565b01650f915e87ab8) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat: add logic spacing properties

- [#1744](https://github.com/strapi/design-system/pull/1744) [`f328dee`](https://github.com/strapi/design-system/commit/f328deec08c5dcdb83102dfdd5be2ed0e274c5dd) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat: add ScrollArea component

- [#1963](https://github.com/strapi/design-system/pull/1963) [`25b6330`](https://github.com/strapi/design-system/commit/25b63309f7fc2afc403dca88f3c13b8f5c865fee) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - DatePicker performance issue

- [#1826](https://github.com/strapi/design-system/pull/1826) [`0871c2c`](https://github.com/strapi/design-system/commit/0871c2c89259cd99f5f3198c476adc2a11d5ab32) Thanks [@mukulpadwal](https://github.com/mukulpadwal)! - Updated hover styles to apply correct color for text and SVG icons

- [#1912](https://github.com/strapi/design-system/pull/1912) [`604ef36`](https://github.com/strapi/design-system/commit/604ef36f1814e61dbc5e442d5cc5645b890a4e2a) Thanks [@simotae14](https://github.com/simotae14)! - fix: carousel slide display when selected

- [#1812](https://github.com/strapi/design-system/pull/1812) [`663daf7`](https://github.com/strapi/design-system/commit/663daf7727b8b9f51ddc25ba44eb33bae9ae634a) Thanks [@butcherZ](https://github.com/butcherZ)! - add a11y add-on for storybook

- [#1744](https://github.com/strapi/design-system/pull/1744) [`a5c4031`](https://github.com/strapi/design-system/commit/a5c403128c42834dbfa28292557d5b586fc81864) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat: add motion properties to theme as well as transitions

- [#1905](https://github.com/strapi/design-system/pull/1905) [`15c87c5`](https://github.com/strapi/design-system/commit/15c87c593ee8fe7edd71e7be6024487ce9668db0) Thanks [@simotae14](https://github.com/simotae14)! - feat: add creatable option set to visible

- [#1907](https://github.com/strapi/design-system/pull/1907) [`39fc51d`](https://github.com/strapi/design-system/commit/39fc51d79496bd26da8c8f0f7ccee1d88a6a1c65) Thanks [@simotae14](https://github.com/simotae14)! - fix: combobox creatable visible close when clicked

- [#1918](https://github.com/strapi/design-system/pull/1918) [`4a9b3e5`](https://github.com/strapi/design-system/commit/4a9b3e506d1b7a9f21268fe85293250331745b45) Thanks [@simotae14](https://github.com/simotae14)! - chore: enable the ds pre-release gh action

- [#1735](https://github.com/strapi/design-system/pull/1735) [`de40090`](https://github.com/strapi/design-system/commit/de400909c70e74897b49068dfdc53d7b938d8a2e) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat: reimplement size prop

- [#1957](https://github.com/strapi/design-system/pull/1957) [`c40cac6`](https://github.com/strapi/design-system/commit/c40cac6fb033342ca6419b22a9ed9a23c5ea4ac9) Thanks [@Adzouz](https://github.com/Adzouz)! - fix(design-system): improve responsiveness of Dialog and Modal

- [#1913](https://github.com/strapi/design-system/pull/1913) [`187d18a`](https://github.com/strapi/design-system/commit/187d18ac29df1f560bbe1ec89d4efa04d161f404) Thanks [@simotae14](https://github.com/simotae14)! - fix: solve the cropped box shadow in input elements when focused

- [#1748](https://github.com/strapi/design-system/pull/1748) [`61936d6`](https://github.com/strapi/design-system/commit/61936d63f6b7eb390b351138c48572442d5b1e4c) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - chore: standardise forwardRefs across components

- [#1822](https://github.com/strapi/design-system/pull/1822) [`3d7125f`](https://github.com/strapi/design-system/commit/3d7125fe5f2c6cd8fe7e3e8c56b770b85ef63851) Thanks [@mukulpadwal](https://github.com/mukulpadwal)! - Added XS size variant to IconButton component for smaller button options.

- [#1794](https://github.com/strapi/design-system/pull/1794) [`8bd760b`](https://github.com/strapi/design-system/commit/8bd760b3ad7c06e0da5f2dccd60762f1c1cf2ef3) Thanks [@jhoward1994](https://github.com/jhoward1994)! - pass props to icons in accordion triggers

- [#1850](https://github.com/strapi/design-system/pull/1850) [`1d5c646`](https://github.com/strapi/design-system/commit/1d5c646918c707626773751ff80460249d55f0bb) Thanks [@markkaylor](https://github.com/markkaylor)! - add start and end icons to MenuItem

- [#1911](https://github.com/strapi/design-system/pull/1911) [`9600413`](https://github.com/strapi/design-system/commit/9600413b6afc7bd828cc2f94721872a5d7985f80) Thanks [@simotae14](https://github.com/simotae14)! - feat: add disabled mode to the combobox create item option

- [#1937](https://github.com/strapi/design-system/pull/1937) [`430a40f`](https://github.com/strapi/design-system/commit/430a40fffdaab249b623126c01bf5166097931ba) Thanks [@simotae14](https://github.com/simotae14)! - fix: modify the creatable ui to reflect the desired style

- [#1950](https://github.com/strapi/design-system/pull/1950) [`7d49b5f`](https://github.com/strapi/design-system/commit/7d49b5f814cc0c82ba0a09d07e2b07e5da464f73) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: dark mode switch in stories and colors page

- [#1965](https://github.com/strapi/design-system/pull/1965) [`48566b3`](https://github.com/strapi/design-system/commit/48566b3190160679c79db907fff1c312975d14e2) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix: link color (icon + text) in simple menu

- [#1744](https://github.com/strapi/design-system/pull/1744) [`7e1c4b0`](https://github.com/strapi/design-system/commit/7e1c4b0a695045bcc8df59c23a5d93ff86b6af91) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat(multiselect): add size prop

- [#1941](https://github.com/strapi/design-system/pull/1941) [`bf30a2b`](https://github.com/strapi/design-system/commit/bf30a2bc6e1a1a828180b255966d05a427207efd) Thanks [@markkaylor](https://github.com/markkaylor)! - export popover arrow

### Patch Changes

- [#1758](https://github.com/strapi/design-system/pull/1758) [`4b0cf89`](https://github.com/strapi/design-system/commit/4b0cf89292b2b3e52c68967f5121aae93707057b) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - simple menu with icon should work now as expected

- [#1932](https://github.com/strapi/design-system/pull/1932) [`42269cf`](https://github.com/strapi/design-system/commit/42269cf8cee58263f7c5f1b2fc27f386b58158a1) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: glitch of height on inputs caused by wrong padding on IconButton

- [#1846](https://github.com/strapi/design-system/pull/1846) [`a511ac5`](https://github.com/strapi/design-system/commit/a511ac5ff8fb34cd81903aecbacd032442121909) Thanks [@remidej](https://github.com/remidej)! - feat: add menu separator component

- [#1780](https://github.com/strapi/design-system/pull/1780) [`4e0baaf`](https://github.com/strapi/design-system/commit/4e0baaf6f5c4cda412260f39145451c33ae596e1) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix various size issues

- [#1760](https://github.com/strapi/design-system/pull/1760) [`6972656`](https://github.com/strapi/design-system/commit/6972656070c585fbc03e4faab29e000271ea51a1) Thanks [@simotae14](https://github.com/simotae14)! - fix aria-disabled css rule on menu item

- [#1801](https://github.com/strapi/design-system/pull/1801) [`bcc2862`](https://github.com/strapi/design-system/commit/bcc2862e3d966394c2d94fbabb3901fb307496d8) Thanks [@remidej](https://github.com/remidej)! - add xs size to status component

- [#1774](https://github.com/strapi/design-system/pull/1774) [`ee58ac1`](https://github.com/strapi/design-system/commit/ee58ac15e4708a11886d216ba8b4a940c96bc646) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: accordian styles

- [#1770](https://github.com/strapi/design-system/pull/1770) [`49bf5c1`](https://github.com/strapi/design-system/commit/49bf5c1192f28c75416dd9669c7bf2c747fb60a0) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: multiple ui style fixes

- [#1880](https://github.com/strapi/design-system/pull/1880) [`6e78ead`](https://github.com/strapi/design-system/commit/6e78eade7056531605c9afb11217ea6fa8deaeac) Thanks [@lucasboilly](https://github.com/lucasboilly)! - fix: scrollbar ui

- [#1738](https://github.com/strapi/design-system/pull/1738) [`8a87483`](https://github.com/strapi/design-system/commit/8a87483c72022298ddc29ca47f26804039d0b1c5) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix(IconButton): sizing was wrong compared to other buttons

- [#1744](https://github.com/strapi/design-system/pull/1744) [`01ff7ca`](https://github.com/strapi/design-system/commit/01ff7ca11ad6cc6b7e35b7c336705aee66ab4a0a) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix(design-system): edit Divider accessibility design

- [#1771](https://github.com/strapi/design-system/pull/1771) [`d230d45`](https://github.com/strapi/design-system/commit/d230d450f8a030a52302ee077cc6d67508e7cfd2) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: animations fixed as per requirement

- [#1885](https://github.com/strapi/design-system/pull/1885) [`a67838b`](https://github.com/strapi/design-system/commit/a67838b1f350af458212bb30e7c2ea838d2cf351) Thanks [@ankit7201](https://github.com/ankit7201)! - Fixed accordion title overflow issue

- [#1878](https://github.com/strapi/design-system/pull/1878) [`373138b`](https://github.com/strapi/design-system/commit/373138bd4e38c68caa687c4032d9605c4a3498bc) Thanks [@lucasboilly](https://github.com/lucasboilly)! - feat: use xs iconbutton for combobox, datepicker and searchbar

- [#1750](https://github.com/strapi/design-system/pull/1750) [`d89c9c3`](https://github.com/strapi/design-system/commit/d89c9c3674a8d1f7b12f77a96be22495557e8971) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - Fixed: Link doesn't show the hover color

- [#1877](https://github.com/strapi/design-system/pull/1877) [`a356b03`](https://github.com/strapi/design-system/commit/a356b03eb083d38a3d3f7112a1416c7b141a5be5) Thanks [@lucasboilly](https://github.com/lucasboilly)! - fix: remove selected item background

- [#1922](https://github.com/strapi/design-system/pull/1922) [`a42d42c`](https://github.com/strapi/design-system/commit/a42d42c100db3d692d564ea7eca82dcaaa58410c) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: min-width of DatePicker and TimePicker

- [#1927](https://github.com/strapi/design-system/pull/1927) [`eafb1e3`](https://github.com/strapi/design-system/commit/eafb1e3f485019d5f934157c3059647150da4555) Thanks [@lucasboilly](https://github.com/lucasboilly)! - fix: multi-select items style and clear button

- [#1829](https://github.com/strapi/design-system/pull/1829) [`a63bb74`](https://github.com/strapi/design-system/commit/a63bb74214de8ef5d58dae85bb05e0ebd64a6ee8) Thanks [@markkaylor](https://github.com/markkaylor)! - add disabled prop to menu trigger not applied through asChild

- [#1923](https://github.com/strapi/design-system/pull/1923) [`20fb5ea`](https://github.com/strapi/design-system/commit/20fb5ea8a7c5c8e5c34e44ae0355e49d96d82873) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: variant danger and icon color in menu item

- [#1744](https://github.com/strapi/design-system/pull/1744) [`f785c2c`](https://github.com/strapi/design-system/commit/f785c2ca80b05c5df405aac1ebd767b2c59d4c53) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: set dev dependencies correctly to avoid styled-components being bundled

- [#1769](https://github.com/strapi/design-system/pull/1769) [`0928a5d`](https://github.com/strapi/design-system/commit/0928a5de1eb12e059df3f6e8b735d751b5237a58) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: field input padding updated to show correct highlight in autocomplete

- [#1833](https://github.com/strapi/design-system/pull/1833) [`ba28ea1`](https://github.com/strapi/design-system/commit/ba28ea1190f9aea82fceb64d40f08a05642b54fa) Thanks [@ShatilKhan](https://github.com/ShatilKhan)! - cleaner search bar

- [#1769](https://github.com/strapi/design-system/pull/1769) [`0928a5d`](https://github.com/strapi/design-system/commit/0928a5de1eb12e059df3f6e8b735d751b5237a58) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: ghost button active style border removed

- [#1709](https://github.com/strapi/design-system/pull/1709) [`2f198e9`](https://github.com/strapi/design-system/commit/2f198e9007b6dc166398441f33f9b05e975f0e0e) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix(design-system): codemirror packages that aren't in package.json are declared as external

- [#1759](https://github.com/strapi/design-system/pull/1759) [`2ee82d3`](https://github.com/strapi/design-system/commit/2ee82d34ab68e1a788e8eb636b12f414ff4b68ca) Thanks [@simotae14](https://github.com/simotae14)! - change modal content height and max height

- [#1955](https://github.com/strapi/design-system/pull/1955) [`157f2f1`](https://github.com/strapi/design-system/commit/157f2f1b046df93b8f02102be1831510039554f8) Thanks [@Adzouz](https://github.com/Adzouz)! - fix(design-system): module declaration fixes local linking

- [#1845](https://github.com/strapi/design-system/pull/1845) [`ef9cd18`](https://github.com/strapi/design-system/commit/ef9cd1806a9bcba5762caa14b4cbafa7309d23aa) Thanks [@remidej](https://github.com/remidej)! - feat: add onCloseAutoFocus to Menu.Content

- [#1744](https://github.com/strapi/design-system/pull/1744) [`063e574`](https://github.com/strapi/design-system/commit/063e5742a6f652b7be49a64bd531d692d8d3983f) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix(accordion): variant should apply to header not all accordions

- [#1764](https://github.com/strapi/design-system/pull/1764) [`69b23b7`](https://github.com/strapi/design-system/commit/69b23b742442ea4123c4d771ffb865cd4369fefc) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: badge to allow possible values for background and text color

- [#1765](https://github.com/strapi/design-system/pull/1765) [`ae052a2`](https://github.com/strapi/design-system/commit/ae052a278ce281819a31450fe2e756422cdf7e19) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: link hover color apply to its label and not to children

- [#1744](https://github.com/strapi/design-system/pull/1744) [`cb0147b`](https://github.com/strapi/design-system/commit/cb0147bc319d8bff9f5b76fdc046856d2c91c5f1) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: use px for media queries as font-size won't affect media queries

- [#1840](https://github.com/strapi/design-system/pull/1840) [`cbf07ea`](https://github.com/strapi/design-system/commit/cbf07ea0c927e9067ed037c1705068199ba81256) Thanks [@dzakki](https://github.com/dzakki)! - sync view source to the correct path

- [#1847](https://github.com/strapi/design-system/pull/1847) [`e25a380`](https://github.com/strapi/design-system/commit/e25a3804d3d3e836d8fd79c09cb7e4e0768bb202) Thanks [@remidej](https://github.com/remidej)! - fix: pass menu separator ref

- [#1821](https://github.com/strapi/design-system/pull/1821) [`0693ce9`](https://github.com/strapi/design-system/commit/0693ce92f711bbff280dcd21d952bdc8a423892c) Thanks [@PlanckConst](https://github.com/PlanckConst)! - fix: Checkbox Item Not Centered

- [#1699](https://github.com/strapi/design-system/pull/1699) [`9fdfdde`](https://github.com/strapi/design-system/commit/9fdfdde1fac070ca4c5db200a2aa4643e1782ae8) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: main nav icon size was set to 1rem it should be 1.6rem

- [#1761](https://github.com/strapi/design-system/pull/1761) [`60dd5ee`](https://github.com/strapi/design-system/commit/60dd5ee4c91767c7f667508b09e30b56b25ffc17) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: icon button default size updated to small

- [#1879](https://github.com/strapi/design-system/pull/1879) [`4e7d782`](https://github.com/strapi/design-system/commit/4e7d7824cae615aa06042fc1e826cbb5f210f0ac) Thanks [@lucasboilly](https://github.com/lucasboilly)! - fix: add scrollbar to combobox

- [#1844](https://github.com/strapi/design-system/pull/1844) [`1b5a2d0`](https://github.com/strapi/design-system/commit/1b5a2d078c20abd63ea531a348fa9df71b1593b9) Thanks [@jorrit](https://github.com/jorrit)! - Fix inflated package size because direct dependencies not listed in package.json

- [#1933](https://github.com/strapi/design-system/pull/1933) [`cc6c2db`](https://github.com/strapi/design-system/commit/cc6c2dbe43a896d1d612b4cc5968638d66a9c0ee) Thanks [@spruce](https://github.com/spruce)! - fix: allow vertically resizing Textarea

- [#1753](https://github.com/strapi/design-system/pull/1753) [`9df216b`](https://github.com/strapi/design-system/commit/9df216bc0bb5cec70bffe83f52472cbc381005ca) Thanks [@simotae14](https://github.com/simotae14)! - fixed Modal Content scroll issues

- [#1752](https://github.com/strapi/design-system/pull/1752) [`90da62e`](https://github.com/strapi/design-system/commit/90da62e00b1ffd3b00fc37291820d243c76bdab9) Thanks [@remidej](https://github.com/remidej)! - fixed SubNavHeader not applying space between label and search icon

- [#1754](https://github.com/strapi/design-system/pull/1754) [`2c9c4ea`](https://github.com/strapi/design-system/commit/2c9c4ea0727bbaed69152a26935f95f08cf4f915) Thanks [@jhoward1994](https://github.com/jhoward1994)! - change github action to use default github secret

- [#1766](https://github.com/strapi/design-system/pull/1766) [`d62d58b`](https://github.com/strapi/design-system/commit/d62d58b8199afbd0e2f66fd77c09ffd8a41d2222) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: removed static placeholder from subnavheader

- [#1784](https://github.com/strapi/design-system/pull/1784) [`6f405fa`](https://github.com/strapi/design-system/commit/6f405fac3232ceac8b0a89bdce3bc3a8fdd52e86) Thanks [@remidej](https://github.com/remidej)! - fix carousel input icons

- [#1769](https://github.com/strapi/design-system/pull/1769) [`0928a5d`](https://github.com/strapi/design-system/commit/0928a5de1eb12e059df3f6e8b735d751b5237a58) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: popover default border radius added

- [#1793](https://github.com/strapi/design-system/pull/1793) [`fae2bf8`](https://github.com/strapi/design-system/commit/fae2bf8fa1569c97a1e6cdabcfc11e3013b1e734) Thanks [@Sam-Phillemon9493](https://github.com/Sam-Phillemon9493)! - patch for hovering effect

- [#1921](https://github.com/strapi/design-system/pull/1921) [`d7c9c41`](https://github.com/strapi/design-system/commit/d7c9c417e496645803c4bfac99108ac7beaa4e1c) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: wrong color of placeholders

- [#1749](https://github.com/strapi/design-system/pull/1749) [`c7c5ad6`](https://github.com/strapi/design-system/commit/c7c5ad6c1e98dbd7b442d977420818f52661e117) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: add click action on tag icon instead of on tag itself

- [#1786](https://github.com/strapi/design-system/pull/1786) [`dc49935`](https://github.com/strapi/design-system/commit/dc4993576fad6c739c5fc0c912c204a7eeff3caf) Thanks [@Feranchz](https://github.com/Feranchz)! - fix select bugs with startIcon

- [#1920](https://github.com/strapi/design-system/pull/1920) [`7c70603`](https://github.com/strapi/design-system/commit/7c7060340bd74fe973f609ab3a25b1898a091841) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: improve responsive of the DateTimePicker

- [#1834](https://github.com/strapi/design-system/pull/1834) [`bf538d1`](https://github.com/strapi/design-system/commit/bf538d1bb5ea599b49ec8b54595f16cea19c3ac1) Thanks [@mazzucchelli](https://github.com/mazzucchelli)! - Prevent tooltip from rendering when the label property is not passed

- [#1889](https://github.com/strapi/design-system/pull/1889) [`44004d6`](https://github.com/strapi/design-system/commit/44004d6150cf6318f170ff1c24f1963a58ea103f) Thanks [@Marc-Roig](https://github.com/Marc-Roig)! - fix: menu z-index

- [#1856](https://github.com/strapi/design-system/pull/1856) [`10f026c`](https://github.com/strapi/design-system/commit/10f026c56bc3f23973e0b029c9dca03ae7b8e07e) Thanks [@hansemannn](https://github.com/hansemannn)! - fix: add missing scrollbar to select elements

- [#1930](https://github.com/strapi/design-system/pull/1930) [`21676c1`](https://github.com/strapi/design-system/commit/21676c182d2c6312986ef87f8909cb971ef06329) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: wrapping content of dialog in overlay to restore pointer-events

- [#1744](https://github.com/strapi/design-system/pull/1744) [`6040949`](https://github.com/strapi/design-system/commit/6040949240cd68368c39aa0469c047d03541d00b) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix(design-system): time-picker icon was too small

- [#1744](https://github.com/strapi/design-system/pull/1744) [`7e1c4b0`](https://github.com/strapi/design-system/commit/7e1c4b0a695045bcc8df59c23a5d93ff86b6af91) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix(link): isExternal should be false by default

- [#1775](https://github.com/strapi/design-system/pull/1775) [`9babd08`](https://github.com/strapi/design-system/commit/9babd08603970b3455ca1c6f66e229bf95012c86) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: responsive breakpoint for large screens updated to 1080px as per design

- [#1917](https://github.com/strapi/design-system/pull/1917) [`d74f4c3`](https://github.com/strapi/design-system/commit/d74f4c3f155f983e464f94f0993e8749b9d0c220) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: modal issues (scrolling and combobox)

- [#1928](https://github.com/strapi/design-system/pull/1928) [`a3535e7`](https://github.com/strapi/design-system/commit/a3535e7655c7e9f53099f82d2efef4a745ac53c3) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: disabled checked checkboxes border

- Updated dependencies [[`f2ad83e`](https://github.com/strapi/design-system/commit/f2ad83ec069cf2a279b1cfd0852f7a56fc5b608a), [`23b4a59`](https://github.com/strapi/design-system/commit/23b4a59bb993d2b8e7c37b118bd6daf57ddbd00c), [`1b1c5d5`](https://github.com/strapi/design-system/commit/1b1c5d57c3253d734408fec60a4ed65161fca7ec), [`49bf5c1`](https://github.com/strapi/design-system/commit/49bf5c1192f28c75416dd9669c7bf2c747fb60a0), [`8d8ccba`](https://github.com/strapi/design-system/commit/8d8ccba4ab4313201b6f9b62bd72fd0bf8f84a9f), [`f785c2c`](https://github.com/strapi/design-system/commit/f785c2ca80b05c5df405aac1ebd767b2c59d4c53), [`7767141`](https://github.com/strapi/design-system/commit/7767141e2a7e16480c114147b161d060bd3fb7de), [`8018392`](https://github.com/strapi/design-system/commit/801839286f323c52d9551c66f0b8ef6781240754), [`fd58c67`](https://github.com/strapi/design-system/commit/fd58c67c53dd718bb85cddf643093cc4d16a96cb), [`15c87c5`](https://github.com/strapi/design-system/commit/15c87c593ee8fe7edd71e7be6024487ce9668db0), [`39fc51d`](https://github.com/strapi/design-system/commit/39fc51d79496bd26da8c8f0f7ccee1d88a6a1c65), [`4a9b3e5`](https://github.com/strapi/design-system/commit/4a9b3e506d1b7a9f21268fe85293250331745b45), [`1b5a2d0`](https://github.com/strapi/design-system/commit/1b5a2d078c20abd63ea531a348fa9df71b1593b9), [`2c9c4ea`](https://github.com/strapi/design-system/commit/2c9c4ea0727bbaed69152a26935f95f08cf4f915), [`ac908a2`](https://github.com/strapi/design-system/commit/ac908a2437760c0a79a55b558ac5835b02cf7078), [`e73b1d5`](https://github.com/strapi/design-system/commit/e73b1d56900f42ea4572fd2d9fc85fdb856e63c7), [`fd5e74b`](https://github.com/strapi/design-system/commit/fd5e74b5f449975833e2eb3271fd271b1cddee88), [`f949efb`](https://github.com/strapi/design-system/commit/f949efbb70d5c4f7d30fb53564c47a79dce20357)]:
  - @strapi/ui-primitives@2.0.0

## 2.0.0-rc.30

### Minor Changes

- [#1957](https://github.com/strapi/design-system/pull/1957) [`c40cac6`](https://github.com/strapi/design-system/commit/c40cac6fb033342ca6419b22a9ed9a23c5ea4ac9) Thanks [@Adzouz](https://github.com/Adzouz)! - fix(design-system): improve responsiveness of Dialog and Modal

- [#1950](https://github.com/strapi/design-system/pull/1950) [`7d49b5f`](https://github.com/strapi/design-system/commit/7d49b5f814cc0c82ba0a09d07e2b07e5da464f73) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: dark mode switch in stories and colors page

### Patch Changes

- [#1955](https://github.com/strapi/design-system/pull/1955) [`157f2f1`](https://github.com/strapi/design-system/commit/157f2f1b046df93b8f02102be1831510039554f8) Thanks [@Adzouz](https://github.com/Adzouz)! - fix(design-system): module declaration fixes local linking

- [#1933](https://github.com/strapi/design-system/pull/1933) [`cc6c2db`](https://github.com/strapi/design-system/commit/cc6c2dbe43a896d1d612b4cc5968638d66a9c0ee) Thanks [@spruce](https://github.com/spruce)! - fix: allow vertically resizing Textarea

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.30

## 2.0.0-rc.29

### Patch Changes

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.29

## 2.0.0-rc.28

### Minor Changes

- [#1941](https://github.com/strapi/design-system/pull/1941) [`bf30a2b`](https://github.com/strapi/design-system/commit/bf30a2bc6e1a1a828180b255966d05a427207efd) Thanks [@markkaylor](https://github.com/markkaylor)! - export popover arrow

### Patch Changes

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.28

## 2.0.0-rc.27

### Minor Changes

- [#1939](https://github.com/strapi/design-system/pull/1939) [`ff20b38`](https://github.com/strapi/design-system/commit/ff20b389134976140b404d1266d474d0d523d283) Thanks [@markkaylor](https://github.com/markkaylor)! - export Popover.Anchor

- [#1937](https://github.com/strapi/design-system/pull/1937) [`430a40f`](https://github.com/strapi/design-system/commit/430a40fffdaab249b623126c01bf5166097931ba) Thanks [@simotae14](https://github.com/simotae14)! - fix: modify the creatable ui to reflect the desired style

### Patch Changes

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.27

## 2.0.0-rc.26

### Patch Changes

- [#1932](https://github.com/strapi/design-system/pull/1932) [`42269cf`](https://github.com/strapi/design-system/commit/42269cf8cee58263f7c5f1b2fc27f386b58158a1) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: glitch of height on inputs caused by wrong padding on IconButton

- [#1927](https://github.com/strapi/design-system/pull/1927) [`eafb1e3`](https://github.com/strapi/design-system/commit/eafb1e3f485019d5f934157c3059647150da4555) Thanks [@lucasboilly](https://github.com/lucasboilly)! - fix: multi-select items style and clear button

- [#1923](https://github.com/strapi/design-system/pull/1923) [`20fb5ea`](https://github.com/strapi/design-system/commit/20fb5ea8a7c5c8e5c34e44ae0355e49d96d82873) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: variant danger and icon color in menu item

- [#1930](https://github.com/strapi/design-system/pull/1930) [`21676c1`](https://github.com/strapi/design-system/commit/21676c182d2c6312986ef87f8909cb971ef06329) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: wrapping content of dialog in overlay to restore pointer-events

- [#1928](https://github.com/strapi/design-system/pull/1928) [`a3535e7`](https://github.com/strapi/design-system/commit/a3535e7655c7e9f53099f82d2efef4a745ac53c3) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: disabled checked checkboxes border

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.26

## 2.0.0-rc.25

### Minor Changes

- [#1918](https://github.com/strapi/design-system/pull/1918) [`4a9b3e5`](https://github.com/strapi/design-system/commit/4a9b3e506d1b7a9f21268fe85293250331745b45) Thanks [@simotae14](https://github.com/simotae14)! - chore: enable the ds pre-release gh action

### Patch Changes

- [#1922](https://github.com/strapi/design-system/pull/1922) [`a42d42c`](https://github.com/strapi/design-system/commit/a42d42c100db3d692d564ea7eca82dcaaa58410c) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: min-width of DatePicker and TimePicker

- [#1921](https://github.com/strapi/design-system/pull/1921) [`d7c9c41`](https://github.com/strapi/design-system/commit/d7c9c417e496645803c4bfac99108ac7beaa4e1c) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: wrong color of placeholders

- [#1920](https://github.com/strapi/design-system/pull/1920) [`7c70603`](https://github.com/strapi/design-system/commit/7c7060340bd74fe973f609ab3a25b1898a091841) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: improve responsive of the DateTimePicker

- [#1917](https://github.com/strapi/design-system/pull/1917) [`d74f4c3`](https://github.com/strapi/design-system/commit/d74f4c3f155f983e464f94f0993e8749b9d0c220) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: modal issues (scrolling and combobox)

- Updated dependencies [[`4a9b3e5`](https://github.com/strapi/design-system/commit/4a9b3e506d1b7a9f21268fe85293250331745b45)]:
  - @strapi/ui-primitives@2.0.0-rc.25

## 2.0.0-rc.24

### Minor Changes

- [#1910](https://github.com/strapi/design-system/pull/1910) [`2ad3e90`](https://github.com/strapi/design-system/commit/2ad3e90510e1335f011f59e0a6aeda4f4757ef00) Thanks [@simotae14](https://github.com/simotae14)! - fix: combobox creatable button background on hover

- [#1912](https://github.com/strapi/design-system/pull/1912) [`604ef36`](https://github.com/strapi/design-system/commit/604ef36f1814e61dbc5e442d5cc5645b890a4e2a) Thanks [@simotae14](https://github.com/simotae14)! - fix: carousel slide display when selected

- [#1913](https://github.com/strapi/design-system/pull/1913) [`187d18a`](https://github.com/strapi/design-system/commit/187d18ac29df1f560bbe1ec89d4efa04d161f404) Thanks [@simotae14](https://github.com/simotae14)! - fix: solve the cropped box shadow in input elements when focused

- [#1911](https://github.com/strapi/design-system/pull/1911) [`9600413`](https://github.com/strapi/design-system/commit/9600413b6afc7bd828cc2f94721872a5d7985f80) Thanks [@simotae14](https://github.com/simotae14)! - feat: add disabled mode to the combobox create item option

### Patch Changes

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.24

## 2.0.0-rc.23

### Minor Changes

- [#1907](https://github.com/strapi/design-system/pull/1907) [`39fc51d`](https://github.com/strapi/design-system/commit/39fc51d79496bd26da8c8f0f7ccee1d88a6a1c65) Thanks [@simotae14](https://github.com/simotae14)! - fix: combobox creatable visible close when clicked

### Patch Changes

- Updated dependencies [[`39fc51d`](https://github.com/strapi/design-system/commit/39fc51d79496bd26da8c8f0f7ccee1d88a6a1c65)]:
  - @strapi/ui-primitives@2.0.0-rc.23

## 2.0.0-rc.22

### Major Changes

- [#1898](https://github.com/strapi/design-system/pull/1898) [`8d8ccba`](https://github.com/strapi/design-system/commit/8d8ccba4ab4313201b6f9b62bd72fd0bf8f84a9f) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - TimePicker input pattern

- [#1896](https://github.com/strapi/design-system/pull/1896) [`fd58c67`](https://github.com/strapi/design-system/commit/fd58c67c53dd718bb85cddf643093cc4d16a96cb) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - modal animation fix

- [#1897](https://github.com/strapi/design-system/pull/1897) [`e73b1d5`](https://github.com/strapi/design-system/commit/e73b1d56900f42ea4572fd2d9fc85fdb856e63c7) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - update cursor on disabled inputs

### Minor Changes

- [#1905](https://github.com/strapi/design-system/pull/1905) [`15c87c5`](https://github.com/strapi/design-system/commit/15c87c593ee8fe7edd71e7be6024487ce9668db0) Thanks [@simotae14](https://github.com/simotae14)! - feat: add creatable option set to visible

### Patch Changes

- Updated dependencies [[`8d8ccba`](https://github.com/strapi/design-system/commit/8d8ccba4ab4313201b6f9b62bd72fd0bf8f84a9f), [`fd58c67`](https://github.com/strapi/design-system/commit/fd58c67c53dd718bb85cddf643093cc4d16a96cb), [`15c87c5`](https://github.com/strapi/design-system/commit/15c87c593ee8fe7edd71e7be6024487ce9668db0), [`e73b1d5`](https://github.com/strapi/design-system/commit/e73b1d56900f42ea4572fd2d9fc85fdb856e63c7)]:
  - @strapi/ui-primitives@2.0.0-rc.22

## 2.0.0-rc.21

### Major Changes

- [#1894](https://github.com/strapi/design-system/pull/1894) [`23b4a59`](https://github.com/strapi/design-system/commit/23b4a59bb993d2b8e7c37b118bd6daf57ddbd00c) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar clear button type

### Patch Changes

- Updated dependencies [[`23b4a59`](https://github.com/strapi/design-system/commit/23b4a59bb993d2b8e7c37b118bd6daf57ddbd00c)]:
  - @strapi/ui-primitives@2.0.0-rc.21

## 2.0.0-rc.20

### Major Changes

- [#1892](https://github.com/strapi/design-system/pull/1892) [`7767141`](https://github.com/strapi/design-system/commit/7767141e2a7e16480c114147b161d060bd3fb7de) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar component

### Patch Changes

- Updated dependencies [[`7767141`](https://github.com/strapi/design-system/commit/7767141e2a7e16480c114147b161d060bd3fb7de)]:
  - @strapi/ui-primitives@2.0.0-rc.20

## 2.0.0-rc.19

### Patch Changes

- [#1880](https://github.com/strapi/design-system/pull/1880) [`6e78ead`](https://github.com/strapi/design-system/commit/6e78eade7056531605c9afb11217ea6fa8deaeac) Thanks [@lucasboilly](https://github.com/lucasboilly)! - fix: scrollbar ui

- [#1885](https://github.com/strapi/design-system/pull/1885) [`a67838b`](https://github.com/strapi/design-system/commit/a67838b1f350af458212bb30e7c2ea838d2cf351) Thanks [@ankit7201](https://github.com/ankit7201)! - Fixed accordion title overflow issue

- [#1878](https://github.com/strapi/design-system/pull/1878) [`373138b`](https://github.com/strapi/design-system/commit/373138bd4e38c68caa687c4032d9605c4a3498bc) Thanks [@lucasboilly](https://github.com/lucasboilly)! - feat: use xs iconbutton for combobox, datepicker and searchbar

- [#1877](https://github.com/strapi/design-system/pull/1877) [`a356b03`](https://github.com/strapi/design-system/commit/a356b03eb083d38a3d3f7112a1416c7b141a5be5) Thanks [@lucasboilly](https://github.com/lucasboilly)! - fix: remove selected item background

- [#1879](https://github.com/strapi/design-system/pull/1879) [`4e7d782`](https://github.com/strapi/design-system/commit/4e7d7824cae615aa06042fc1e826cbb5f210f0ac) Thanks [@lucasboilly](https://github.com/lucasboilly)! - fix: add scrollbar to combobox

- [#1889](https://github.com/strapi/design-system/pull/1889) [`44004d6`](https://github.com/strapi/design-system/commit/44004d6150cf6318f170ff1c24f1963a58ea103f) Thanks [@Marc-Roig](https://github.com/Marc-Roig)! - fix: menu z-index

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.19

## 2.0.0-rc.18

### Patch Changes

- [#1856](https://github.com/strapi/design-system/pull/1856) [`10f026c`](https://github.com/strapi/design-system/commit/10f026c56bc3f23973e0b029c9dca03ae7b8e07e) Thanks [@hansemannn](https://github.com/hansemannn)! - fix: add missing scrollbar to select elements

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.18

## 2.0.0-rc.17

### Major Changes

- [#1855](https://github.com/strapi/design-system/pull/1855) [`ac908a2`](https://github.com/strapi/design-system/commit/ac908a2437760c0a79a55b558ac5835b02cf7078) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Migration guide update

### Minor Changes

- [#1850](https://github.com/strapi/design-system/pull/1850) [`1d5c646`](https://github.com/strapi/design-system/commit/1d5c646918c707626773751ff80460249d55f0bb) Thanks [@markkaylor](https://github.com/markkaylor)! - add start and end icons to MenuItem

### Patch Changes

- Updated dependencies [[`ac908a2`](https://github.com/strapi/design-system/commit/ac908a2437760c0a79a55b558ac5835b02cf7078)]:
  - @strapi/ui-primitives@2.0.0-rc.17

## 2.0.0-rc.16

### Patch Changes

- [#1847](https://github.com/strapi/design-system/pull/1847) [`e25a380`](https://github.com/strapi/design-system/commit/e25a3804d3d3e836d8fd79c09cb7e4e0768bb202) Thanks [@remidej](https://github.com/remidej)! - fix: pass menu separator ref

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.16

## 2.0.0-rc.15

### Major Changes

- [#1835](https://github.com/strapi/design-system/pull/1835) [`fd5e74b`](https://github.com/strapi/design-system/commit/fd5e74b5f449975833e2eb3271fd271b1cddee88) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Bump ViteJS

### Minor Changes

- [#1822](https://github.com/strapi/design-system/pull/1822) [`3d7125f`](https://github.com/strapi/design-system/commit/3d7125fe5f2c6cd8fe7e3e8c56b770b85ef63851) Thanks [@mukulpadwal](https://github.com/mukulpadwal)! - Added XS size variant to IconButton component for smaller button options.

### Patch Changes

- [#1846](https://github.com/strapi/design-system/pull/1846) [`a511ac5`](https://github.com/strapi/design-system/commit/a511ac5ff8fb34cd81903aecbacd032442121909) Thanks [@remidej](https://github.com/remidej)! - feat: add menu separator component

- [#1833](https://github.com/strapi/design-system/pull/1833) [`ba28ea1`](https://github.com/strapi/design-system/commit/ba28ea1190f9aea82fceb64d40f08a05642b54fa) Thanks [@ShatilKhan](https://github.com/ShatilKhan)! - cleaner search bar

- [#1845](https://github.com/strapi/design-system/pull/1845) [`ef9cd18`](https://github.com/strapi/design-system/commit/ef9cd1806a9bcba5762caa14b4cbafa7309d23aa) Thanks [@remidej](https://github.com/remidej)! - feat: add onCloseAutoFocus to Menu.Content

- [#1840](https://github.com/strapi/design-system/pull/1840) [`cbf07ea`](https://github.com/strapi/design-system/commit/cbf07ea0c927e9067ed037c1705068199ba81256) Thanks [@dzakki](https://github.com/dzakki)! - sync view source to the correct path

- [#1821](https://github.com/strapi/design-system/pull/1821) [`0693ce9`](https://github.com/strapi/design-system/commit/0693ce92f711bbff280dcd21d952bdc8a423892c) Thanks [@PlanckConst](https://github.com/PlanckConst)! - fix: Checkbox Item Not Centered

  Added justify-content: center and align-items: center to Checkbox Indicator component

  Original:

  const CheckboxIndicator = styled(Checkbox.Indicator)`  width: 100%;
height: 100%;
cursor: pointer;`;

  Updated:

  const CheckboxIndicator = styled(Checkbox.Indicator)`

  - display: inline-flex;
  - pointer-events: auto !important;
    width: 100%;
    height: 100%;
    cursor: pointer;
  - justify-content: center;
  - align-items: center;
    `;

  Refactored inline styling and added it to checkbox indicator stype component

  Original:

  `<CheckboxIndicator style={{ display: 'inline-flex', pointerEvents: 'auto'}} forceMount>`

  Updated:

  `<CheckboxIndicator forceMount>`

- [#1844](https://github.com/strapi/design-system/pull/1844) [`1b5a2d0`](https://github.com/strapi/design-system/commit/1b5a2d078c20abd63ea531a348fa9df71b1593b9) Thanks [@jorrit](https://github.com/jorrit)! - Fix inflated package size because direct dependencies not listed in package.json

- [#1834](https://github.com/strapi/design-system/pull/1834) [`bf538d1`](https://github.com/strapi/design-system/commit/bf538d1bb5ea599b49ec8b54595f16cea19c3ac1) Thanks [@mazzucchelli](https://github.com/mazzucchelli)! - Prevent tooltip from rendering when the label property is not passed

- Updated dependencies [[`1b5a2d0`](https://github.com/strapi/design-system/commit/1b5a2d078c20abd63ea531a348fa9df71b1593b9), [`fd5e74b`](https://github.com/strapi/design-system/commit/fd5e74b5f449975833e2eb3271fd271b1cddee88)]:
  - @strapi/ui-primitives@2.0.0-rc.15

## 2.0.0-rc.14

### Minor Changes

- [#1826](https://github.com/strapi/design-system/pull/1826) [`0871c2c`](https://github.com/strapi/design-system/commit/0871c2c89259cd99f5f3198c476adc2a11d5ab32) Thanks [@mukulpadwal](https://github.com/mukulpadwal)! - Updated hover styles to apply correct color for text and SVG icons

### Patch Changes

- [#1829](https://github.com/strapi/design-system/pull/1829) [`a63bb74`](https://github.com/strapi/design-system/commit/a63bb74214de8ef5d58dae85bb05e0ebd64a6ee8) Thanks [@markkaylor](https://github.com/markkaylor)! - add disabled prop to menu trigger not applied through asChild

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.14

## 2.0.0-rc.13

### Minor Changes

- [#1812](https://github.com/strapi/design-system/pull/1812) [`663daf7`](https://github.com/strapi/design-system/commit/663daf7727b8b9f51ddc25ba44eb33bae9ae634a) Thanks [@butcherZ](https://github.com/butcherZ)! - add a11y add-on for storybook

### Patch Changes

- Updated dependencies [[`f2ad83e`](https://github.com/strapi/design-system/commit/f2ad83ec069cf2a279b1cfd0852f7a56fc5b608a)]:
  - @strapi/ui-primitives@2.0.0-rc.13

## 2.0.0-rc.12

### Minor Changes

- [#1794](https://github.com/strapi/design-system/pull/1794) [`8bd760b`](https://github.com/strapi/design-system/commit/8bd760b3ad7c06e0da5f2dccd60762f1c1cf2ef3) Thanks [@jhoward1994](https://github.com/jhoward1994)! - pass props to icons in accordion triggers

### Patch Changes

- [#1801](https://github.com/strapi/design-system/pull/1801) [`bcc2862`](https://github.com/strapi/design-system/commit/bcc2862e3d966394c2d94fbabb3901fb307496d8) Thanks [@remidej](https://github.com/remidej)! - add xs size to status component

- [#1793](https://github.com/strapi/design-system/pull/1793) [`fae2bf8`](https://github.com/strapi/design-system/commit/fae2bf8fa1569c97a1e6cdabcfc11e3013b1e734) Thanks [@Sam-Phillemon9493](https://github.com/Sam-Phillemon9493)! - patch for hovering effect

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.12

## 2.0.0-rc.11

### Patch Changes

- [#1774](https://github.com/strapi/design-system/pull/1774) [`ee58ac1`](https://github.com/strapi/design-system/commit/ee58ac15e4708a11886d216ba8b4a940c96bc646) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: accordian styles

- [#1784](https://github.com/strapi/design-system/pull/1784) [`6f405fa`](https://github.com/strapi/design-system/commit/6f405fac3232ceac8b0a89bdce3bc3a8fdd52e86) Thanks [@remidej](https://github.com/remidej)! - fix carousel input icons

- [#1786](https://github.com/strapi/design-system/pull/1786) [`dc49935`](https://github.com/strapi/design-system/commit/dc4993576fad6c739c5fc0c912c204a7eeff3caf) Thanks [@Feranchz](https://github.com/Feranchz)! - fix select bugs with startIcon

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.11

## 2.0.0-rc.10

### Patch Changes

- [#1780](https://github.com/strapi/design-system/pull/1780) [`4e0baaf`](https://github.com/strapi/design-system/commit/4e0baaf6f5c4cda412260f39145451c33ae596e1) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix various size issues

- [#1775](https://github.com/strapi/design-system/pull/1775) [`9babd08`](https://github.com/strapi/design-system/commit/9babd08603970b3455ca1c6f66e229bf95012c86) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: responsive breakpoint for large screens updated to 1080px as per design

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.10

## 2.0.0-rc.9

### Patch Changes

- [#1770](https://github.com/strapi/design-system/pull/1770) [`49bf5c1`](https://github.com/strapi/design-system/commit/49bf5c1192f28c75416dd9669c7bf2c747fb60a0) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: multiple ui style fixes

- [#1771](https://github.com/strapi/design-system/pull/1771) [`d230d45`](https://github.com/strapi/design-system/commit/d230d450f8a030a52302ee077cc6d67508e7cfd2) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: animations fixed as per requirement

- Updated dependencies [[`49bf5c1`](https://github.com/strapi/design-system/commit/49bf5c1192f28c75416dd9669c7bf2c747fb60a0), [`f949efb`](https://github.com/strapi/design-system/commit/f949efbb70d5c4f7d30fb53564c47a79dce20357)]:
  - @strapi/ui-primitives@2.0.0-rc.9

## 2.0.0-rc.8

### Major Changes

- [#1737](https://github.com/strapi/design-system/pull/1737) [`daae1f0`](https://github.com/strapi/design-system/commit/daae1f0b4da19febf0804783195c9e1c6245b82c) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - feat: responsive props are now supported in base Box component and removed existing media queries from theme

### Patch Changes

- [#1758](https://github.com/strapi/design-system/pull/1758) [`4b0cf89`](https://github.com/strapi/design-system/commit/4b0cf89292b2b3e52c68967f5121aae93707057b) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - simple menu with icon should work now as expected

- [#1760](https://github.com/strapi/design-system/pull/1760) [`6972656`](https://github.com/strapi/design-system/commit/6972656070c585fbc03e4faab29e000271ea51a1) Thanks [@simotae14](https://github.com/simotae14)! - fix aria-disabled css rule on menu item

- [#1769](https://github.com/strapi/design-system/pull/1769) [`0928a5d`](https://github.com/strapi/design-system/commit/0928a5de1eb12e059df3f6e8b735d751b5237a58) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: field input padding updated to show correct highlight in autocomplete

- [#1769](https://github.com/strapi/design-system/pull/1769) [`0928a5d`](https://github.com/strapi/design-system/commit/0928a5de1eb12e059df3f6e8b735d751b5237a58) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: ghost button active style border removed

- [#1759](https://github.com/strapi/design-system/pull/1759) [`2ee82d3`](https://github.com/strapi/design-system/commit/2ee82d34ab68e1a788e8eb636b12f414ff4b68ca) Thanks [@simotae14](https://github.com/simotae14)! - change modal content height and max height

- [#1764](https://github.com/strapi/design-system/pull/1764) [`69b23b7`](https://github.com/strapi/design-system/commit/69b23b742442ea4123c4d771ffb865cd4369fefc) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: badge to allow possible values for background and text color

- [#1765](https://github.com/strapi/design-system/pull/1765) [`ae052a2`](https://github.com/strapi/design-system/commit/ae052a278ce281819a31450fe2e756422cdf7e19) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: link hover color apply to its label and not to children

- [#1761](https://github.com/strapi/design-system/pull/1761) [`60dd5ee`](https://github.com/strapi/design-system/commit/60dd5ee4c91767c7f667508b09e30b56b25ffc17) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: icon button default size updated to small

- [#1754](https://github.com/strapi/design-system/pull/1754) [`2c9c4ea`](https://github.com/strapi/design-system/commit/2c9c4ea0727bbaed69152a26935f95f08cf4f915) Thanks [@jhoward1994](https://github.com/jhoward1994)! - change github action to use default github secret

- [#1766](https://github.com/strapi/design-system/pull/1766) [`d62d58b`](https://github.com/strapi/design-system/commit/d62d58b8199afbd0e2f66fd77c09ffd8a41d2222) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: removed static placeholder from subnavheader

- [#1769](https://github.com/strapi/design-system/pull/1769) [`0928a5d`](https://github.com/strapi/design-system/commit/0928a5de1eb12e059df3f6e8b735d751b5237a58) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: popover default border radius added

- Updated dependencies [[`2c9c4ea`](https://github.com/strapi/design-system/commit/2c9c4ea0727bbaed69152a26935f95f08cf4f915)]:
  - @strapi/ui-primitives@2.0.0-rc.8

## 2.0.0-rc.7

### Minor Changes

- [#1748](https://github.com/strapi/design-system/pull/1748) [`61936d6`](https://github.com/strapi/design-system/commit/61936d63f6b7eb390b351138c48572442d5b1e4c) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - chore: standardise forwardRefs across components

### Patch Changes

- [#1738](https://github.com/strapi/design-system/pull/1738) [`8a87483`](https://github.com/strapi/design-system/commit/8a87483c72022298ddc29ca47f26804039d0b1c5) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix(IconButton): sizing was wrong compared to other buttons

- [#1750](https://github.com/strapi/design-system/pull/1750) [`d89c9c3`](https://github.com/strapi/design-system/commit/d89c9c3674a8d1f7b12f77a96be22495557e8971) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - Fixed: Link doesn't show the hover color

- [#1753](https://github.com/strapi/design-system/pull/1753) [`9df216b`](https://github.com/strapi/design-system/commit/9df216bc0bb5cec70bffe83f52472cbc381005ca) Thanks [@simotae14](https://github.com/simotae14)! - fixed Modal Content scroll issues

- [#1752](https://github.com/strapi/design-system/pull/1752) [`90da62e`](https://github.com/strapi/design-system/commit/90da62e00b1ffd3b00fc37291820d243c76bdab9) Thanks [@remidej](https://github.com/remidej)! - fixed SubNavHeader not applying space between label and search icon

- [#1749](https://github.com/strapi/design-system/pull/1749) [`c7c5ad6`](https://github.com/strapi/design-system/commit/c7c5ad6c1e98dbd7b442d977420818f52661e117) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: add click action on tag icon instead of on tag itself

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-rc.7

## 2.0.0-beta.6

### Major Changes

- [#1734](https://github.com/strapi/design-system/pull/1734) [`9ec3c38`](https://github.com/strapi/design-system/commit/9ec3c383819631a84d2d7c4b8e01429273da1f7c) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore: refactor Switch to use radix primitive

- [#1732](https://github.com/strapi/design-system/pull/1732) [`4972ad1`](https://github.com/strapi/design-system/commit/4972ad1d00b8090043e355010966ae555816e0a8) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore: refactor ProgressBar to use radix primitive

### Minor Changes

- [#1735](https://github.com/strapi/design-system/pull/1735) [`de40090`](https://github.com/strapi/design-system/commit/de400909c70e74897b49068dfdc53d7b938d8a2e) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat: reimplement size prop

- [`7e1c4b0`](https://github.com/strapi/design-system/commit/7e1c4b0a695045bcc8df59c23a5d93ff86b6af91) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat(multiselect): add size prop

### Patch Changes

- [`7e1c4b0`](https://github.com/strapi/design-system/commit/7e1c4b0a695045bcc8df59c23a5d93ff86b6af91) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix(link): isExternal should be false by default

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-beta.6

## 2.0.0-beta.5

### Major Changes

- [#1725](https://github.com/strapi/design-system/pull/1725) [`a292dc3`](https://github.com/strapi/design-system/commit/a292dc33be01d4fc344bafa9542e5085841a546a) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore!: refactor Radio to use radix primitive

- [#1725](https://github.com/strapi/design-system/pull/1725) [`6040949`](https://github.com/strapi/design-system/commit/6040949240cd68368c39aa0469c047d03541d00b) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore!: refactor ModalLayout to Modal and use radix-ui primitives

- [#1727](https://github.com/strapi/design-system/pull/1727) [`490835e`](https://github.com/strapi/design-system/commit/490835ecd3b4a93ffbe4b6b4b8ea712e0635ff4f) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: refactor Dialog component to use radix primitive

- [#1725](https://github.com/strapi/design-system/pull/1725) [`5ff487b`](https://github.com/strapi/design-system/commit/5ff487b341896e146d550738fcdfc11aaff8694c) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore!: refactor Avatar component to use radix primitive

- [#1725](https://github.com/strapi/design-system/pull/1725) [`569133b`](https://github.com/strapi/design-system/commit/569133ba623ae1a96981e4e246c23fb88ccc79a1) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore!: refactor Checkbox to use radix primitive

- [#1725](https://github.com/strapi/design-system/pull/1725) [`6040949`](https://github.com/strapi/design-system/commit/6040949240cd68368c39aa0469c047d03541d00b) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore!: refactor Grid to be composite component

- [#1725](https://github.com/strapi/design-system/pull/1725) [`43d440e`](https://github.com/strapi/design-system/commit/43d440ebce50600ec21f2c3a897e4a440735c11a) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore!: refactor Tabs component to use radix primitive

- [#1725](https://github.com/strapi/design-system/pull/1725) [`a843b4c`](https://github.com/strapi/design-system/commit/a843b4cdbf7ed4537650b569524a27e64720c4a7) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore!: refactor Popover to use radix-ui primitive

### Minor Changes

- [#1727](https://github.com/strapi/design-system/pull/1727) [`490835e`](https://github.com/strapi/design-system/commit/490835ecd3b4a93ffbe4b6b4b8ea712e0635ff4f) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat: export useMeasure, useControllableState, useId & useIsomorphicLayoutEffect

- [#1725](https://github.com/strapi/design-system/pull/1725) [`f328dee`](https://github.com/strapi/design-system/commit/f328deec08c5dcdb83102dfdd5be2ed0e274c5dd) Thanks [@github-actions](https://github.com/apps/github-actions)! - feat: add ScrollArea component

- [#1725](https://github.com/strapi/design-system/pull/1725) [`a5c4031`](https://github.com/strapi/design-system/commit/a5c403128c42834dbfa28292557d5b586fc81864) Thanks [@github-actions](https://github.com/apps/github-actions)! - feat: add motion properties to theme as well as transitions

### Patch Changes

- [#1725](https://github.com/strapi/design-system/pull/1725) [`01ff7ca`](https://github.com/strapi/design-system/commit/01ff7ca11ad6cc6b7e35b7c336705aee66ab4a0a) Thanks [@github-actions](https://github.com/apps/github-actions)! - fix(design-system): edit Divider accessibility design

- [#1725](https://github.com/strapi/design-system/pull/1725) [`6040949`](https://github.com/strapi/design-system/commit/6040949240cd68368c39aa0469c047d03541d00b) Thanks [@github-actions](https://github.com/apps/github-actions)! - fix(design-system): time-picker icon was too small

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-beta.5

## 2.0.0-beta.4

### Major Changes

- [#1722](https://github.com/strapi/design-system/pull/1722) [`f28dda1`](https://github.com/strapi/design-system/commit/f28dda1517acfa57edc1a2bb47aabf2061b516e3) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: streamline IconButton API

  - remove `icon` prop
  - remove `ariaLabel` prop
  - add `withTooltip` prop (default false)

  `children` & `label` are now required props.

- [#1718](https://github.com/strapi/design-system/pull/1718) [`981d6d0`](https://github.com/strapi/design-system/commit/981d6d0e8a9d19491c425d7b0f22c7eece479279) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: remove size from inputs

  `size` was used to give our inputs a fixed size, this would not have worked with different writing directions or be very responsive. Instead, we use logical padding values.

- [#1718](https://github.com/strapi/design-system/pull/1718) [`981d6d0`](https://github.com/strapi/design-system/commit/981d6d0e8a9d19491c425d7b0f22c7eece479279) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: all XXSize & XXVariant types are now singular

  This is consistent across the codebase.

- [#1720](https://github.com/strapi/design-system/pull/1720) [`7c81e86`](https://github.com/strapi/design-system/commit/7c81e867117f5f3383f447ea477f70d10d3f6e89) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore!: remove ThemeProvider

  `ThemeProvider` has been removed and replaced with `DesignSystemProvider`.

- [#1720](https://github.com/strapi/design-system/pull/1720) [`8b7afb1`](https://github.com/strapi/design-system/commit/8b7afb14a06d552e9d414b4e5609dd466f14b3f8) Thanks [@github-actions](https://github.com/apps/github-actions)! - chore!: change z-indexes on theme from array to dictionary

  `z-indices` on the theme object were an array of length 4. We've since changed this to a dictionary to help engineers understand how to correctly apply these values. See the `Elevation` documentation for more information.

- [#1719](https://github.com/strapi/design-system/pull/1719) [`dd79369`](https://github.com/strapi/design-system/commit/dd7936901f6f8a16658bd70c415bd0cd0cb4d3b4) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: remove deprecated options & change selectedDate prop to be value on DatePicker

- [#1721](https://github.com/strapi/design-system/pull/1721) [`940110c`](https://github.com/strapi/design-system/commit/940110cdb918d420e322a784fa31cf5700d8c47d) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat!: refactor Accordion to use radix primitive

  The Accordion API has changed significently whilst retaining it's functionality, we recommend your review the documentation to understand the changes and how to migrate your code.

- [#1722](https://github.com/strapi/design-system/pull/1722) [`f28dda1`](https://github.com/strapi/design-system/commit/f28dda1517acfa57edc1a2bb47aabf2061b516e3) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat!: refactor Tooltip to use radix-ui

  The Tooltip API has changed significently whilst retaining it's functionality, we recommend your review the documentation to understand the changes and how to migrate your code.

### Patch Changes

- [#1720](https://github.com/strapi/design-system/pull/1720) [`063e574`](https://github.com/strapi/design-system/commit/063e5742a6f652b7be49a64bd531d692d8d3983f) Thanks [@github-actions](https://github.com/apps/github-actions)! - fix(accordion): variant should apply to header not all accordions

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-beta.4

## 2.0.0-beta.3

### Major Changes

- [#1693](https://github.com/strapi/design-system/pull/1693) [`ec2fc0c`](https://github.com/strapi/design-system/commit/ec2fc0c6c92c8bd0d67026676390b4317f3f49d9) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - enhancement!: removed field wrapper components from inputs to streamline and inputs stories are moved under `stories/inputs` folder.

- [#1693](https://github.com/strapi/design-system/pull/1693) [`ec2fc0c`](https://github.com/strapi/design-system/commit/ec2fc0c6c92c8bd0d67026676390b4317f3f49d9) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - chore!: remove CreatableCombobox

  Users should instead use `<Combobox createable />`.

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore!: default color for Typography is currentColor

- [#1693](https://github.com/strapi/design-system/pull/1693) [`ec2fc0c`](https://github.com/strapi/design-system/commit/ec2fc0c6c92c8bd0d67026676390b4317f3f49d9) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - enhancement!: ToggleInput renamed to just Toggle

- [#1710](https://github.com/strapi/design-system/pull/1710) [`adbe237`](https://github.com/strapi/design-system/commit/adbe237f6735c1efada97e96b8afb99cb7fb6427) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: CardAction is now a react component

- [#1713](https://github.com/strapi/design-system/pull/1713) [`1613d94`](https://github.com/strapi/design-system/commit/1613d94e6ad9ee06ba0da6e290181a8cf708b8b0) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat!: refactor Field api

- [#1703](https://github.com/strapi/design-system/pull/1703) [`54ebfad`](https://github.com/strapi/design-system/commit/54ebfadc4c59d1f2c7b6923493916a7dc91025a3) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - chore!: removed CMS specific components.The following components have been removed from DS and moved to CMS where it belongs.

  - `Layout`
  - `HeaderLayout`
  - `TwoColsLayout`
  - `GridLayout`
  - `ActionLayout`
  - `ContentLayout`

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore: Box/Flex/Grid & Typography are now all react components, they are no longer styled-components.

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore: update to use styled-components@6

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore: disallow use of as and instead use tag prop instead

### Minor Changes

- [#1697](https://github.com/strapi/design-system/pull/1697) [`6f59131`](https://github.com/strapi/design-system/commit/6f59131b54035299a27d6e068cce1df0d566f58c) Thanks [@joshuaellis](https://github.com/joshuaellis)! - feat: typography now extends Box

### Patch Changes

- [#1709](https://github.com/strapi/design-system/pull/1709) [`2f198e9`](https://github.com/strapi/design-system/commit/2f198e9007b6dc166398441f33f9b05e975f0e0e) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix(design-system): codemirror packages that aren't in package.json are declared as external

- [#1699](https://github.com/strapi/design-system/pull/1699) [`9fdfdde`](https://github.com/strapi/design-system/commit/9fdfdde1fac070ca4c5db200a2aa4643e1782ae8) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: main nav icon size was set to 1rem it should be 1.6rem

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-beta.3

## 2.0.0-beta.2

### Patch Changes

- [`f785c2c`](https://github.com/strapi/design-system/commit/f785c2ca80b05c5df405aac1ebd767b2c59d4c53) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: set dev dependencies correctly to avoid styled-components being bundled

- Updated dependencies [[`f785c2c`](https://github.com/strapi/design-system/commit/f785c2ca80b05c5df405aac1ebd767b2c59d4c53)]:
  - @strapi/ui-primitives@2.0.0-beta.2

## 2.0.0-beta.1

### Major Changes

- [#1696](https://github.com/strapi/design-system/pull/1696) [`1622c2b`](https://github.com/strapi/design-system/commit/1622c2be3fd2379cbbc15e6a408ccb6bedc6ea61) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: remove the Icon component

  Users should instead apply `fill` and `stroke` directly to the icon component as theme colors are now possible.

### Minor Changes

- [#1693](https://github.com/strapi/design-system/pull/1693) [`732330a`](https://github.com/strapi/design-system/commit/732330af34a9e60f21fd2565b01650f915e87ab8) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - feat: add logic spacing properties

### Patch Changes

- [`cb0147b`](https://github.com/strapi/design-system/commit/cb0147bc319d8bff9f5b76fdc046856d2c91c5f1) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: use px for media queries as font-size won't affect media queries

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-beta.1

## 2.0.0-beta.0

### Major Changes

- [#1685](https://github.com/strapi/design-system/pull/1685) [`833b58f`](https://github.com/strapi/design-system/commit/833b58fc8cd29ab279890e6eb50dea686ddf8289) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - chore!(design-system): remove deprecated components. Most components have a V2 counterpart and those that do not e.g. Select have been split into separate components to handle Single & MultiSelect. Stack was just an alias of Flex so that should be used instead.

- [#1685](https://github.com/strapi/design-system/pull/1685) [`9e68153`](https://github.com/strapi/design-system/commit/9e6815369f0b467ae37cf807ce19781319134cfe) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - chore!: remove direct imports. Users should import everything from the root of the project instead.

- [#1685](https://github.com/strapi/design-system/pull/1685) [`00e131b`](https://github.com/strapi/design-system/commit/00e131b09eb0dbe760ac4fa45bda432f25856b8a) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - refactor!(design-system): set base font-size to 62.5% to be 10px, users should stop dividing their px values by 16 and instead divide by 10. This will make it easier to convert px to rem.

### Patch Changes

- Updated dependencies []:
  - @strapi/ui-primitives@2.0.0-beta.0
  - @strapi/icons@2.0.0-beta.0
