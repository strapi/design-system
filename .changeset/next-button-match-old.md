---
'@strapi/design-system': minor
---

The `/next` `Button` looks and moves closer to the Button of the old system. It shows a pointer when it is not disabled, animates only its colours, does not move on press and has semibold text. The `default`, `sm` and `lg` sizes have the padding of the old Button. `default` uses the new component token `--button-primary`, #4945ff in both colour schemes. `destructive` has a solid red fill. A new `success` variant has a solid green fill, as the old success Button. `secondary` has a purple border. On hover, a fill mixes in 20% white and goes back halfway on press, `secondary`, `outline` and `ghost` move toward the text colour, and `ghost-destructive` gets a deeper red tint. The text keeps 4.5:1 or more at rest. On hover and press it can dip below 4.5:1, as in the old system. In the dark colour scheme, `--secondary` and `--secondary-foreground` now have the values of the old system, so the `secondary` Badge changes too.
