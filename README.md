# Mbewe Construction — Company Website

## Project Overview
Multipage marketing site (Home, About, Services, Projects, Credentials, Contact & FAQ) for Mbewe Construction (Pvt) Ltd, Harare: services, project gallery with lightbox, before/after slider, credentials and downloadable documents, testimonials, FAQ and a quote form that hands off to WhatsApp or email.

## Tech Stack
Static HTML pages sharing one stylesheet (`assets/css/style.css`) and one script (`assets/js/main.js`). Google Fonts (Big Shoulders, Inter) and a Google Maps embed are the only external resources. No build step, no dependencies, no backend.

## Installation
No install needed. Keep this structure:
```
index.html about.html services.html projects.html credentials.html contact.html
404.html  robots.txt  sitemap.xml
assets/css/style.css  assets/js/main.js
assets/            (images, favicon.png, logo-transparent.png, sitevid.mp4, sitevid-poster.jpg)
assets/documents/  (cert.pdf, tax.pdf, ruwa.pdf, pfura.pdf)
```

## Environment Variables
None. The site holds no secrets or API keys. Contact details (phone, email, WhatsApp number) are plain text in `index.html`.

## Development
Open `index.html` in a browser, or serve locally: `python3 -m http.server 8000`.
Gallery photos and captions are edited in the `PROJECTS` array at the top of `assets/js/main.js` (shown on projects.html). Documents are listed in `window.__DOCS__` in the same file (credentials.html).

## Build Process
None. Optional pre-launch step: compress images (WebP/AVIF, max about 1600px wide) and the video.

## Deployment
Upload the whole folder to any static host (cPanel public_html, Netlify, Cloudflare Pages, GitHub Pages). Enable HTTPS and redirect `http` to `https` and the bare domain to `www`. The 404 page works automatically on Netlify, Cloudflare Pages and GitHub Pages; on Apache add `ErrorDocument 404 /404.html`. If the final domain differs from `www.mbeweconstruction.co.zw`, update the canonical, `og:url`, JSON-LD, `robots.txt` and `sitemap.xml`.

## Maintenance
- Update tax clearance, Category B validity (31 Dec 2026) and reference documents when renewed, in both the page text and the PDFs.
- Add Facebook/Instagram/LinkedIn links to the footer `.socials` block once the pages exist (also add them to `sameAs` in the JSON-LD).
- Refresh `lastmod` in `sitemap.xml` after content changes.
- Test the quote form (WhatsApp and email) after any edit.
