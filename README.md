# Paul Morgan Clarke

[![Deploy](https://github.com/JamesMClarke/paulmorganclarke/actions/workflows/main.yml/badge.svg)](https://github.com/JamesMClarke/paulmorganclarke/actions/workflows/main.yml)

> Portfolio of paintings by Paul Morgan Clarke, built with **Astro 7**.

Theme based on [astro-art-portfolio](https://github.com/EmaSuriano/astro-art-portfolio) by [Ema Suriano](https://github.com/EmaSuriano).

## [Live site ✨](https://paulmorganclarke.com/)

## Features 🚀

- [Astro 7](https://astro.build/)
- [Tailwind CSS](https://tailwindcss.com/) with dark/light theme enabled
- Github workflow + Dependabot setup
- Typescript out of the box
- Gallery powered by [`photoswipe`](https://photoswipe.com/)
- Icon supports with [`astro-icon`](https://github.com/natemoo-re/astro-icon)

## Adding or changing paintings 🖼️

1. Put the image in [`src/assets/gallery/`](src/assets/gallery). A long edge of about 2000px is plenty; Astro makes the smaller web versions at build time.
2. Add an entry to [`src/gallery.json`](src/gallery.json) with the file name and title. The gallery shows paintings in the order they appear in that file.

The artist's details and the About page text are in [`src/consts.ts`](src/consts.ts).

## Local development

- Install dependencies with `yarn install`.
- Run `yarn dev` and open `localhost:4321`.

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

The site is deployed to [GitHub Pages](https://paulmorganclarke.com/) by [`.github/workflows/main.yml`](.github/workflows/main.yml) on every push to `main`.

In **Settings → Pages**, the source must be set to **GitHub Actions**. To redeploy without pushing, run the workflow from the **Actions** tab (**Deploy to GitHub Pages → Run workflow**).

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
