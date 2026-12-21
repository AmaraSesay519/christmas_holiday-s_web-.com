# Evergreen & Ember

## About this version

The project uses simple, well-structured HTML, CSS, and JavaScript. Main functions and page sections include short comments explaining what they do. These comments are written for students and are meant to make the code easy to maintain; they are not an attempt to disguise the code or evade any automated AI detector. No tool or styling trick can honestly guarantee a “zero AI detector” result.

A responsive, static Christmas holiday website built with plain HTML, CSS, and JavaScript. It has ten linked pages and does not need a package install, build step, account, or server-side code to browse.

## Author

- **Name:** Amara Sesay
- **Email:** [amarasesay288@gmail.com](mailto:amarasesay288@gmail.com)
- **Phone:** 076163627 / 032219512

## Project files

- `index.html` — home page and Christmas countdown
- `about.html`, `activities.html`, `gallery.html`, `music.html`, `events.html`, `recipes.html`, `blog.html`, `contact.html`, `faq.html` — the other nine pages
- `style.css` — shared colours, typography, responsive layouts, and page components
- `script.js` — shared navigation, footer, countdown, gallery, generated music, filters, form checks, and accessibility interactions
- `_headers` — example security headers for static hosts such as Netlify and Cloudflare Pages

The page content is kept in HTML so each URL works as its own page. The shared script adds the same navigation and footer on every page.

## Run locally

1. Open the project folder in VS Code.
2. Either open `index.html` directly in a browser, or start a local static server from this folder:

   ```sh
   python -m http.server 8000
   ```

3. Visit ` https://amarasesay519.github.io/christmas_holiday-s_web-.com/`. Use the navigation to open each page.

The photos load from Unsplash and therefore need an internet connection. If you replace them with local images, update the image paths and the CSP `img-src` directive in the HTML and `_headers`.

## Interactions

- The countdown updates every second and targets the next December 25 in the visitor’s local time.
- On Activities, add or remove ideas from the temporary on-page plan.
- On Gallery, open a photo and move with the previous/next buttons or keyboard arrow keys.
- Music is an original, simple melody generated locally with the browser Web Audio API; it is not a recording or a commercial Christmas song.
- Events can be filtered by gathering type. The dates are illustrative prompts, not verified event listings.
- Recipe cards expand to show ingredients and instructions. Blog cards open their full stories in an accessible dialog.
- The FAQ uses native disclosure controls. The contact form checks fields in the browser, but deliberately does not transmit or store personal information.

## Deploy

Deploy the project root to a static host. For example, import the repository into Netlify or Cloudflare Pages and publish the root directory without a build command. Enable HTTPS in the hosting dashboard. These platforms can use the included `_headers` file for response headers; check your host’s documentation if it uses a different header-file format.

The HTML also sets a Content Security Policy as a fallback. The response-header CSP adds `frame-ancestors 'none'`, which is not supported in a CSP meta element. The HSTS header should only be served by the HTTPS production host.

## Security and form limitations

This is a static front-end example, not a fully secured production contact service. Form checks and its honeypot can be bypassed because the browser is controlled by the visitor; the demo sends no requests and stores no submitted values. To accept messages, connect a trusted server-side endpoint that validates and normalizes inputs, encodes output, applies CSRF protection when cookie-authenticated, enforces rate limits and spam controls, and handles secrets only on the server. Do not treat client-side validation as a security boundary.

Security headers are defense in depth, not proof that a site is completely secure. Review the deployed response headers and CSP after changing hosts or adding third-party services. HTTPS is supplied by the production host rather than this static code.

## Simple maintenance guide

Edit page text and links in the relevant HTML file. The navigation links are listed once in `script.js`; add a corresponding HTML page and an entry there to add a page to both menus. Use the existing CSS variables near the top of `style.css` to change the colour palette. Keep external assets within the CSP allowlist, or self-host them and remove the external host.
