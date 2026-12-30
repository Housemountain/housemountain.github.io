# Who is Anna?

## Put it online with GitHub Pages
1. Create a public repository named `YOURUSERNAME.github.io`.
2. Unzip this package. In the repository choose **Add file > Upload files** and drag in everything inside the folder, including `images`. Commit.
3. Open **Settings > Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a few minutes the site is at `https://YOURUSERNAME.github.io`.

## Change things
All in `content.js` (on GitHub: open it, click the pencil, commit).

- **New project:** copy one `{ ... },` block in `projects` and edit it.
- **Photo:** upload e.g. `anna.jpg` into `images`, then set `photo: "images/anna.jpg"`. A square picture works best. File names are case sensitive.
- **Flower pictures:** upload a square PNG or SVG into `images` and write its name under `flowers`. Use `""` for an empty flower.
- **Email:** replace `anna@example.com`.

## Empty flowers
`flowers-empty.html` is the same site without characters (your photo stays). To make it the main page, delete `index.html` and rename `flowers-empty.html` to `index.html`.
