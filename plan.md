# kompetitif.id static site plan

## Goal

Replace the WordPress site at https://kompetitif.id with a static site that has a blog and versioned product documentation, similar to https://tanstack.com. It will also host the judgels and tcframe web docs.

## Decisions

- **Generator:** Docusaurus 3.10 with TypeScript. It has a blog and per-product versioned docs built in, and both products already use it.
- **Docs source:** docs stay in their own repos (`ia-toki/judgels` and `ia-toki/tcframe`). The site pulls them in at build time.
- **Hosting:** keep the current pattern of GitHub Actions, rsync and nginx.
- **Search:** local search plugin first. Consider Algolia DocSearch later.
- **Theme:** light mode only. Components and branding need no dark variants.
- **Colors:** background and text follow tanstack.com. The primary color is a neutral near-black, so active items are marked by weight and content links are underlined.

## Current state

| Source | Content |
|---|---|
| kompetitif.id (WordPress) | 5 posts, 3 pages, no media, 1 comment, 2 categories in use |
| `judgels/web` | ~4.7k words, Docusaurus 2.4, unversioned |
| `tcframe/web` | ~18.5k words, Docusaurus 3.5, unversioned, two sidebars (Docs and API) |

## URL structure

```
/                        landing: products, latest posts, Liga
/blog/<slug>
/liga  /kontes  /tentang-kami        (same URLs as today)
/judgels                 product page
/judgels/docs/...        latest (4.x)
/judgels/docs/3.x/...    older
/tcframe                 product page
/tcframe/docs/...        latest (1.x)
```

## Docs pipeline

```
ia-toki/judgels   web/docs/ + web/sidebars.js ─┐
                                               ├─► kompetitif.id build ─► static files
ia-toki/tcframe   web/docs/ + web/sidebars.js ─┘    (+ blog, pages)
```

### Versions

One version per major release.

| Product | Version | Git ref |
|---|---|---|
| judgels | 4.x (latest) | `master` |
| judgels | 3.x | `3.x` branch, to be created from tag `v3.0.0` |
| tcframe | 1.x (latest) | `master` |

When a new major version starts, create a branch for the previous one and add it to the version list.

The `v3.0.0` tag has older migration guides than `master`, so review `3.x` and backport fixes where needed.

### Fetch script

Runs before every build:

1. Reads a config file that maps each product and version to a repo and git ref.
2. Copies the latest version's docs into the plugin's docs folder (`judgels/`, `tcframe/`).
3. Copies older versions into `<product>_versioned_docs/version-<v>/` and writes `<product>_versions.json`.
4. Converts each `sidebars.js` into the JSON that versioned sidebars require (`<product>_versioned_sidebars/`).
5. Can read a local checkout instead of GitHub, to preview uncommitted docs changes.

All generated folders are gitignored.

Docusaurus config needs one docs plugin instance per product, with `lastVersion: 'current'` so `master` is served as latest. "Edit this page" links must point to the product repo and branch.

### Triggers and checks

- A docs change merged in a product repo triggers a kompetitif.id rebuild (`repository_dispatch`). Each product repo needs a GitHub token stored as a secret.
- A CI job in each product repo builds the site with the PR's docs, so broken links are caught before merge.

## Phases

### 1. Scaffold

- [x] Docusaurus project, navigation, footer
- [x] CI build workflow (not yet run on GitHub)
- [ ] Production deploy: the job is written, but waits for the `HOST` variable and the `PRIVATE_KEY` and `KNOWN_HOSTS` secrets. There is no staging environment. Until cutover, nginx keeps serving WordPress, so the web root `/var/www/html/kompetitif-new` must not be the WordPress directory.

Placeholders to replace later: the post in `blog/` (phase 2), the Liga, Kontes and Tentang Kami pages (phase 2), and the home page (phase 4). Product pages and the navbar Produk menu are left out until phase 3, to keep the scaffold minimal.

### 2. Blog and pages

- [ ] Convert the 5 posts and 3 pages to Markdown/MDX
- [ ] Map WordPress categories (Musim #1, Musim #2) to blog tags
- [ ] Rebuild the Musim #2 points table as a React component that reads a JSON file (today it is an inline script with embedded data, with tabs and a filter)
- [ ] Convert the Musim #1 final results table
- [ ] Drop the WordPress comments

### 3. Docs

- [ ] Write the fetch script and version config
- [ ] Add tcframe, then judgels
- [ ] Add the `/judgels` and `/tcframe` pages and the navbar Produk menu
- [ ] Change the two `/docs/...` links in judgels to relative file links
- [ ] Fix any MDX 3 errors in judgels docs
- [ ] Create the judgels `3.x` branch
- [ ] Add the rebuild trigger and PR check to both product repos

### 4. Polish

- [ ] Landing page and product pages
- [ ] Branding
- [ ] Search

### 5. Cutover

- [ ] Back up WordPress
- [ ] Point kompetitif.id at the new site
- [ ] Add 301 redirects:

  | From | To |
  |---|---|
  | `kompetitif.id/YYYY/MM/DD/<slug>/` | `/blog/<slug>` |
  | `kompetitif.id/category/...` | matching blog tag page |
  | `kompetitif.id/feed/` | `/blog/rss.xml` |
  | `judgels.toki.id/` | `/judgels` |
  | `judgels.toki.id/docs/...` | `/judgels/docs/...` |
  | `tcframe.toki.id/` | `/tcframe` |
  | `tcframe.toki.id/docs/...` | `/tcframe/docs/...` |

- [ ] Once the new site is live, remove each product's Docusaurus app and `deploy-web` job, keeping `web/docs/` and `web/sidebars.js`
- [ ] Update the website links in both repos' READMEs and GitHub settings

## Related fixes in judgels

- The docs site is titled "Judgels 2.x", although v4.0.0 is out.
- `web/docs/migration-guides/3to4.md` still says "v4 is not released yet".

## Out of scope

- The live scoreboard (`peringkat-kompetitif`)

## Open questions

| Question | Assumption until answered |
|---|---|
| Is everyone who writes posts comfortable with Markdown and PRs? | Yes. Otherwise add a Git-based CMS. |
| What language should the interface be? | Indonesian, with docs text staying in English. Docs pages would then have Indonesian buttons and labels. |
| Where does the Liga points data come from? | Edited by hand in JSON. If it comes from a spreadsheet, a script could generate it. |
| Which server hosts the new site? | Needed before the first deploy. |
