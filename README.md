# Stratastax website
[![Stratastax](https://img.shields.io/badge/Product-stratastax.dev-4F46E5?style=flat)](https://stratastax.dev/)
[![](https://img.shields.io/badge/Buijs-Software-blue)](https://buijs.dev/)

This repository is the website of Stratastax, served at [stratastax.dev](https://stratastax.dev/). It holds two things
in one Astro site: the landing page on `/`, which tells visitors what Stratastax is and where to go next, and the
documentation under `/docs/`, which describes the product, its domain model and how it is built.

The site uses Fondamenta, the shared style of buijs.dev and its projects, in the purple of Stratastax. The landing page
is a plain Astro page that imports Fondamenta's base styles. The documentation is built with Starlight and gets the
same style from the Fondamenta plugin.

## Working on the site
Fondamenta is a private package on GitHub Packages. npm finds it through the `.npmrc` in this repository, but it also
needs a token that may read packages. On your own machine, put this line in `~/.npmrc`:

```ini
//npm.pkg.github.com/:_authToken=<a token with read:packages>
```

Then install the dependencies and start the development server:

```sh
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`, `npm run preview` serves that build, and `npm run check` runs
`astro check` to catch type errors in the pages and components.

## Where things are

| Path | What it holds |
|---|---|
| `src/pages/index.astro` | The landing page, built from the sections in `src/components/`. |
| `src/data/site.ts` | Where the landing page links to. Set `appLive` to `true` once the app runs on app.stratastax.dev. |
| `src/content/docs/docs/` | The documentation. Everything in this folder is served under `/docs/`. |
| `src/components/docs/` | The components that the documentation pages use, such as the steps of a user journey. |
| `public/openapi/` | The OpenAPI description of the platform API, served as a static file. |
| `astro.config.mjs` | The site address and the sidebar of the documentation. |

Pages in the design section are ordered by the `sidebar.order` in their front matter. A new page in an existing folder
shows up in the sidebar by itself; a new folder needs an entry in `astro.config.mjs`.

## Publishing

Every push to `develop` builds the site and deploys it to GitHub Pages, through the shared workflow `astro-pages.yml`
in ci-templates. The repository needs read access to the Fondamenta package for that build to succeed. The repository
variables `SITE_URL` and `SITE_BASE` can serve the site at another address, for example for a preview; when they are
empty, the site is served at https://stratastax.dev/.
