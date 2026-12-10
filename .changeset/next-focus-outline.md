---
'@strapi/design-system': patch
---

The global `:focus-visible` outline no longer applies to elements that have a `data-slot` attribute. Every `/next` part sets `data-slot`, so the old outline no longer shows on top of their own focus style. Your own elements with `data-slot` now show their own focus style, or the browser default outline.
