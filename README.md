# [bradleycarey.com](https://bradleycarey.com/)

The site is built using [Hugo](https://gohugo.io/) static HTML and CSS website generator. Many of the old blog posts were exported from an ancient wordpress site.

## Getting Started

Clone the blog **and its two submodules** (theme and workout dashboard):

```sh
git clone --recurse-submodules https://github.com/avianbc/blog.git
cd blog
```

For an existing clone, run `git submodule update --init --recursive` after pulling a new submodule pin.

**Write a post:** Install [Hugo Extended](https://gohugo.io/installation/) 0.164.0 (see `netlify.toml`). Run `hugo server -D` from the root. No Node install needed. Create posts with `hugo new posts/post-title.md`.

**Work on the dashboard:** Use Node 22 and run `corepack enable` to use the pnpm version pinned in `dashboard/package.json`. From `dashboard/`, run `pnpm install --frozen-lockfile`, then `pnpm run dev`. Open `/dashboard/` on the dev server. The committed JSON is enough; you don't need a workout database. See [dashboard/README.md](dashboard/README.md) for data refreshes.

**Preview the combined release:** From the root, build both projects in production order:

```sh
cd dashboard
pnpm install --frozen-lockfile
pnpm run build
cd ..
hugo
node scripts/check-publish.mjs
hugo server
```

Open `/` and `/dashboard/`. Netlify publishes both from `public/` in one deploy. For a dashboard release, push the dashboard commit **first**, then commit its submodule pointer in the blog and check the combined PR preview. See [Netlify usage notes](docs/netlify-usage.md) before changing the build to save quota.

Posts are actually Markdown files. A `*.md` reference can be found at [markdownguide.org](https://www.markdownguide.org/tools/hugo/).

## Updating syntax highlighting classes

Code syntax highlighting is now [light vs dark theme aware](/content/posts/hugo-theme-aware-syntax-highlighting.md). The snippets below use [solarized-dark256](https://xyproto.github.io/splash/docs/solarized-dark256.html) for dark mode and [solarized-light](https://xyproto.github.io/splash/docs/solarized-light.html) for light mode.

To re-generate the dark vs light mode code syntax highlighting CSS classes, run these commands:

```shell
hugo gen chromastyles --style=solarized-dark256 > .\assets\syntax-dark.scss
hugo gen chromastyles --style=solarized-light > .\assets\syntax-light.scss
```

These files are already `@import`ed into `assets\custom.scss` and served via the hugo `config.toml > [params]customSCSS + [markup.highlight]noClasses = false` params.

## Contributing

See a typo? Submit a PR and I will be your friend forever.

CI/CD pipeline provided by Netlify: [![Netlify Status](https://api.netlify.com/api/v1/badges/bde75bf8-d2a2-4f5a-8bfe-4e3513b5cea8/deploy-status)](https://app.netlify.com/sites/bradleycarey/deploys)
