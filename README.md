# Justin Gallano Portfolio

A static HTML, CSS, and JavaScript portfolio with a Vercel serverless contact
endpoint.

## Project structure

- `index.html` — site entry point.
- `assets/css/` — site styles, including the animated hero aurora.
- `assets/js/` — site behavior, theme controls, cinematic intro, the lightweight
  hero particle network, and Tawk widget loader.
- `assets/js/vendor/gsap.min.js` — locally served, pinned GSAP runtime for the
  cinematic intro, which plays on every page load unless reduced motion is
  enabled. Keyboard, pointer, or scroll input can end it early.
- `assets/images/` — portfolio photography.
- `assets/icons/` — favicon.
- `api/contact.js` — Vercel contact-form endpoint.
- `vercel.json` — response security headers.

The site has no package manager or build step. Vercel serves the root
`index.html`, static assets, and `/api/contact`; configure the contact API
environment variables in the deployment settings.
