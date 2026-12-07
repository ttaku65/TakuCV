# TAKU® — Digital Engineer

Personal portfolio built with React, TypeScript and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Pages

This repository is configured for `https://ttaku65.github.io/TakuCV/`. The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the Vite app and deploys `dist/` on pushes to `main`.

In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

Before publishing, replace the placeholder email in `src/App.tsx` and add your CV PDF to `public/files/` if you want a downloadable CV link.
