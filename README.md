# Golden Mustang Studio

Grace Darling's film and writing portfolio. React, TypeScript, Vite and styled-components.

## Local development

Run `npm ci`, then `npm run dev`.

- `npm run lint` checks the source.
- `npm run build` builds the website into `dist/`.
- `npm run preview` serves the production build locally.

Components and their styles live in separate files inside each component folder.
Content and contact information are in `src/data/portfolio.ts`.

## GitHub Pages

1. Upload this project to a GitHub repository with `main` as its default branch.
2. In the repository, open **Settings > Pages > Build and deployment** and select **GitHub Actions** as the source.
3. Push changes to `main`, or run **Deploy portfolio to GitHub Pages** manually from the Actions tab.

The workflow installs dependencies from `package-lock.json`, checks the code,
builds the site and deploys `dist/`. It gets the correct base path from GitHub Pages,
including repository subpaths. The deployment URL appears in the workflow's
`github-pages` environment. No personal access token is required.

Local commits update the hosted website after they are pushed to GitHub.
Keep `package-lock.json`, `src/`, `public/`, configuration files and
`.github/workflows/deploy.yml` in Git. Dependencies, build output, caches,
temporary files, local environment files and editor settings are ignored.

## Published scripts

`public/` contains assets that are included in the website.

- Bloodstock is a TV pilot teaser. All 13 pages of the supplied teaser are available.
- The Milk is a short-film screenplay. Its PDF contains the first 10 pages of the supplied final version.
- Carmilla is a play script. Its PDF contains the first 10 pages.

The first 10 pages include the PDF title page. Preserve these prepared excerpts
when updating public assets. Keep complete source scripts for The Milk and
Carmilla outside the repository.
