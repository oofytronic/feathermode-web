# Feathermode

The public site of **Feathermode**, a freedom-focused storytelling-technology company (legal entity: motuALIS, LLC,
doing business as Feathermode). It is the **parent and launchpad** for a family of products, in the way 37signals
owns Basecamp and HEY: each product has its own domain and look; this site is the front door.

- Static HTML, CSS and vanilla JavaScript. **No build step, no dependencies.**
- Live at `https://feathermode.com` (the canonical URL in the pages).
- Built on the **Feathermode design system** (`design-system/` in this repo), with its own palette and rounded corners.

## What the site does

The home page is a **single-page marketing pitch** for the upcoming Feathermode App (the everything app), kept general on
purpose: a hero, a ticker of promises, a manifesto line, six generalized promises and a waitlist form. It does not say how
the app works. The header has the wordmark (left) and one nav island (right) with only **Nimbus Nectar** (the blog, on its
own subdomain), **Updates** and the **light/dark toggle**. There is no Family menu and no Mission link in the nav; Mission
and the Design system are linked from the footer. `/app/` is only a redirect to `/`.

Other pages: `/principles/` (mission and the four principles), `/updates/` (the newsletter page, no posts yet). `/nimbusnectar/` is the Nimbus Nectar blog, hosted on its own subdomain. Every page has the design system's floating header (wordmark and the nav island) and a light/dark theme button (`js/theme.js`); `css/system.css` and `js/system.js` are copies of the design system's files. `/design-system/` is the **Feathermode design system** for the whole ecosystem: tokens, islands, components, with the palette, accent picker and status colours.

## Quick start

```sh
git clone https://github.com/oofytronic/feathermode-web
cd feathermode-web
python3 -m http.server 8000
# open http://localhost:8000/
```

Pages are folders with an `index.html`, so use a static server (not `file://`). Deploying is "serve the repo root".

## What is where

```
design-system/        the Feathermode design system (index.html, css/, js/, assets/): its own copy of the tokens and stylesheet
index.html            the home page: the marketing pitch (hero, ticker, manifesto, promises, waitlist)
app/                  a redirect to `/` (the old app page became the home page)
nimbusnectar/         the Nimbus Nectar blog, its own site (own README and AGENTS); the project root for nimbusnectar.feathermode.com
principles/           mission + principles (scrolling page)
updates/              Feathermode Updates (scrolling page)
communication/        the PREVIOUS Feathermode site, moved here unchanged (see its README)
css/tokens.css        design values (colours, type scale, space, bar height)
css/style.css         shared extras (buttons) on top of the design system; css/home.css is the home page
js/home.js            home page: scroll reveal and the waitlist form
assets/               logo lockup, icon, transparent theme-aware favicon.svg, social preview image
favicon.ico           transparent favicon fallback (16/32/48)
fonts/                Urbanist files left from the earlier look (unused)
design.md             structure, the family table, look, content notes, to-do list
HISTORY.md            what changed and when
AGENTS.md             notes for AI agents / new contributors
```

## How the home page works

- Plain sections in `index.html` styled by `css/home.css` (on `tokens.css` + `system.css`). `js/home.js` adds a scroll
  reveal (only when `html[data-motion="full"]`; the hidden state exists only once the script has run) and the waitlist form.
- Motion (headline rise, ticker, reveal, pulse) is off under reduced motion; the layout is identical.
- The cloud cover drifts behind everything and never reacts to the page.

## The look

The Feathermode design system: one parchment palette in a light and a dark theme (a theme button on every page; it
follows the system setting until you choose), one accent (blue by default), Cormorant Garamond, Inter and Newsreader,
square corners. See `design.md` for the values. The logo is the feather-wing mark from the previous site with
"Feathermode" outlined from Crimson Pro.

## Common tasks

| I want to… | Do this |
| --- | --- |
| Add a nav item | Add a `<li><a href="…">` in the header nav of **every page** (home, `principles/`, `updates/`, `design-system/`). |
| Change the contact email | `hello@feathermode.com` appears in every footer, `principles/` and `updates/`. |
| Make the newsletter real | `updates/` posts nowhere: it is a `mailto:` link. Add a form and a provider. |
| Remove `communication/` | See `communication/README.md` (it is meant to become its own repo). |

## Workflow

Work on **`trunk`** and push to `trunk`. No other branches are published. An `experimental` branch will be added
when asked for.

## Things to know

- Header and footer markup are copied into the three pages; edit all of them.
- The Family dropdown is not used on this site any more (its component stays in the design system).
- `communication/` is publicly reachable and still carries the old publishing pitch. It is untouched on purpose.
- No analytics. The Nimbus Nectar nav item and scene button link to `https://nimbusnectar.com`.
- Names (Feathermode App, Feathermode Network, Gondola, Nimbus Nectar) are working names; trademarks and domains are unchecked.
- **The waitlist form on the home page** is a Netlify-style form (`data-netlify`). It only collects sign-ups on Netlify; elsewhere (Vercel, a plain static host) the post fails and the page says so. Point its `action` at a provider when one is chosen.
- Tested only in headless Chromium (hover, tap emulation, sizes 320 to 1920 wide); not on real devices.

See `design.md` for the to-do list and `HISTORY.md` for how the site got here.
