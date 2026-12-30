# EndoMD Texas — desktop preview

A small static build of the EndoMD Texas desktop design, made from the Figma file
**EndoMD_Prototypes_2026 (Copy)** → page "▶️ Prototype — Desktop". It's plain HTML, CSS and a
little JavaScript, with no build step, so GitHub Pages can serve it as is.

## What's in this preview

| Page | File | Figma frame |
| --- | --- | --- |
| Home | `index.html` | 01 · Home |
| Beginner's Guide (all 5 journey states) | `beginners-guide.html` | 02a–02e |
| What Is Type 2 Diabetes? | `articles/what-is-type-2-diabetes.html` | 03 |
| Complications of Type 2 Diabetes | `articles/complications-of-type-2-diabetes.html` | 04 |
| Sick Day Rules for Type 2 Diabetes | `articles/sick-day-rules-type-2.html` | 05 |
| Diet and Exercise (Type 1) | `articles/diet-and-exercise-type-1.html` | 06 and 09 (same content) |
| Reviewing Medications for Type 2 | `articles/medications-for-type-2-diabetes.html` | 07 |
| When Someone You Love Has Type 2 | `articles/when-someone-you-love-has-type-2.html` | 08 |
| What Is Gestational Diabetes? | `articles/what-is-gestational-diabetes.html` | 10 |
| Medicaid in Texas | `articles/medicaid-in-texas.html` | 11 |
| What to Do If Your Medications Are Costing You a Lot | `articles/affording-diabetes-medicines.html` | 27 |
| Prediabetes Risk Check (working quiz) | `risk-check.html` | 12 |
| Risk Check result | `risk-result.html` | 13 |
| Your First 30 Days | `first-30-days.html` | 14 |
| Find Your Community | `find-your-community.html` | 15 |
| Helpful Resources | `resources.html` | 16 |
| Glossary (search, A–Z, read-aloud) | `glossary.html` | 17 |
| Help Paying for Diabetes Care | `help-paying.html` | 18 |
| About EndoMD | `about.html` | 19 |
| Share Your Story | `share-your-story.html` | 20 |
| Search results | `search.html` | 21 |
| Talk to Us (Contact) | `contact.html` | 22 |
| Sitemap (linked from the footer) | `sitemap.html` | Footer component |

Things that work: the journey picker (link straight to a state with `beginners-guide.html#caregiver`),
article table of contents, Print, Share and "Brief Description"; the risk quiz and its result; the header
and footer search; glossary search and A–Z; place filters; checklists that remember ticks on the device;
"Listen to this page" and glossary speakers (the browser's own voice). Forms show a thank-you note but
send nothing.

Still placeholders: Advanced Guide, For Health Professionals, Spanish, printable PDFs, videos, recipes
and device guides show a short "not part of this preview yet" note. Phone numbers (555) and the place
listings are sample data from the Figma file.

## Files

```
*.html, articles/                            pages
assets/css/site.css                           all styles (colors and type from the Figma styles)
assets/js/site.js                             shared header/footer, journey data, article tools, search
assets/js/search-index.js                     generated search index (scripts/build-search-index.py)
assets/img/                                   photos, exported from Figma as compressed JPEGs
assets/icons/                                 icons and logos, exported from Figma at 2x
.nojekyll                                     tells GitHub Pages to serve the files untouched
```

Header, footer and the journey picker content live in `assets/js/site.js`, so you change them in
one place. The journey card text and article links are in the `JOURNEYS` object in the same file.

The header follows the Figma "Desktop Default Nav Bar" (logo, four links, search) and switches to the
"Top Navigation Bar" hamburger menu at 1080px and below. The footer follows the Figma "Footer" component,
including its Sitemap link.

## Search

Search runs in the browser. `assets/js/search-index.js` holds the text of every page, article section
and glossary word, and every search box shows live suggestions from it; `search.html` shows full
results with highlighted snippets and filters. After you change any page, rebuild the index:

```
pip install beautifulsoup4   # once
python3 scripts/build-search-index.py
```

## Glossary

The words live in `scripts/glossary.json` (term, how to say it, plain definition, Spanish, other names).
`python3 scripts/build-glossary.py` writes them into `glossary.html` and `assets/js/glossary-data.js`.
Articles use that file to turn the first mention of each word into a pop-up definition. Rebuild the
search index afterwards.

## Find your community

Every listing on `find-your-community.html` is a real place with a sourced address and phone number.
The map uses OpenStreetMap through Leaflet (`assets/vendor/leaflet`). The town search uses OpenStreetMap's
Nominatim service from the visitor's browser.

## Run it locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit
http://localhost:8000.

## Publish with GitHub Pages

Settings → Pages → Build and deployment → Source: **Deploy from a branch** → pick the branch and
`/ (root)` → Save. The site appears at `https://<owner>.github.io/<repo>/` after a minute or two.
