# astro-art-portfolio

[![Deploy](https://github.com/JamesMClarke/paulmorganclarke/actions/workflows/main.yml/badge.svg)](https://github.com/JamesMClarke/paulmorganclarke/actions/workflows/main.yml)

> Art portfolio built with **Astro 7** and using Notion API. Astro 7 ready.

Theme by [Ema Suriano](https://github.com/EmaSuriano). Demo content is fictional and generic.

## [Live site ✨](https://jamesmclarke.github.io/paulmorganclarke/)

## Screenshots 📸

Captured from the [live site](https://jamesmclarke.github.io/paulmorganclarke/) with [shot-scraper](https://github.com/simonw/shot-scraper) via [`shots.yml`](shots.yml) (workflow: [`.github/workflows/screenshots.yml`](.github/workflows/screenshots.yml)). Light and dark for Home and About.

| Light | Dark |
| ----- | ---- |
| ![Home - Light](screenshots/home-light.png) | ![Home - Dark](screenshots/home-dark.png) |
| ![About - Light](screenshots/about-light.png) | ![About - Dark](screenshots/about-dark.png) |


## Features 🚀

- [Astro 7](https://astro.build/)
- [Notion API](https://developers.notion.com/)
- [Tailwind CSS](https://tailwindcss.com/) with dark/light theme enabled
- Github workflow + Dependabot setup
- Typescript out of the box
- Gallery powered by [`photoswipe`](https://photoswipe.com/)
- Icon supports with [`astro-icon`](https://github.com/natemoo-re/astro-icon)

## Setup 📦

- Duplicate the following [notion page](https://www.notion.so/emasuriano/dec82b99ec35407b830fa219863511be?v=54eba236190b4911b58cbdbb328244c1)
- Replace the default values with your pictures and labels. The images are created based on: [label] [link].
- Clone repository,
- Install dependencies by running: `yarn install`
- Rename the file called `.env.example` to `.env` file and fill all the values.
- You can find how to get these values for your page inside [the official documentation of Notion](https://developers.notion.com/docs/working-with-databases).
- The gallery uses sample artwork when Notion credentials are not set, so the project still builds.

## Force theme colors

I added a mechanism to force the theme of the website, in case you don't like the default behavior of [Dark Mode in Tailwind](https://tailwindcss.com/docs/dark-mode). Simply modify your deployment script in order to use:

<details>
  <summary>To force light theme </summary>
  
  ```
  build:light
  ```

</details>

<details>
  <summary>To force dark theme </summary>
  
  ```
  build:dark
  ```

</details>

## Deploy 🚀

The site is deployed to [GitHub Pages](https://jamesmclarke.github.io/paulmorganclarke/) by [`.github/workflows/main.yml`](.github/workflows/main.yml) on every push to `main`.

One-time setup:

1. In **Settings → Pages**, set the source to **GitHub Actions**.
2. In **Settings → Secrets and variables → Actions**, add `NOTION_API_KEY` and `DATABASE_ID`. Without them the build uses sample images.

Because the site is static, changes in the Notion database only appear after a new deploy. To redeploy without pushing, run the workflow from the **Actions** tab (**Deploy to GitHub Pages → Run workflow**).

## Commands 🧞

All commands are run from the root of the project, from a terminal:

| Command          | Action                                             |
| :--------------- | :------------------------------------------------- |
| `yarn`           | Installs dependencies                              |
| `yarn dev`       | Starts local dev server at `localhost:4321`        |
| `yarn build`     | Build your production site to `./dist/`            |
| `yarn preview`   | Preview your build locally, before deploying       |
| `yarn astro ...` | Run CLI commands like `astro add`, `astro preview` |

## License 🗒

MIT.
