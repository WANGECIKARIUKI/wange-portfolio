# Wangeci Kariuki Portfolio

React + Vite portfolio website.

## Run locally

```bash
npm ci
npm run dev
```

## Checks and production build

```bash
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`. Deploy the regenerated `dist/` folder after a successful build.

## updates

- Replaced the timed, progress-bar carousel with a continuous horizontal project marquee.
- The marquee loops through the four project previews without a loading/progress line.
- Improved the mobile hero layout and kept project screenshots at their natural aspect ratio so the website captures are not cropped.
- Simplified the three service-category labels on mobile.
- Replaced plain technology-name tags with descriptive technology cards showing category, short mark and what each tool is used for.
- Kept the existing React application, routes, project case studies, contact functionality, WhatsApp link and SEO setup.

## Project image assets

Project preview screenshots are stored in `public/images/projects/`.

## Deployment

The site is configured for static hosting. For Cloudflare Pages, use `npm run build` as the build command and `dist` as the output directory. Confirm the custom domain, canonical URLs and sitemap host are updated when a domain is purchased.
