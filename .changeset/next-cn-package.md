---
'@strapi/design-system': patch
---

`/next` merges its classes with the `cn` package. It replaces `clsx` and `tailwind-merge`, so a Strapi app installs about 630 KB less. The `cn` export of `@strapi/design-system/next` gives the same result as before.
