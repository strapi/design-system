# @strapi/ui-primitives

## 2.7.1

## 2.7.0

### Patch Changes

- [#2131](https://github.com/strapi/design-system/pull/2131) [`d9338da`](https://github.com/strapi/design-system/commit/d9338da58414f7826c55c6d8af642ebf645578b8) Thanks [@jhoward1994](https://github.com/jhoward1994)! - Fix `Combobox` arrow keys focusing the create item before the options. Options now come first, then the create item.

## 2.6.0

## 2.5.0

## 2.4.0

## 2.3.1

## 2.3.0

### Minor Changes

- [#2044](https://github.com/strapi/design-system/pull/2044) [`116dc1f`](https://github.com/strapi/design-system/commit/116dc1fc2fa867af130c6ba6757b1572d1a41f3e) Thanks [@gaurav-init](https://github.com/gaurav-init)! - **`Combobox`**: add `modal` prop to `Root`

  The `Combobox.Root` component now accepts a `modal` prop (default `true`).

  When `modal={false}`, the three modal-mode behaviours are disabled:

  - `aria-hidden` is not applied to elements outside the trigger and content
  - Page scroll is not locked while the listbox is open
  - Focus is not trapped inside the trigger

  This is useful when the combobox is placed inside a dialog or other container that already manages focus trapping and aria-hiding, or when pointer events outside the open listbox must remain active.

  The default (`modal={true}`) is unchanged, so existing usage is unaffected.

### Patch Changes

- [#2074](https://github.com/strapi/design-system/pull/2074) [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **`Combobox`**: add `aria-selected="false"` to the create item

  The create item has `role="option"`. It now sets `aria-selected="false"`, because a user cannot select it.

- [#2046](https://github.com/strapi/design-system/pull/2046) [`16b7c6a`](https://github.com/strapi/design-system/commit/16b7c6acc1179e3b1364cf6469c558dc6497cd62) Thanks [@unrevised6419](https://github.com/unrevised6419)! - fix: declare `@types/react` as an optional peer dependency

  The published type declarations import React types (`import * as React from 'react'`), but `@types/react` was not declared as a dependency of any kind. Consumers whose package manager does not place `@types/react` on the ambient resolution path of these packages (for example pnpm's global virtual store) silently resolved `react` to the untyped runtime entry, degrading `React.*` to `any` and distorting `Pick`/`Omit`-derived prop types — optional props became required.

- [#2076](https://github.com/strapi/design-system/pull/2076) [`bcbac23`](https://github.com/strapi/design-system/commit/bcbac23114eaef9a7e90c776f5faaaa91a54d033) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **Internal**: reformat the source with oxfmt 0.75. Nothing changes at runtime.

- [#2074](https://github.com/strapi/design-system/pull/2074) [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **Internal**: fix Oxlint warnings

  This change fixes Oxlint warnings in `Collection`, `Combobox`, `Select` and `useCollator`. Their behaviour and their published types do not change.

- [#2048](https://github.com/strapi/design-system/pull/2048) [`575c257`](https://github.com/strapi/design-system/commit/575c2575fdf3025857df672bc403f4feaf8d6a69) Thanks [@unrevised6419](https://github.com/unrevised6419)! - chore: bump individual `@radix-ui/*` dependencies to the versions declared by `radix-ui@1.1.0`'s dependency manifest

  Each `@radix-ui/*` package used by `@strapi/design-system` and `@strapi/ui-primitives` was bumped to the version pinned in the first unified `radix-ui` release with concrete version pins (`radix-ui@1.1.0`; `1.0.0`/`1.0.1` only declared `"latest"` placeholders and were not usable as a reference). `@radix-ui/number`, `@radix-ui/primitive` and `@radix-ui/react-use-previous`, which are not direct dependencies of the unified package, were bumped to their era-matched releases (by publish date, just before `radix-ui@1.1.0`).

  `@radix-ui/react-primitive` crosses a major version (1.0.3 → 2.0.1) and dropped its `ComponentPropsWithoutRef` and `PropsWithoutRef` type exports; internal usages were switched to `React.ComponentPropsWithoutRef` instead. Separately, `Menu.tsx` referenced `DropdownMenu.MenuItemProps`, a type `@radix-ui/react-dropdown-menu` does not export (at 2.0.6 and 2.1.5 alike it is a local, non-exported alias); it now uses the exported `DropdownMenuItemProps`. Both references previously resolved to `any`, which is why neither surfaced as an error before.

## 2.3.0-alpha.2

## 2.3.0-alpha.1

### Minor Changes

- [#2044](https://github.com/strapi/design-system/pull/2044) [`116dc1f`](https://github.com/strapi/design-system/commit/116dc1fc2fa867af130c6ba6757b1572d1a41f3e) Thanks [@gaurav-init](https://github.com/gaurav-init)! - **`Combobox`**: add `modal` prop to `Root`

  The `Combobox.Root` component now accepts a `modal` prop (default `true`).

  When `modal={false}`, the three modal-mode behaviours are disabled:

  - `aria-hidden` is not applied to elements outside the trigger and content
  - Page scroll is not locked while the listbox is open
  - Focus is not trapped inside the trigger

  This is useful when the combobox is placed inside a dialog or other container that already manages focus trapping and aria-hiding, or when pointer events outside the open listbox must remain active.

  The default (`modal={true}`) is unchanged, so existing usage is unaffected.

### Patch Changes

- [#2074](https://github.com/strapi/design-system/pull/2074) [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **`Combobox`**: add `aria-selected="false"` to the create item

  The create item has `role="option"`. It now sets `aria-selected="false"`, because a user cannot select it.

- [#2046](https://github.com/strapi/design-system/pull/2046) [`16b7c6a`](https://github.com/strapi/design-system/commit/16b7c6acc1179e3b1364cf6469c558dc6497cd62) Thanks [@unrevised6419](https://github.com/unrevised6419)! - fix: declare `@types/react` as an optional peer dependency

  The published type declarations import React types (`import * as React from 'react'`), but `@types/react` was not declared as a dependency of any kind. Consumers whose package manager does not place `@types/react` on the ambient resolution path of these packages (for example pnpm's global virtual store) silently resolved `react` to the untyped runtime entry, degrading `React.*` to `any` and distorting `Pick`/`Omit`-derived prop types — optional props became required.

- [#2076](https://github.com/strapi/design-system/pull/2076) [`bcbac23`](https://github.com/strapi/design-system/commit/bcbac23114eaef9a7e90c776f5faaaa91a54d033) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **Internal**: reformat the source with oxfmt 0.75. Nothing changes at runtime.

- [#2074](https://github.com/strapi/design-system/pull/2074) [`424ae5a`](https://github.com/strapi/design-system/commit/424ae5a3d43fe624a6095bab7f4dd439f6a95035) Thanks [@ricardofrancoli](https://github.com/ricardofrancoli)! - **Internal**: fix Oxlint warnings

  This change fixes Oxlint warnings in `Collection`, `Combobox`, `Select` and `useCollator`. Their behaviour and their published types do not change.

- [#2048](https://github.com/strapi/design-system/pull/2048) [`575c257`](https://github.com/strapi/design-system/commit/575c2575fdf3025857df672bc403f4feaf8d6a69) Thanks [@unrevised6419](https://github.com/unrevised6419)! - chore: bump individual `@radix-ui/*` dependencies to the versions declared by `radix-ui@1.1.0`'s dependency manifest

  Each `@radix-ui/*` package used by `@strapi/design-system` and `@strapi/ui-primitives` was bumped to the version pinned in the first unified `radix-ui` release with concrete version pins (`radix-ui@1.1.0`; `1.0.0`/`1.0.1` only declared `"latest"` placeholders and were not usable as a reference). `@radix-ui/number`, `@radix-ui/primitive` and `@radix-ui/react-use-previous`, which are not direct dependencies of the unified package, were bumped to their era-matched releases (by publish date, just before `radix-ui@1.1.0`).

  `@radix-ui/react-primitive` crosses a major version (1.0.3 → 2.0.1) and dropped its `ComponentPropsWithoutRef` and `PropsWithoutRef` type exports; internal usages were switched to `React.ComponentPropsWithoutRef` instead. Separately, `Menu.tsx` referenced `DropdownMenu.MenuItemProps`, a type `@radix-ui/react-dropdown-menu` does not export (at 2.0.6 and 2.1.5 alike it is a local, non-exported alias); it now uses the exported `DropdownMenuItemProps`. Both references previously resolved to `any`, which is why neither surfaced as an error before.

## 2.3.0-alpha.0

## 2.2.4

## 2.2.3

## 2.2.2

### Patch Changes

- [#2024](https://github.com/strapi/design-system/pull/2024) [`46e85c2`](https://github.com/strapi/design-system/commit/46e85c2d9b60e09f04a2660809fbd6c9d274b204) Thanks [@unrevised6419](https://github.com/unrevised6419)! - chore: drop React 17 from supported peer dependency range

## 2.2.1

### Patch Changes

- [#2017](https://github.com/strapi/design-system/pull/2017) [`aebc23c`](https://github.com/strapi/design-system/commit/aebc23c2785a19af231a8aaa981a921583a2f0ae) Thanks [@mathildeleg](https://github.com/mathildeleg)! - Upgrade Storybook dependencies to the 9.1 line and refresh transitive lockfile resolutions.

  This includes updating Storybook family packages and deduplicating the lockfile without intended runtime API changes.

## 2.2.0

## 2.1.2

### Patch Changes

- [#1992](https://github.com/strapi/design-system/pull/1992) [`ccd571e`](https://github.com/strapi/design-system/commit/ccd571ee76da6c2193a7990e590c4f9ffbcd23a6) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: revert changes select to fix e2e tests failing

## 2.1.1

### Patch Changes

- [#1991](https://github.com/strapi/design-system/pull/1991) [`dc958d3`](https://github.com/strapi/design-system/commit/dc958d3b96f2b7f4c9b2bcf66869718d3c90dfb2) Thanks [@Adzouz](https://github.com/Adzouz)! - fix: add commas to separate multi values in select

## 2.1.0

## 2.0.2

## 2.0.1

## 2.0.0

### Major Changes

- [#1816](https://github.com/strapi/design-system/pull/1816) [`f2ad83e`](https://github.com/strapi/design-system/commit/f2ad83ec069cf2a279b1cfd0852f7a56fc5b608a) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fixes the combobox primitive empty state when autocomplete is set to none

- [#1894](https://github.com/strapi/design-system/pull/1894) [`23b4a59`](https://github.com/strapi/design-system/commit/23b4a59bb993d2b8e7c37b118bd6daf57ddbd00c) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar clear button type

- [#1964](https://github.com/strapi/design-system/pull/1964) [`1b1c5d5`](https://github.com/strapi/design-system/commit/1b1c5d57c3253d734408fec60a4ed65161fca7ec) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Add virtualization as an option to combobox list

- [#1898](https://github.com/strapi/design-system/pull/1898) [`8d8ccba`](https://github.com/strapi/design-system/commit/8d8ccba4ab4313201b6f9b62bd72fd0bf8f84a9f) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - TimePicker input pattern

- [#1892](https://github.com/strapi/design-system/pull/1892) [`7767141`](https://github.com/strapi/design-system/commit/7767141e2a7e16480c114147b161d060bd3fb7de) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar component

- [#1958](https://github.com/strapi/design-system/pull/1958) [`8018392`](https://github.com/strapi/design-system/commit/801839286f323c52d9551c66f0b8ef6781240754) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Fix grid item column fallback value

- [#1896](https://github.com/strapi/design-system/pull/1896) [`fd58c67`](https://github.com/strapi/design-system/commit/fd58c67c53dd718bb85cddf643093cc4d16a96cb) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - modal animation fix

- [#1855](https://github.com/strapi/design-system/pull/1855) [`ac908a2`](https://github.com/strapi/design-system/commit/ac908a2437760c0a79a55b558ac5835b02cf7078) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Migration guide update

- [#1897](https://github.com/strapi/design-system/pull/1897) [`e73b1d5`](https://github.com/strapi/design-system/commit/e73b1d56900f42ea4572fd2d9fc85fdb856e63c7) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - update cursor on disabled inputs

- [#1835](https://github.com/strapi/design-system/pull/1835) [`fd5e74b`](https://github.com/strapi/design-system/commit/fd5e74b5f449975833e2eb3271fd271b1cddee88) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Bump ViteJS

### Minor Changes

- [#1905](https://github.com/strapi/design-system/pull/1905) [`15c87c5`](https://github.com/strapi/design-system/commit/15c87c593ee8fe7edd71e7be6024487ce9668db0) Thanks [@simotae14](https://github.com/simotae14)! - feat: add creatable option set to visible

- [#1907](https://github.com/strapi/design-system/pull/1907) [`39fc51d`](https://github.com/strapi/design-system/commit/39fc51d79496bd26da8c8f0f7ccee1d88a6a1c65) Thanks [@simotae14](https://github.com/simotae14)! - fix: combobox creatable visible close when clicked

- [#1918](https://github.com/strapi/design-system/pull/1918) [`4a9b3e5`](https://github.com/strapi/design-system/commit/4a9b3e506d1b7a9f21268fe85293250331745b45) Thanks [@simotae14](https://github.com/simotae14)! - chore: enable the ds pre-release gh action

### Patch Changes

- [#1770](https://github.com/strapi/design-system/pull/1770) [`49bf5c1`](https://github.com/strapi/design-system/commit/49bf5c1192f28c75416dd9669c7bf2c747fb60a0) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: combobox with no options handled

- [#1744](https://github.com/strapi/design-system/pull/1744) [`f785c2c`](https://github.com/strapi/design-system/commit/f785c2ca80b05c5df405aac1ebd767b2c59d4c53) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: set dev dependencies correctly to avoid styled-components being bundled

- [#1844](https://github.com/strapi/design-system/pull/1844) [`1b5a2d0`](https://github.com/strapi/design-system/commit/1b5a2d078c20abd63ea531a348fa9df71b1593b9) Thanks [@jorrit](https://github.com/jorrit)! - Fix inflated package size because direct dependencies not listed in package.json

- [#1754](https://github.com/strapi/design-system/pull/1754) [`2c9c4ea`](https://github.com/strapi/design-system/commit/2c9c4ea0727bbaed69152a26935f95f08cf4f915) Thanks [@jhoward1994](https://github.com/jhoward1994)! - change github action to use default github secret

- [#1773](https://github.com/strapi/design-system/pull/1773) [`f949efb`](https://github.com/strapi/design-system/commit/f949efbb70d5c4f7d30fb53564c47a79dce20357) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: combobox with no options and autocomplete none, show nooptions value passed instead of null

## 2.0.0-rc.30

## 2.0.0-rc.29

## 2.0.0-rc.28

## 2.0.0-rc.27

## 2.0.0-rc.26

## 2.0.0-rc.25

### Minor Changes

- [#1918](https://github.com/strapi/design-system/pull/1918) [`4a9b3e5`](https://github.com/strapi/design-system/commit/4a9b3e506d1b7a9f21268fe85293250331745b45) Thanks [@simotae14](https://github.com/simotae14)! - chore: enable the ds pre-release gh action

## 2.0.0-rc.24

## 2.0.0-rc.23

### Minor Changes

- [#1907](https://github.com/strapi/design-system/pull/1907) [`39fc51d`](https://github.com/strapi/design-system/commit/39fc51d79496bd26da8c8f0f7ccee1d88a6a1c65) Thanks [@simotae14](https://github.com/simotae14)! - fix: combobox creatable visible close when clicked

## 2.0.0-rc.22

### Major Changes

- [#1898](https://github.com/strapi/design-system/pull/1898) [`8d8ccba`](https://github.com/strapi/design-system/commit/8d8ccba4ab4313201b6f9b62bd72fd0bf8f84a9f) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - TimePicker input pattern

- [#1896](https://github.com/strapi/design-system/pull/1896) [`fd58c67`](https://github.com/strapi/design-system/commit/fd58c67c53dd718bb85cddf643093cc4d16a96cb) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - modal animation fix

- [#1897](https://github.com/strapi/design-system/pull/1897) [`e73b1d5`](https://github.com/strapi/design-system/commit/e73b1d56900f42ea4572fd2d9fc85fdb856e63c7) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - update cursor on disabled inputs

### Minor Changes

- [#1905](https://github.com/strapi/design-system/pull/1905) [`15c87c5`](https://github.com/strapi/design-system/commit/15c87c593ee8fe7edd71e7be6024487ce9668db0) Thanks [@simotae14](https://github.com/simotae14)! - feat: add creatable option set to visible

## 2.0.0-rc.21

### Major Changes

- [#1894](https://github.com/strapi/design-system/pull/1894) [`23b4a59`](https://github.com/strapi/design-system/commit/23b4a59bb993d2b8e7c37b118bd6daf57ddbd00c) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar clear button type

## 2.0.0-rc.20

### Major Changes

- [#1892](https://github.com/strapi/design-system/pull/1892) [`7767141`](https://github.com/strapi/design-system/commit/7767141e2a7e16480c114147b161d060bd3fb7de) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar component

## 2.0.0-rc.19

## 2.0.0-rc.18

## 2.0.0-rc.17

### Major Changes

- [#1855](https://github.com/strapi/design-system/pull/1855) [`ac908a2`](https://github.com/strapi/design-system/commit/ac908a2437760c0a79a55b558ac5835b02cf7078) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Migration guide update

## 2.0.0-rc.16

## 2.0.0-rc.15

### Major Changes

- [#1835](https://github.com/strapi/design-system/pull/1835) [`fd5e74b`](https://github.com/strapi/design-system/commit/fd5e74b5f449975833e2eb3271fd271b1cddee88) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Bump ViteJS

### Patch Changes

- [#1844](https://github.com/strapi/design-system/pull/1844) [`1b5a2d0`](https://github.com/strapi/design-system/commit/1b5a2d078c20abd63ea531a348fa9df71b1593b9) Thanks [@jorrit](https://github.com/jorrit)! - Fix inflated package size because direct dependencies not listed in package.json

## 2.0.0-rc.14

## 2.0.0-rc.13

### Major Changes

- [#1816](https://github.com/strapi/design-system/pull/1816) [`f2ad83e`](https://github.com/strapi/design-system/commit/f2ad83ec069cf2a279b1cfd0852f7a56fc5b608a) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fixes the combobox primitive empty state when autocomplete is set to none

## 2.0.0-rc.12

## 2.0.0-rc.11

## 2.0.0-rc.10

## 2.0.0-rc.9

### Patch Changes

- [#1770](https://github.com/strapi/design-system/pull/1770) [`49bf5c1`](https://github.com/strapi/design-system/commit/49bf5c1192f28c75416dd9669c7bf2c747fb60a0) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: combobox with no options handled

- [#1773](https://github.com/strapi/design-system/pull/1773) [`f949efb`](https://github.com/strapi/design-system/commit/f949efbb70d5c4f7d30fb53564c47a79dce20357) Thanks [@madhurisandbhor](https://github.com/madhurisandbhor)! - fix: combobox with no options and autocomplete none, show nooptions value passed instead of null

## 2.0.0-rc.8

### Patch Changes

- [#1754](https://github.com/strapi/design-system/pull/1754) [`2c9c4ea`](https://github.com/strapi/design-system/commit/2c9c4ea0727bbaed69152a26935f95f08cf4f915) Thanks [@jhoward1994](https://github.com/jhoward1994)! - change github action to use default github secret

## 2.0.0-rc.7

## 2.0.0-beta.6

## 2.0.0-beta.5

## 2.0.0-beta.4

## 2.0.0-beta.3

## 2.0.0-beta.2

### Patch Changes

- [`f785c2c`](https://github.com/strapi/design-system/commit/f785c2ca80b05c5df405aac1ebd767b2c59d4c53) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: set dev dependencies correctly to avoid styled-components being bundled

## 2.0.0-beta.1

## 2.0.0-beta.0
