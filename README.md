# Akhilesh Yadav — Electrical Engineering Portfolio

A self-contained interactive portfolio with an electrical-grid / blueprint visual system. It uses semantic HTML, modular browser JavaScript, SVG artwork, and CSS (with no build step required).

## Run locally

Open `index.html` in a modern browser, or serve this directory with any static web server. For example, if Node.js is available:

```bash
npx serve .
```

Then open the local URL printed in the terminal.

## Project structure

```
assets/                 Supplied visual reference / portrait source
js/components.js        Reusable section and SVG component renderers
js/app.js               Interaction, animation and accessibility behavior
styles/base.css         Tokens, reset, page-level foundations
styles/components.css   Component and section styling
styles/responsive.css   Tablet/mobile recomposition and reduced motion
index.html              Application entry point
```

## Notes

- The included image is the user-supplied source/reference. It is cropped and treated as a portrait layer inside the hero rather than used as a copied full-page design.
- External project links are intentionally inactive because no project URLs were supplied.
- The portfolio is static-host ready: deploy the directory to GitHub Pages, Netlify, Vercel, or any static host.
