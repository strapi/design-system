---
'@strapi/design-system': patch
---

The `/next` `Button` looks and moves like the Button of the old system. It shows a pointer when it is not disabled, animates only its colours, does not move on press and has semibold text. `default` uses the new component token `--button-primary`, #4945ff in both colour schemes. `destructive` has a solid red fill. `secondary` has a border. On hover and press, a fill gets lighter, and `secondary`, `outline` and `ghost` move toward the text colour. In the dark colour scheme, `--secondary` and `--secondary-foreground` now have the values of the old system, so the `secondary` Badge changes too.
