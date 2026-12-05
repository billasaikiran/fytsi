# fytsi

Static website (HTML + CSS + JS). Every section has its own folder.

## Where to edit

| What | Where |
|---|---|
| A homepage section | `sections/<nn>-<name>/` → `<name>.html`, `<name>.css`, `<name>.js` |
| SEO, fonts, logo `<head>` | `sections/_head/head.html` |
| Script tags at the end of the page | `sections/_end/end.html` |
| Colours, reset, buttons, shared helpers | `shared/base.css`, `shared/base.js` |
| Order the sections start in | `shared/start.js` |
| Privacy / terms / security pages | the `.html` files themselves + `shared/legal-pages.css/.js` |

Sections are joined in folder-name order (`01-`, `02-` …). To add a section, create a new numbered folder.

## Build

```bash
node build.js --watch   # rebuilds on every save
node build.js           # build once
```

`index.html` and `assets/site.css` / `assets/site.js` are **generated**: never edit them by hand. Commit them with your change (the hosting serves them as they are).
