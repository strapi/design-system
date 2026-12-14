---
'@strapi/design-system': patch
---

The `/next` `Button` looks and moves like the Button of the old system. It shows a pointer when it is not disabled, animates only its colours and its brightness, does not move on press and has semibold text. `default` uses the new component token `--button-primary`, #4945ff in both colour schemes. `destructive` has a solid red fill. A new `success` variant has a solid green fill, as the old success Button. `secondary` has a purple border. On hover and press, a fill gets brighter, `secondary`, `outline` and `ghost` move toward the text colour, and `ghost-destructive` gets a deeper red tint. The text keeps 4.5:1 or more at rest. On hover and press it can dip below 4.5:1, as in the old system. In the dark colour scheme, `--secondary` and `--secondary-foreground` now have the values of the old system, so the `secondary` Badge changes too.
