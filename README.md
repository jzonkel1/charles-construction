# Charles Construction

Premium one-page marketing site for **Charles Construction** — residential & commercial builder in Corpus Christi, Texas (owner: Juan Charles).

**Live:** https://jzonkel1.github.io/charles-construction/

## Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion

Brand: black / charcoal / construction red with metallic-silver and brand-blue accents, drawn from the company logo and business card.

## Develop
```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Deploy
Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`,
which builds the site and publishes `dist/` to GitHub Pages.

> Note: the Vite `base` in `vite.config.js` is set to `/charles-construction/` to match
> the GitHub Pages project URL. If the repo is renamed or moved to a custom domain,
> update `base` accordingly.

## Before launch (handoff notes)
- **Contact form** is a front-end placeholder — wire it to an email service, Netlify Forms,
  or a CRM webhook (see `src/components/Contact.jsx`, the `onSubmit` handler).
- Replace the **service-area map placeholder** with a real Google Maps embed.
- Confirm **business hours** and any licensing badges.
- Photos are the company's real job photos (`public/assets/`).
