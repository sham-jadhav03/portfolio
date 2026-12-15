# Ghansham Jadhav — portfolio

[Public portfolio](https://portfolio.shamdev.workers.dev/) for a full-stack developer focused on backend systems and AI applications.

Built with React, TypeScript, Vite and CSS. The production build includes static HTML and hydrates in the browser. Fonts and illustrations are served locally.

## Develop

Use a Node.js version supported by Vite and Bun for the checked-in lockfile.

```sh
bun install --frozen-lockfile
bun run dev
```

## Check and deploy

```sh
bun run lint
bun run build
bun run preview
```

Deploy the contents of `dist/` to a static host. The build script renders the same React components into `dist/index.html` using `prerender.mjs`. GitHub Actions checks lint and the production build.

## Edit content

- The header, keyboard menu and Contact open the Google Drive preview set by `RESUME_URL` in `src/data/profile.ts`. For future updates, use **Manage versions** in Drive to keep the same link, then check the preview while signed out.
- The Experience download uses `RESUME_DOWNLOAD_URL` and works without Drive. Replace `public/Ghansham-Jadhav-Resume.pdf` when updating the résumé.
- Edit the internship and open-source contributions in `src/pages/Experience.tsx`. Keep the LinkedIn address in `index.html` in sync with `src/data/profile.ts`.
- Edit the grid, summaries, case studies, source links and demos in `src/data/projects.ts`. The four illustrated covers share `public/projects.webp`. Projects without a cover use a compact row.
- The introduction and technology strip live in `src/pages/Home.tsx`. Skills are in `ToolKit.tsx`, and education, certification and leadership are in `About.tsx`.
- Update the production origin in `index.html`, `public/sitemap.xml` and `public/robots.txt` when changing domains.
- The computer illustration opens quick navigation. Press Ctrl/⌘ + K to open it, type to narrow the results, and press Enter to visit the first match. Escape closes the menu or an open project.
- The theme follows the system preference on first visit. The theme control and optional hover sounds save preferences locally. Motion respects the visitor’s reduced-motion setting.

## Visual references

The original implementation takes layout inspiration from [Crouwel](https://www.framer.com/marketplace/templates/crouwel/) and the concise project summaries on [Brittany Chiang’s portfolio](https://brittanychiang.com/). [Geist](https://vercel.com/font) Sans and Mono come from Fontsource. Icons use Lucide and Simple Icons. See [artwork notes](ARTWORK.md) for the illustration prompts.
