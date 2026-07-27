# Alex Mercer — Embedded Systems Portfolio

A dark, PCB-inspired portfolio template built for an electronics / embedded
systems engineer. No frameworks, no build step — just HTML, CSS and vanilla JS.

## Files

```
index.html              the page
css/style.css            all styling (design tokens at the top)
js/script.js              trace-rail animation, mobile nav, scroll reveals, contact form
assets/resume-placeholder.pdf   swap this for your real resume (keep the same filename, or update the link in index.html)
```

## 1. Replace the placeholder content

Everything in this template is realistic *placeholder* content — search `index.html`
for these sections and replace them with your own:

- **Hero** — name, role, tagline, the spec box (location/status/stack)
- **About** — bio text and the photo placeholder (`.about-photo` — swap the SVG
  block for an `<img>` tag pointing at a real headshot in `/assets`)
- **Skills** — the three category lists (Hardware / Firmware / Tools)
- **Experience** — the timeline entries (`.timeline-item`)
- **Projects** — the four project cards; replace the placeholder `#` links with
  real GitHub/case-study URLs
- **Education & Certifications**
- **Contact** — email address and social links

## 2. Add your resume

Replace `assets/resume-placeholder.pdf` with your real resume, keeping the
same filename — or change the `href` on the "Resume" button in the header.

## 3. Connect the contact form

The form currently only shows a local confirmation message (see `script.js`,
near the bottom). It isn't wired to send real email yet. The simplest options:

- **Formspree** (no backend needed): create a free form at formspree.io, then
  set the form's `action` to your Formspree endpoint and method to `POST`.
- **EmailJS**: send straight from the browser using their JS SDK.
- Or point it at your own backend endpoint.

## 4. Customize the design

All colors, fonts and spacing tokens live at the top of `css/style.css`
under `:root`. The palette is built around PCB materials (substrate, copper,
silkscreen) — change `--copper` to re-accent the whole site without touching
anything else.

## 5. Deploy it

Any static host works since there's no build step:

- **GitHub Pages**: push this folder to a repo, enable Pages in Settings →
  Pages, set the source to your main branch.
- **Netlify / Vercel**: drag-and-drop the folder onto their dashboard, or
  connect the GitHub repo for auto-deploys.

## Notes

- Built mobile-first and responsive down to small phones.
- Respects `prefers-reduced-motion` (disables the trace-rail glow animation
  and scroll reveals for visitors who request reduced motion).
- No external JS dependencies — only Google Fonts are loaded over the network.
