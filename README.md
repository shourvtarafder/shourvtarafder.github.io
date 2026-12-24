# shourvtarafder.github.io

Personal academic website of **Shourv Tarafder**, robotics researcher, Electrical & Electronic Engineering, CUET.

Live site: https://shourvtarafder.github.io

Built with React + Vite. Every push to the `main` branch rebuilds and publishes the site automatically through GitHub Actions (`.github/workflows/deploy.yml`).

## Where to edit things

| What you want to change | File |
| --- | --- |
| Bio, news, publications, projects, experience, awards, press, contact | `src/pages/Academic.tsx` (all content is in plain lists at the top of the file) |
| Colors, fonts, spacing, dark mode | `src/academic.css` |
| Photos, videos, GIFs used on the page | `src/assets/` (import them at the top of `Academic.tsx`) |
| CV page and CV PDF | `public/cv.html`, `public/Shourv_Tarafder_CV.pdf`, `public/cv/page-1.jpg`, `public/cv/page-2.jpg` |
| Google search title, description, share image | `index.html`, `public/og-image.jpg` |
| Pages listed for Google | `public/sitemap.xml` (update `lastmod` after big changes) |

### Common updates

- **New paper:** add an entry to `conferences` or `journals` in `Academic.tsx`, and a line to `news`.
- **New award:** add an entry to `awards`; to show a photo, put the image in `src/assets/`, import it, and add it to `awardPhotos`.
- **New CV:** replace `public/Shourv_Tarafder_CV.pdf`, then regenerate the page images:
  `pdftoppm -r 160 -jpeg public/Shourv_Tarafder_CV.pdf public/cv/page`

## Run it on your computer

Requires Node.js 20 or newer.

```bash
npm install
npm run dev          # local preview at http://localhost:8080
npm run build:seo    # production build into dist/ (same as the live site)
```

## Publishing an update

```bash
git add .
git commit -m "Update news"
git push
```

Wait about two minutes, then refresh https://shourvtarafder.github.io.
