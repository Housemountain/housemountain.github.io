# Anna's Portfolio

A static site (HTML + CSS + JS, no build step) for GitHub Pages.
**All content lives in JSON files in `data/`; all images live in `images/`.**

## Publish on GitHub Pages
1. Create a repo and push these files to the `main` branch.
2. Repo → **Settings → Pages → Source: "GitHub Actions"**. Done: every push deploys the site.

## Preview locally
Open the folder in a terminal and run `python3 -m http.server`, then visit http://localhost:8000
(Opening the HTML by double-click does not work, browsers block loading JSON from files.)

## Change texts
| What | File |
|---|---|
| Name, tagline, menu, footer | `data/site.json` |
| Home page texts + profile image | `data/pages/home.json` |
| Portfolio heading + filter categories | `data/pages/portfolio.json` |
| Contact texts, email, contact image | `data/pages/contact.json` |
| Music page texts, sentence template, music image | `data/pages/music.json` |

## Add / edit / remove items (one JSON file per item)
Folders: `skills/` (circles on home), `services/` (What I Do cards), `projects/`, `socials/`, `music/`.
Add a new `.json` file to the folder, delete one to remove it. Optional `"order": 1` controls the sort order.
The `index.json` lists are generated automatically on deploy. Locally, run `node tools/build-manifest.js` after adding/removing files.

**Song** (`data/music/my-song.json`):
```json
{ "order": 15, "title": "Song name", "artist": "Artist", "hex": "#FFAA33",
  "intent": "dancing in the kitchen", "url": "https://www.deezer.com/track/123456" }
```
`url` is the Deezer page; it powers the "Listen on Deezer" button (leave it empty for no button).
The sentence is built from `resultTemplate` in `music.json`, using `{song}`, `{artist}`, `{intent}`.

**Project** (`data/projects/x.json`): `title`, `description`, `image`, `tags` (small chips), `categories` (filter buttons, must match `portfolio.json`), optional `link`.

**Icons**: use a built-in name (`brush mouse users image cursor chart linkedin instagram dribbble mail music`) or a path to your own image, e.g. `"icon": "images/my-icon.svg"`.

## Swap images
Replace the file keeping the same name, or point the JSON to a new path:
- `images/profile.svg` → your portrait (home page, `home.json → hero.image`)
- `images/contact.svg` → contact page image
- `images/projects/*.svg` → project images (`image` in each project JSON)
PNG/JPG/WebP all work, just update the path.

## Colors
Edit the variables at the top of `css/style.css`.
