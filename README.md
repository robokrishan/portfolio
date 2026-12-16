# Harit Krishan — Engineering Portfolio

A complete Next.js 16 App Router portfolio built with React, TypeScript and custom responsive CSS. It uses conceptual SVG illustrations, no external font services or image services, and no database or environment variables. The portfolio content lives in `lib/portfolio.ts`.

## Local development

Install Node.js 20.9 or later (a supported LTS version recommended), then open the extracted project root in VS Code or your terminal:

```sh
npm install
npm run dev
```

Open http://localhost:3000. To check and run a production build:

```sh
npm run typecheck
npm run build
npm start
```

`npm install` creates the lockfile. Commit it to your repository for reproducible deployments. The archive does not contain installed dependencies. A full build could not be executed in the authoring environment because DNS access to the npm registry was unavailable; run these checks locally before deploying.

## Personalise before publishing

1. Open `lib/portfolio.ts`. Fill in `profile.email`, `profile.linkedin`, `profile.github` and `profile.website` (your real HTTPS domain, without trailing slash). Empty contact links are automatically hidden. A fallback note appears if no contact method is configured.
2. Add your public CV as `public/resume.pdf`, and set `profile.resume` to `/resume.pdf`.
3. Add your portrait to `public/images/portrait.jpg`, set `profile.photo` to `/images/portrait.jpg`. Otherwise a branded monogram is used.
4. Review all professional claims and project descriptions. Confirm permission before naming clients, sharing designs, publishing academic source code, or including confidential medical-device/robotics photographs. Diagrams are conceptual, not actual engineering drawings.
5. Add actual project photos by setting `image: '/images/drone.jpg'` and `imageAlt: 'Description of the photograph'` on the relevant project object, and place the file in `public/images/`. You can also add `links: [{label: 'GitHub', url: 'https://...'}]` to project objects when public links are available.
6. `profile.availability` is deliberately blank; set it if you want to advertise job availability.

## Deploy to Vercel

If your GitHub repository is already connected to Vercel, copy the project files (including `.gitignore`) into its root. Do not delete your existing `.git` directory. Review and merge with existing content; remove obsolete conflicting app/pages directories and old build settings only as appropriate. Then:

```sh
git status
git add .
git commit -m "Build Next.js engineering portfolio"
git push
```

Vercel should detect Next.js and build automatically; check that Framework Preset is Next.js, Root Directory points to the project folder, Build Command is the default `next build`, and Node.js version satisfies the package requirements. If the Git integration is not connected, import your repository from the Vercel dashboard. Verify the deployed pages and domain after the build completes. No custom output directory is required.

## Structure

- `app/page.tsx`: Homepage sections
- `app/layout.tsx`: shared header, footer and metadata
- `app/globals.css`: all responsive styling and colour variables
- `app/projects/[slug]/page.tsx`: statically generated case study pages
- `app/robots.ts`, `app/sitemap.ts`: search crawler configuration (configure website URL first)
- `components/Header.tsx`: accessible mobile navigation
- `components/ProjectGrid.tsx`: interactive project filter and cards
- `components/Artwork.tsx`: original conceptual SVG artwork and icons
- `lib/portfolio.ts`: profile, project, skills, experience and education content
- `public/images/`: optional public images

## Design choices

Dark navy palette, blue accents, technical diagram visuals, responsive cards, semantic markup, keyboard focus styles, reduced-motion support and separate project routes. Contact uses direct links, not an email service or contact form. There are no real profile photos, links or CV bundled; those need to be provided by the owner.
