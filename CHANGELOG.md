# Changelog

## Unreleased

- The first version of the website, served at stratastax.dev and built with Astro in the Fondamenta style.
- The landing page on `/` has a hero with the way into the app and the documentation, the figures, the features and
  the call to get in touch.
- The documentation under `/docs/` is built with Starlight. It has the design section (the introduction, the user
  journeys and the domain model), the specification of the first version, the architecture of Stratastax, the game
  catalog, and how Stratastax is built on Rialto and Fabrio.
- The OpenAPI descriptions of the platform, game catalog and i18n APIs are published under `/openapi/`, and the
  architecture page links to them. They are not kept in this repository: every build bundles them from the `main`
  branch of stratastax-contract, and a change to the contract on `main` rebuilds the site.
