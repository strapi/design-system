# @strapi/icons

## 2.7.1

## 2.7.0

### Minor Changes

- [#2137](https://github.com/strapi/design-system/pull/2137) [`b509261`](https://github.com/strapi/design-system/commit/b5092615031e7eb21035b024b0b141977dda8694) Thanks [@mariekirsch](https://github.com/mariekirsch)! - feat: add `Buildings` to `@strapi/icons`, and `BuildingsIcon`, `AsteriskIcon` and `CirclesFourIcon` to `@strapi/icons/regular`

## 2.6.0

### Minor Changes

- [#2134](https://github.com/strapi/design-system/pull/2134) [`6446ea9`](https://github.com/strapi/design-system/commit/6446ea9f54a598e7edd3c0d90af0142a08c4e354) Thanks [@valfur03](https://github.com/valfur03)! - feat: add `TrashIcon`, `LockIcon` and `HouseIcon` to `@strapi/icons/regular`

## 2.5.0

### Patch Changes

- [#2111](https://github.com/strapi/design-system/pull/2111) [`473b4dd`](https://github.com/strapi/design-system/commit/473b4dd0368469a570aa610d83b74deca15d2665) Thanks [@valfur03](https://github.com/valfur03)! - fix: flip the regular `KeyIcon` horizontally

## 2.4.0

### Minor Changes

- [#2108](https://github.com/strapi/design-system/pull/2108) [`2bd7606`](https://github.com/strapi/design-system/commit/2bd760695c680f549d51635e26df596689b12645) Thanks [@valfur03](https://github.com/valfur03)! - feat: add `UserIcon` and `KeyIcon` to `@strapi/icons/regular`

## 2.3.1

## 2.3.0

### Minor Changes

- [#2092](https://github.com/strapi/design-system/pull/2092) [`07c3259`](https://github.com/strapi/design-system/commit/07c325933bee8a219cf0c85cb73a3a38f289e4b9) Thanks [@valfur03](https://github.com/valfur03)! - feat: add the `@strapi/icons/regular` entry point

  It holds the Phosphor regular (outline) weight, under the Phosphor React name with the `Icon` suffix: `ArrowDownIcon`, `CaretDownIcon`, `CaretLeftIcon`, `CaretRightIcon`, `CaretUpIcon`, `CheckIcon`, `CheckCircleIcon`, `CircleHalfIcon`, `ClockCountdownIcon`, `DotsThreeIcon`, `InfoIcon`, `MagnifyingGlassIcon`, `MinusIcon`, `SidebarIcon`, `SpinnerIcon`, `WarningIcon`, `XIcon` and `XCircleIcon`. The icons exported from `@strapi/icons` are unchanged.

### Patch Changes

- [#2046](https://github.com/strapi/design-system/pull/2046) [`16b7c6a`](https://github.com/strapi/design-system/commit/16b7c6acc1179e3b1364cf6469c558dc6497cd62) Thanks [@unrevised6419](https://github.com/unrevised6419)! - fix: declare `@types/react` as an optional peer dependency

  The published type declarations import React types (`import * as React from 'react'`), but `@types/react` was not declared as a dependency of any kind. Consumers whose package manager does not place `@types/react` on the ambient resolution path of these packages (for example pnpm's global virtual store) silently resolved `react` to the untyped runtime entry, degrading `React.*` to `any` and distorting `Pick`/`Omit`-derived prop types — optional props became required.

## 2.3.0-alpha.2

## 2.3.0-alpha.1

### Minor Changes

- [#2078](https://github.com/strapi/design-system/pull/2078) [`dd409a3`](https://github.com/strapi/design-system/commit/dd409a38a3933fcd03ee26bd402a8b98d335c1b4) Thanks [@butcherZ](https://github.com/butcherZ)! - feat: add the `@strapi/icons/regular` entry point

  It holds the Phosphor regular (outline) weight, under the Phosphor React name with the `Icon` suffix: `ArrowDownIcon`, `CaretDownIcon`, `CaretLeftIcon`, `CaretRightIcon`, `CaretUpIcon`, `CheckIcon`, `CheckCircleIcon`, `CircleHalfIcon`, `ClockCountdownIcon`, `DotsThreeIcon`, `InfoIcon`, `MagnifyingGlassIcon`, `MinusIcon`, `SidebarIcon`, `SpinnerIcon`, `WarningIcon`, `XIcon` and `XCircleIcon`. The icons exported from `@strapi/icons` are unchanged.

### Patch Changes

- [#2046](https://github.com/strapi/design-system/pull/2046) [`16b7c6a`](https://github.com/strapi/design-system/commit/16b7c6acc1179e3b1364cf6469c558dc6497cd62) Thanks [@unrevised6419](https://github.com/unrevised6419)! - fix: declare `@types/react` as an optional peer dependency

  The published type declarations import React types (`import * as React from 'react'`), but `@types/react` was not declared as a dependency of any kind. Consumers whose package manager does not place `@types/react` on the ambient resolution path of these packages (for example pnpm's global virtual store) silently resolved `react` to the untyped runtime entry, degrading `React.*` to `any` and distorting `Pick`/`Omit`-derived prop types — optional props became required.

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

## 2.1.1

## 2.1.0

## 2.0.2

## 2.0.1

## 2.0.0

### Major Changes

- [#1696](https://github.com/strapi/design-system/pull/1696) [`1622c2b`](https://github.com/strapi/design-system/commit/1622c2be3fd2379cbbc15e6a408ccb6bedc6ea61) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: removes some icons and renames others

  Users should refer to the BREAKING_CHANGES.md for more information on how to migrate. Most of the icons have been visually changed. Snapshots will most likely need to be updated.

- [#1894](https://github.com/strapi/design-system/pull/1894) [`23b4a59`](https://github.com/strapi/design-system/commit/23b4a59bb993d2b8e7c37b118bd6daf57ddbd00c) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar clear button type

- [#1898](https://github.com/strapi/design-system/pull/1898) [`8d8ccba`](https://github.com/strapi/design-system/commit/8d8ccba4ab4313201b6f9b62bd72fd0bf8f84a9f) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - TimePicker input pattern

- [#1892](https://github.com/strapi/design-system/pull/1892) [`7767141`](https://github.com/strapi/design-system/commit/7767141e2a7e16480c114147b161d060bd3fb7de) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar component

- [#1896](https://github.com/strapi/design-system/pull/1896) [`fd58c67`](https://github.com/strapi/design-system/commit/fd58c67c53dd718bb85cddf643093cc4d16a96cb) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - modal animation fix

- [#1855](https://github.com/strapi/design-system/pull/1855) [`ac908a2`](https://github.com/strapi/design-system/commit/ac908a2437760c0a79a55b558ac5835b02cf7078) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Migration guide update

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore: update to use styled-components@6

- [#1897](https://github.com/strapi/design-system/pull/1897) [`e73b1d5`](https://github.com/strapi/design-system/commit/e73b1d56900f42ea4572fd2d9fc85fdb856e63c7) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - update cursor on disabled inputs

- [#1835](https://github.com/strapi/design-system/pull/1835) [`fd5e74b`](https://github.com/strapi/design-system/commit/fd5e74b5f449975833e2eb3271fd271b1cddee88) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Bump ViteJS

### Minor Changes

- [#1943](https://github.com/strapi/design-system/pull/1943) [`b1ec628`](https://github.com/strapi/design-system/commit/b1ec62816fee521006d629469812bfeee9a6b1e5) Thanks [@Adzouz](https://github.com/Adzouz)! - New icons (Files, Graph, TrendUp and Webhooks)

- [#1728](https://github.com/strapi/design-system/pull/1728) [`f34ca77`](https://github.com/strapi/design-system/commit/f34ca77bada3ed5c3b4ad5f3978c81701dd222e3) Thanks [@simotae14](https://github.com/simotae14)! - add lightning icon

- [#1860](https://github.com/strapi/design-system/pull/1860) [`ee72e66`](https://github.com/strapi/design-system/commit/ee72e66426b7add9fd2cacbf3bdca8b4089da850) Thanks [@remidej](https://github.com/remidej)! - feat: add new icons (ArrowLine, SealCheck, ListSearch)

- [#1831](https://github.com/strapi/design-system/pull/1831) [`240c73e`](https://github.com/strapi/design-system/commit/240c73eafdbfd6e47e48e042eb45b4d0f1827f75) Thanks [@vikas-singh369](https://github.com/vikas-singh369)! - added new check circle empty icon

- [#1865](https://github.com/strapi/design-system/pull/1865) [`d50b719`](https://github.com/strapi/design-system/commit/d50b71908357f657e33a8275a41549d3ad2190e3) Thanks [@simotae14](https://github.com/simotae14)! - feat: add new icons (ArrosOut, Stop)

- [#1814](https://github.com/strapi/design-system/pull/1814) [`e708f16`](https://github.com/strapi/design-system/commit/e708f165b53abad14b4e939a0c4b45a456af3577) Thanks [@mukulpadwal](https://github.com/mukulpadwal)! - Added 3 new icons for "xls", "zip", and "csv" from Phosphor icon library.

- [#1918](https://github.com/strapi/design-system/pull/1918) [`4a9b3e5`](https://github.com/strapi/design-system/commit/4a9b3e506d1b7a9f21268fe85293250331745b45) Thanks [@simotae14](https://github.com/simotae14)! - chore: enable the ds pre-release gh action

- [#1805](https://github.com/strapi/design-system/pull/1805) [`d7befb6`](https://github.com/strapi/design-system/commit/d7befb644c6cbf9c4c4827730c65c986c019d200) Thanks [@mukulpadwal](https://github.com/mukulpadwal)! - Added a new "CodeBlock" icon to the icon library

  This update introduces a "CodeBlock" icon to improve clarity and differentiation between block and inline code elements in the CMS.

### Patch Changes

- [#1708](https://github.com/strapi/design-system/pull/1708) [`b9646de`](https://github.com/strapi/design-system/commit/b9646de19a4cc8a23cf1407af775d9c3420c4cc4) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: dont use rem for width and height on SVG attributes

- [#1744](https://github.com/strapi/design-system/pull/1744) [`f785c2c`](https://github.com/strapi/design-system/commit/f785c2ca80b05c5df405aac1ebd767b2c59d4c53) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: set dev dependencies correctly to avoid styled-components being bundled

- [#1754](https://github.com/strapi/design-system/pull/1754) [`2c9c4ea`](https://github.com/strapi/design-system/commit/2c9c4ea0727bbaed69152a26935f95f08cf4f915) Thanks [@jhoward1994](https://github.com/jhoward1994)! - change github action to use default github secret

## 2.0.0-rc.30

## 2.0.0-rc.29

### Minor Changes

- [#1943](https://github.com/strapi/design-system/pull/1943) [`b1ec628`](https://github.com/strapi/design-system/commit/b1ec62816fee521006d629469812bfeee9a6b1e5) Thanks [@Adzouz](https://github.com/Adzouz)! - New icons (Files, Graph, TrendUp and Webhooks)

## 2.0.0-rc.28

## 2.0.0-rc.27

## 2.0.0-rc.26

## 2.0.0-rc.25

### Minor Changes

- [#1918](https://github.com/strapi/design-system/pull/1918) [`4a9b3e5`](https://github.com/strapi/design-system/commit/4a9b3e506d1b7a9f21268fe85293250331745b45) Thanks [@simotae14](https://github.com/simotae14)! - chore: enable the ds pre-release gh action

## 2.0.0-rc.24

## 2.0.0-rc.23

## 2.0.0-rc.22

### Major Changes

- [#1898](https://github.com/strapi/design-system/pull/1898) [`8d8ccba`](https://github.com/strapi/design-system/commit/8d8ccba4ab4313201b6f9b62bd72fd0bf8f84a9f) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - TimePicker input pattern

- [#1896](https://github.com/strapi/design-system/pull/1896) [`fd58c67`](https://github.com/strapi/design-system/commit/fd58c67c53dd718bb85cddf643093cc4d16a96cb) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - modal animation fix

- [#1897](https://github.com/strapi/design-system/pull/1897) [`e73b1d5`](https://github.com/strapi/design-system/commit/e73b1d56900f42ea4572fd2d9fc85fdb856e63c7) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - update cursor on disabled inputs

## 2.0.0-rc.21

### Major Changes

- [#1894](https://github.com/strapi/design-system/pull/1894) [`23b4a59`](https://github.com/strapi/design-system/commit/23b4a59bb993d2b8e7c37b118bd6daf57ddbd00c) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar clear button type

## 2.0.0-rc.20

### Major Changes

- [#1892](https://github.com/strapi/design-system/pull/1892) [`7767141`](https://github.com/strapi/design-system/commit/7767141e2a7e16480c114147b161d060bd3fb7de) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - fix searchbar component

## 2.0.0-rc.19

## 2.0.0-rc.18

### Minor Changes

- [#1865](https://github.com/strapi/design-system/pull/1865) [`d50b719`](https://github.com/strapi/design-system/commit/d50b71908357f657e33a8275a41549d3ad2190e3) Thanks [@simotae14](https://github.com/simotae14)! - feat: add new icons (ArrosOut, Stop)

## 2.0.0-rc.17

### Major Changes

- [#1855](https://github.com/strapi/design-system/pull/1855) [`ac908a2`](https://github.com/strapi/design-system/commit/ac908a2437760c0a79a55b558ac5835b02cf7078) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Migration guide update

### Minor Changes

- [#1860](https://github.com/strapi/design-system/pull/1860) [`ee72e66`](https://github.com/strapi/design-system/commit/ee72e66426b7add9fd2cacbf3bdca8b4089da850) Thanks [@remidej](https://github.com/remidej)! - feat: add new icons (ArrowLine, SealCheck, ListSearch)

## 2.0.0-rc.16

## 2.0.0-rc.15

### Major Changes

- [#1835](https://github.com/strapi/design-system/pull/1835) [`fd5e74b`](https://github.com/strapi/design-system/commit/fd5e74b5f449975833e2eb3271fd271b1cddee88) Thanks [@HichamELBSI](https://github.com/HichamELBSI)! - Bump ViteJS

### Minor Changes

- [#1831](https://github.com/strapi/design-system/pull/1831) [`240c73e`](https://github.com/strapi/design-system/commit/240c73eafdbfd6e47e48e042eb45b4d0f1827f75) Thanks [@vikasvarma369](https://github.com/vikasvarma369)! - added new check circle empty icon

## 2.0.0-rc.14

## 2.0.0-rc.13

### Minor Changes

- [#1814](https://github.com/strapi/design-system/pull/1814) [`e708f16`](https://github.com/strapi/design-system/commit/e708f165b53abad14b4e939a0c4b45a456af3577) Thanks [@mukulpadwal](https://github.com/mukulpadwal)! - Added 3 new icons for "xls", "zip", and "csv" from Phosphor icon library.

- [#1805](https://github.com/strapi/design-system/pull/1805) [`d7befb6`](https://github.com/strapi/design-system/commit/d7befb644c6cbf9c4c4827730c65c986c019d200) Thanks [@mukulpadwal](https://github.com/mukulpadwal)! - Added a new "CodeBlock" icon to the icon library

  This update introduces a "CodeBlock" icon to improve clarity and differentiation between block and inline code elements in the CMS.

## 2.0.0-rc.12

## 2.0.0-rc.11

## 2.0.0-rc.10

## 2.0.0-rc.9

## 2.0.0-rc.8

### Patch Changes

- [#1754](https://github.com/strapi/design-system/pull/1754) [`2c9c4ea`](https://github.com/strapi/design-system/commit/2c9c4ea0727bbaed69152a26935f95f08cf4f915) Thanks [@jhoward1994](https://github.com/jhoward1994)! - change github action to use default github secret

## 2.0.0-rc.7

## 2.0.0-beta.6

## 2.0.0-beta.5

### Minor Changes

- [#1728](https://github.com/strapi/design-system/pull/1728) [`f34ca77`](https://github.com/strapi/design-system/commit/f34ca77bada3ed5c3b4ad5f3978c81701dd222e3) Thanks [@simotae14](https://github.com/simotae14)! - add lightning icon

## 2.0.0-beta.4

## 2.0.0-beta.3

### Major Changes

- [#1695](https://github.com/strapi/design-system/pull/1695) [`649d0f5`](https://github.com/strapi/design-system/commit/649d0f57cbcc595a84a23e762e47c281a661a906) Thanks [@christiancp100](https://github.com/christiancp100)! - chore: update to use styled-components@6

### Patch Changes

- [#1708](https://github.com/strapi/design-system/pull/1708) [`b9646de`](https://github.com/strapi/design-system/commit/b9646de19a4cc8a23cf1407af775d9c3420c4cc4) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: dont use rem for width and height on SVG attributes

## 2.0.0-beta.2

### Patch Changes

- [`f785c2c`](https://github.com/strapi/design-system/commit/f785c2ca80b05c5df405aac1ebd767b2c59d4c53) Thanks [@joshuaellis](https://github.com/joshuaellis)! - fix: set dev dependencies correctly to avoid styled-components being bundled

## 2.0.0-beta.1

### Major Changes

- [#1696](https://github.com/strapi/design-system/pull/1696) [`1622c2b`](https://github.com/strapi/design-system/commit/1622c2be3fd2379cbbc15e6a408ccb6bedc6ea61) Thanks [@joshuaellis](https://github.com/joshuaellis)! - chore!: removes some icons and renames others

  Users should refer to the BREAKING_CHANGES.md for more information on how to migrate. Most of the icons have been visually changed. Snapshots will most likely need to be updated.

## 2.0.0-beta.0
