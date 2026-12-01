# EndoMD Texas — desktop preview

A small static build of the EndoMD Texas desktop design, made from the Figma file
**EndoMD_Prototypes_2026 (Copy)** → page "▶️ Prototype — Desktop". It's plain HTML, CSS and a
little JavaScript, with no build step, so GitHub Pages can serve it as is.

## What's in this preview

| Page | File | Figma frame |
| --- | --- | --- |
| Home | `index.html` | 01 · Home |
| Beginner's Guide (all 5 journey states: Prediabetes, Type 1, Type 2, Gestational, Caregiver) | `beginners-guide.html` | 02a–02e |
| What Is Type 2 Diabetes? | `articles/what-is-type-2-diabetes.html` | 03 |
| Complications of Type 2 Diabetes | `articles/complications-of-type-2-diabetes.html` | 04 |
| Sick Day Rules for Type 2 Diabetes | `articles/sick-day-rules-type-2.html` | 05 |

The journey picker works on Home and the Beginner's Guide. You can link straight to a state,
for example `beginners-guide.html#caregiver`. Article pages have a working table of contents,
Print, Share, and a "Brief Description" switch that shows only the key paragraph of each section.

Links to pages that aren't built yet (Managing the Costs, Resources, Glossary, Ask TED,
Spanish, search and so on) show a short "not part of this preview yet" note instead of a 404.

## Files

```
index.html, beginners-guide.html, articles/   pages
assets/css/site.css                           all styles (colors and type from the Figma styles)
assets/js/site.js                             shared header/footer, journey data, article tools
assets/img/                                   photos, exported from Figma as compressed JPEGs
assets/icons/                                 icons and logos, exported from Figma at 2x
.nojekyll                                     tells GitHub Pages to serve the files untouched
```

Header, footer and the journey picker content live in `assets/js/site.js`, so you change them in
one place. The journey card text and article links are in the `JOURNEYS` object.

## Run it locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit
http://localhost:8000.

## Publish with GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch** → pick the branch and
`/ (root)` → Save. The site appears at `https://<owner>.github.io/<repo>/` after a minute or two.
