# Bianca Lemus — Portfolio Website 2026

A fresh React + Vite portfolio with GSAP scroll animation. The original repositories at `/workspace/BiancaLemus-portfolio-website` and `/workspace/Website2` are preserved. The active repository is `bleemss/Portfolio-Website_26`. The project is prepared for GitHub and Vercel; publishing to Vercel is a separate step. The previous rebuild at `/workspace/bianca-portfolio-next` is also preserved.

## Development

Use Node.js 22.12+ (Node 24 is supported).

```sh
npm ci
npm run dev -- --port 5174
```

When the cloud sandbox requires a writable npm cache, use `npm ci --cache /workspace/.npm-cache`.

## Production

```sh
npm run build
npm run preview -- --port 4174
```

The production output is `dist/`. No database, API credentials, or paid services are required. Fonts and optimized media are served locally. The reel only loads when its viewer is opened; the short silent background clip plays separately, with a pause control. Reduced-motion and data-saving preferences disable that clip.

## Content

Edit project descriptions, credits, skills, photography, and the `artworks` gallery in `src/main.jsx`. The Creative Studio section has graphic design and painting tabs; the painting collection awaits user-selected images. The studio links to https://www.instagram.com/bianca.n.lemus/. Styles are in `src/styles.css`. Media in `public/media/` is optimized from assets in Bianca's original repository. Project cards open the existing reel at the relevant timestamp; these are not newly authored breakdowns. Recent credits are taken from the supplied résumé. No private reference details are included.

## Vercel — when publication is approved

1. Use the `bleemss/Portfolio-Website_26` repository for this rebuild. Do not overwrite the original site.
2. Import that repository into Vercel; set this folder as the root directory if needed.
3. Select the **Vite** framework preset, **npm run build**, and output directory **dist**. `vercel.json` supplies these settings. No environment variables are needed.
4. Review Vercel's current plan eligibility and usage limits before enabling hosting. A portfolio that promotes professional services may need a different plan from personal, non-commercial use.
5. Use branch deployments for preview and the selected production branch for the public site. Publishing and every Git commit/push require the user's explicit permission.

A production build validates the output locally; it does not validate a Vercel deployment. Vercel account connection and deployment remain separate steps.
