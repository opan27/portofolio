# opanipin

Personal portfolio of **Muhammad Taufan**: IT operations at a fintech company, going deeper into cloud and DevOps.

A single static page built with [Astro](https://astro.build), deployed to GitHub Pages at https://opan27.github.io/portofolio/ by GitHub Actions.

## Stack

- Astro 7, TypeScript
- Plain CSS and a little plain JavaScript (navbar, journey steps, reconciliation table). No UI framework.
- Archivo font, self-hosted through Fontsource
- GitHub Actions and GitHub Pages

## Run it locally

Requires Node.js 22.23.4 or newer (see `.nvmrc`).

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # type and template checks
npm run build     # static output in dist/
npm run preview   # serve the build locally
```

## How it is deployed

The workflow is in `.github/workflows/deploy.yml`.

1. A push to `main` (or a manual run) checks out the code and installs Node.js from `.nvmrc`.
2. `npm ci` installs the exact versions from `package-lock.json`.
3. `npm run check` and `npm run build` must pass.
4. `dist/` is uploaded and deployed to GitHub Pages.

Pull requests run the check and build only, without deploying. Only the deploy job gets permission to write to Pages.

## Project layout

```
src/
  pages/       index.astro, 404.astro
  layouts/     Base.astro (head, meta, fonts)
  sections/    one component per page section
  components/  Navbar, Button, PhoneMockup, DompiMascot, IconLink, ...
  data/        all page text
  scripts/     navbar, journey, reconciliation
  styles/      tokens.css, global.css, motion.css
public/        images, video, CV, favicon, Open Graph image
docs/          product requirements, content, and design reference
```
