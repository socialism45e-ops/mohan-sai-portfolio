# Mohan Sai — React Portfolio

Modern, responsive React + Vite portfolio with dark/light theme switching.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Before deploying

1. Add your latest PDF resume as `public/resume.pdf`.
2. Check the email, LinkedIn, GitHub and project URLs in `src/data.js`.
3. Replace project preview artwork with your own screenshots when available.
4. Push the project to GitHub and import it into Vercel. Framework preset: Vite; build command: `npm run build`; output directory: `dist`.

## Contact form

The contact form opens the visitor's default email app using a `mailto:` link. It does not send data to a server. For a hosted form, connect a form service or backend later.

## Project status accuracy

The three featured projects reflect the current portfolio descriptions. Keep repository links and live demos up to date, and describe unfinished work as a prototype or academic project rather than a production system.