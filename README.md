# Bably Dusad — Fashion Portfolio

This is the complete deployable static website, including the original fashion illustrations, editorial concept visuals, both videos, self-hosted fonts, and contact links. No backend, API keys, environment variables, or build process are required.

## Deploy to Vercel using the terminal
1. Extract this ZIP. Open a terminal inside the `bably-portfolio-vercel-v2` folder (the one that contains `vercel.json`).
2. Install Node.js if it is not already installed.
3. Run `npx vercel@latest login` and sign into your Vercel account.
4. Run `npx vercel@latest deploy --prod`. Follow the project setup prompts. The included configuration serves the `public` directory without a build.
5. Copy the production URL returned by Vercel.

## Alternative: GitHub + Vercel dashboard
Create a GitHub repository and upload the contents of this folder, keeping `public/` intact. Import that repository at https://vercel.com/new . Use the Other framework preset, leave the build command empty, and use `public` as the output directory. The included configuration sets these values.

## Preview locally
Open `public/index.html` in your browser, or serve `public` with a local HTTP server (recommended for testing videos and animations).

## Edit
- `public/index.html`: page content and contact information.
- `public/style.css`: design and responsive layout.
- `public/script.js`, `public/film.js`, `public/editorial.js`: interactive gallery, continuous video playback and editorial effects.
- `public/assets/`: all media files.

The editorial imagery and films are concept visualizations, as stated in the site's existing footer. Keep the original illustrations credited to Bably.

## Security
The supplied Vercel configuration adds a strict Content Security Policy, anti-framing protections, MIME sniffing protection, a no-referrer policy, and restrictions on unneeded browser permissions. No analytics, external fonts, or backend requests are used; third-party embeds or integrations would need a deliberate policy update. Contact details and portfolio media are intentionally public.

The Bodoni Moda and DM Sans fonts are bundled under their SIL Open Font License terms (included in `public/assets/fonts/`).
